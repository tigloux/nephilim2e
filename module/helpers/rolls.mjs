/**
 * Moteur de jets Nephilim 2E + Cthulhu Hack (Foundry V14, semi-automatique).
 * Inclut : d100 complet (seuil critique, risque d'Ombre & marque XP contextuelle),
 * Caractéristiques (×1/2..×5), Potentiels (×3), Table Universelle (conversion POT ÷ 5),
 * Sauvegardes 1d20, Dés de Ressources (Avantage/Normal/Désavantage),
 * Règles d'appoint : Ombre (table p. 107), Khaïba (p. 299) et Narcose (p. 150).
 */

/**
 * Évalue un jet de d100 Nephilim 2E (Réussite critique <= dizaines, Échec critique 96-100 / 00).
 * @param {number} total
 * @param {number} seuil
 */
export function evaluerD100(total, seuil) {
  const seuilCritique = Math.max(1, Math.floor(seuil / 10));
  const marge = seuil - total;

  if (total <= seuil) {
    if (total <= seuilCritique) {
      return { reussite: true, critique: true, marge, seuilCritique, label: "Réussite Critique", cssClass: "crit-success" };
    }
    return { reussite: true, critique: false, marge, seuilCritique, label: "Réussite", cssClass: "success" };
  }
  const echecCritiqueSeuil = seuil >= 50 ? 100 : 96;
  if (total >= echecCritiqueSeuil) {
    return { reussite: false, critique: true, marge, seuilCritique, label: "Échec Critique", cssClass: "crit-failure" };
  }
  return { reussite: false, critique: false, marge, seuilCritique, label: "Échec", cssClass: "failure" };
}

/**
 * Effectue un jet de d100 générique avec carte de chat enrichie.
 * @param {Actor|null} actor
 * @param {object} options
 * @param {string} options.label
 * @param {number} options.seuilBase
 * @param {number} [options.modificateur=0]
 * @param {string} [options.detail=""]
 * @param {{ kind: "comp"|"spec", group?: string, skill?: string, index?: number, label: string }|null} [options.xpTarget=null]
 * @param {boolean} [options.origineSimulacre=false]
 */
export async function lancerJetD100(actor, {
  label,
  seuilBase,
  modificateur = 0,
  detail = "",
  xpTarget = null,
  origineSimulacre = false
}) {
  const seuilFinal = Math.max(1, Math.round(Number(seuilBase) + Number(modificateur)));
  const roll = await new Roll("1d100").evaluate();
  const resultat = evaluerD100(roll.total, seuilFinal);
  const margeTexte = resultat.marge >= 0 ? `+${resultat.marge}` : `${resultat.marge}`;

  const actionsHtml = [];
  let alerteHtml = "";

  // Règle d'Ombre (p. 107) : échec critique sur une compétence du Simulacre
  if (actor?.type === "nephilim" && origineSimulacre && !resultat.reussite && resultat.critique) {
    const kaVal = Number(actor.system.ka?.valeur) || 0;
    alerteHtml = `<p class="neph-alert danger"><i class="fa-solid fa-mask"></i> <strong>Risque d'Ombre !</strong> Échec critique sur une compétence du Simulacre : le Nephilim doit réussir un jet sous Ka × 1 (${kaVal}%).</p>`;
    actionsHtml.push(`
      <button type="button" class="neph-chat-btn danger" data-action="testerOmbre"
              data-actor-uuid="${actor.uuid}">
        <i class="fa-solid fa-mask"></i> Tester l'Ombre (Ka × 1 : ${kaVal}%)
      </button>
    `);
  }

  // Marque XP contextuelle (Effet Prométhée, p. 155)
  if (actor && xpTarget) {
    let marque = "coche";
    let marqueLibelle = "✓ Coche (+1%)";
    if (!resultat.reussite) {
      marque = "cercle";
      marqueLibelle = "○ Cercle (+2%)";
    } else if (resultat.critique) {
      marque = origineSimulacre ? "croixSim" : "croixNep";
      marqueLibelle = origineSimulacre ? "★ Croix Sim (Transfert)" : "✕ Croix Nep (+3%)";
    }

    const attrs = xpTarget.kind === "spec"
      ? `data-xp-kind="spec" data-xp-index="${xpTarget.index}"`
      : `data-xp-kind="comp" data-xp-group="${xpTarget.group}" data-xp-skill="${xpTarget.skill}"`;

    actionsHtml.push(`
      <button type="button" class="neph-chat-btn" data-action="cocherXp"
              data-actor-uuid="${actor.uuid}" ${attrs} data-xp-marque="${marque}">
        <i class="fa-solid fa-award"></i> Marquer XP : ${marqueLibelle} (${xpTarget.label})
      </button>
    `);
  }

  const content = `
    <div class="nephilim2e chat-card">
      <header class="card-header">
        <h3>${label}</h3>
        <span class="seuil-badge">Seuil : ${seuilFinal}% (Crit. &le; ${resultat.seuilCritique})</span>
      </header>
      ${detail ? `<p class="card-detail">${detail}</p>` : ""}
      <div class="card-result ${resultat.cssClass}">
        <span class="roll-total">${roll.total}</span>
        <div class="roll-outcome-wrap">
          <span class="roll-outcome">${resultat.label}</span>
          <span class="roll-margin">Marge : ${margeTexte}</span>
        </div>
      </div>
      ${alerteHtml}
      ${actionsHtml.length ? `<div class="card-actions stack">${actionsHtml.join("")}</div>` : ""}
    </div>
  `;

  await roll.toMessage({
    speaker: actor ? ChatMessage.getSpeaker({ actor }) : ChatMessage.getSpeaker(),
    content
  });
  return { roll, resultat };
}

/**
 * Calcule la durée d'Ombre selon la table officielle Nephilim 2E (p. 107).
 */
async function _determinerDureeOmbre(actor) {
  const kaSol = Math.max(1, Number(actor.system.simulacre?.kaSoleil) || 10);
  const jourKey = game.settings.get("nephilim2e", "jourPlanetaire") || "lundi";
  const dominant = actor.system.pentacle?.dominant || "feu";
  const domCfg = CONFIG.NEPHILIM2E.kaElements[dominant];
  const jourCfg = CONFIG.NEPHILIM2E.joursPlanetaires[jourKey];

  let colonne = "neutre";
  let colLabel = "Jour Neutre";
  if (jourKey === "samedi") {
    colonne = "samedi";
    colLabel = "Samedi";
  } else if (jourKey === "dimanche") {
    colonne = "dimanche";
    colLabel = "Dimanche";
  } else if (jourCfg?.element === dominant) {
    colonne = "favorable";
    colLabel = "Jour Favorable";
  } else if (domCfg?.opposes?.includes(jourCfg?.element)) {
    colonne = "oppose";
    colLabel = "Jour Opposé";
  }

  let tranche = 0;
  if (kaSol > 50) tranche = 4;
  else if (kaSol > 30) tranche = 3;
  else if (kaSol > 20) tranche = 2;
  else if (kaSol > 10) tranche = 1;

  const unitesNormales = ["Passe(s)", "minute(s)", "heure(s)", "jour(s)", "semaine(s)"];
  const unitesSamedi = ["minute(s)", "heure(s)", "jour(s)", "semaine(s)", "semaine(s)"];
  const unitesDimanche = ["minute(s)", "heure(s)", "jour(s)", "semaine(s)", "mois"];

  if (colonne === "dimanche") {
    return {
      colLabel,
      dureeTexte: `${kaSol} ${unitesDimanche[tranche]}`,
      formule: `Ka-Soleil (${kaSol}) ${unitesDimanche[tranche]}`
    };
  }

  const deParCol = { favorable: "1d2", neutre: "1d6", oppose: "1d10", samedi: "1d4" };
  const formuleDe = deParCol[colonne];
  const unite = colonne === "samedi" ? unitesSamedi[tranche] : unitesNormales[tranche];
  const dureeRoll = await new Roll(formuleDe).evaluate();

  return {
    colLabel,
    dureeTexte: `${dureeRoll.total} ${unite}`,
    formule: `${formuleDe} ${unite}`
  };
}

export async function testerOmbre(actor) {
  if (!actor || actor.type !== "nephilim") {
    ui.notifications.warn("Sélectionnez un acteur Nephilim pour tester l'Ombre.");
    return null;
  }

  const kaVal = Math.max(1, Number(actor.system.ka?.valeur) || 0);
  const kaSol = Number(actor.system.simulacre?.kaSoleil) || 10;
  const roll = await new Roll("1d100").evaluate();
  const res = evaluerD100(roll.total, kaVal);

  let blocResultat = `<p class="neph-alert success"><i class="fa-solid fa-shield"></i> Le Nephilim conserve le contrôle de son simulacre.</p>`;

  if (!res.reussite) {
    const duree = await _determinerDureeOmbre(actor);
    blocResultat = `
      <p class="neph-alert danger">
        <i class="fa-solid fa-mask"></i> <strong>Le Nephilim tombe en Ombre !</strong><br />
        Le simulacre reprend le contrôle pendant <strong>${duree.dureeTexte}</strong>
        <em>(Ka-Soleil ${kaSol}, ${duree.colLabel} : ${duree.formule})</em>.
      </p>
    `;
  }

  const content = `
    <div class="nephilim2e chat-card">
      <header class="card-header">
        <h3><i class="fa-solid fa-mask"></i> Test d'Ombre</h3>
        <span class="seuil-badge">Ka × 1 : ${kaVal}%</span>
      </header>
      <div class="card-result ${res.cssClass}">
        <span class="roll-total">${roll.total}</span>
        <span class="roll-outcome">${res.reussite ? "Contrôle maintenu" : "Passage en Ombre"}</span>
      </div>
      ${blocResultat}
    </div>
  `;

  await roll.toMessage({ speaker: ChatMessage.getSpeaker({ actor }), content });
  return { roll, res };
}

export async function testerKhaiba(actor) {
  if (!actor || actor.type !== "nephilim") {
    ui.notifications.warn("Sélectionnez un acteur Nephilim pour tester le Khaïba.");
    return null;
  }

  const khaiba = Math.max(0, Number(actor.system.ka?.khaiba) || 0);
  if (khaiba <= 0) {
    ui.notifications.info(`${actor.name} a 0 % en Khaïba : aucun risque pour le moment.`);
    return null;
  }

  const roll = await new Roll("1d100").evaluate();
  const succombe = roll.total <= khaiba;

  const content = `
    <div class="nephilim2e chat-card">
      <header class="card-header">
        <h3><i class="fa-solid fa-biohazard"></i> Test de Khaïba</h3>
        <span class="seuil-badge">Khaïba : ${khaiba}%</span>
      </header>
      <p class="card-detail">Le Nephilim bascule si le jet est &le; ${khaiba}% (résiste si &gt; ${khaiba}%).</p>
      <div class="card-result ${succombe ? "crit-failure" : "success"}">
        <span class="roll-total">${roll.total}</span>
        <span class="roll-outcome">${succombe ? "Basculement en Khaïba !" : "Résistance réussie"}</span>
      </div>
      ${succombe ? `<p class="neph-alert danger"><i class="fa-solid fa-skull"></i> Le Nephilim succombe à la folie du Khaïba !</p>` : ""}
    </div>
  `;

  await roll.toMessage({ speaker: ChatMessage.getSpeaker({ actor }), content });
  return { roll, succombe };
}

export async function testerNarcose(actor) {
  if (!actor || actor.type !== "nephilim") {
    ui.notifications.warn("Sélectionnez un acteur Nephilim pour tester la Narcose.");
    return null;
  }

  const kaVal = Number(actor.system.ka?.valeur) || 0;
  const seuilEviter = Math.max(1, kaVal * 3);
  const seuilSortir = Math.max(1, Math.round(kaVal * 0.1));

  const choix = await foundry.applications.api.DialogV2.wait({
    window: { title: `Test de Narcose — ${actor.name}` },
    content: `<p>Choisissez le type de test de <strong>Narcose</strong> (Livre de base p. 150) :</p>`,
    buttons: [
      { action: "eviter", label: `Éviter la Narcose (Ka × 3 : ${seuilEviter}%)`, icon: "fa-solid fa-bed", default: true },
      { action: "sortir", label: `Sortir de Narcose (10% du Ka : ${seuilSortir}%)`, icon: "fa-solid fa-sun" }
    ],
    rejectClose: false
  });
  if (!choix) return null;

  const isSortir = choix === "sortir";
  const seuil = isSortir ? seuilSortir : seuilEviter;
  const label = isSortir ? "Sortir de Narcose (10% du Ka)" : "Éviter la Narcose (Ka × 3)";
  const detail = isSortir
    ? "Effort volontaire : nécessite deux réussites pour sortir de Narcose."
    : "Test effectué toutes les 24h sans simulacre (stase pleine).";

  return lancerJetD100(actor, { label, seuilBase: seuil, detail });
}

export async function lancerJetCaracteristique(actor, caracKey) {
  const caracCfg = CONFIG.NEPHILIM2E.caracteristiques[caracKey];
  const caracData = actor.system.simulacre?.caracteristiques?.[caracKey];
  if (!caracCfg || !caracData) return null;

  const val = caracData.total;
  const label = game.i18n.localize(caracCfg.label);
  const jetNom = caracCfg.jetNom;

  const formHtml = `
    <form class="neph-dialog-form">
      <p><strong>${jetNom} (${label})</strong> — Valeur : <strong>${val}</strong></p>
      <div class="neph-dialog-row">
        <label>Multiplicateur</label>
        <select name="mult">
          <option value="5">× 5 — Très facile (${val * 5}%)</option>
          <option value="4">× 4 — Facile (${val * 4}%)</option>
          <option value="3">× 3 — Normal (${val * 3}%)</option>
          <option value="2" selected>× 2 — Standard / Délicat (${val * 2}%)</option>
          <option value="1">× 1 — Difficile (${val}%)</option>
          <option value="0.5">× 1/2 — Presque impossible (${Math.floor(val / 2)}%)</option>
        </select>
      </div>
      <div class="neph-dialog-row">
        <label>Modificateur (%)</label>
        <input type="number" name="mod" value="0" />
      </div>
    </form>
  `;

  const result = await foundry.applications.api.DialogV2.prompt({
    window: { title: `Jet de ${jetNom} (${label})` },
    content: formHtml,
    ok: {
      label: "Lancer le d100",
      icon: "fa-solid fa-dice",
      callback: (event, button) => {
        const form = button.form;
        return {
          mult: Number(form.elements.mult.value) || 2,
          mod: Number(form.elements.mod.value) || 0
        };
      }
    },
    rejectClose: false
  });

  if (!result) return null;

  const seuilBase = Math.floor(val * result.mult);
  const multLabel = result.mult === 0.5 ? "×1/2" : `×${result.mult}`;
  return lancerJetD100(actor, {
    label: `${jetNom} — ${label} (${multLabel})`,
    seuilBase,
    modificateur: result.mod,
    detail: `${label} ${val} ${multLabel}${result.mod ? ` | Mod ${result.mod > 0 ? "+" : ""}${result.mod}%` : ""}`
  });
}

export async function lancerJetPotentiel(actor = null, { label = "Potentiel", potentiel = 10 } = {}) {
  const formHtml = `
    <form class="neph-dialog-form">
      <div class="neph-dialog-row">
        <label>Intitulé</label>
        <input type="text" name="label" value="${label}" />
      </div>
      <div class="neph-dialog-row">
        <label>Valeur du Potentiel (POT)</label>
        <input type="number" name="pot" value="${potentiel}" min="0" />
      </div>
      <div class="neph-dialog-row">
        <label>Multiplicateur</label>
        <select name="mult">
          <option value="3" selected>× 3 (Jet de Potentiel standard)</option>
          <option value="5">× 5 (Équivalent % direct)</option>
          <option value="2">× 2</option>
          <option value="1">× 1</option>
        </select>
      </div>
      <div class="neph-dialog-row">
        <label>Modificateur (%)</label>
        <input type="number" name="mod" value="0" />
      </div>
    </form>
  `;

  const data = await foundry.applications.api.DialogV2.prompt({
    window: { title: "Jet de Potentiel" },
    content: formHtml,
    ok: {
      label: "Lancer le d100",
      icon: "fa-solid fa-dice",
      callback: (event, button) => {
        const form = button.form;
        return {
          label: form.elements.label.value.trim() || "Potentiel",
          pot: Number(form.elements.pot.value) || 0,
          mult: Number(form.elements.mult.value) || 3,
          mod: Number(form.elements.mod.value) || 0
        };
      }
    },
    rejectClose: false
  });

  if (!data) return null;

  return lancerJetD100(actor, {
    label: `Potentiel : ${data.label}`,
    seuilBase: data.pot * data.mult,
    modificateur: data.mod,
    detail: `POT ${data.pot} × ${data.mult}${data.mod ? ` | Mod ${data.mod > 0 ? "+" : ""}${data.mod}%` : ""}`
  });
}

export async function ouvrirTableUniverselle(actor = null, { actifDefaut = 10, passifDefaut = 10, labelActif = "Actif", labelPassif = "Passif" } = {}) {
  let presetsHtml = "";
  if (actor?.type === "nephilim") {
    const sys = actor.system;
    const opts = [
      `<option value="">— Préréglage Actif (optionnel) —</option>`,
      `<optgroup label="Ka &amp; Caractéristiques">`,
      `<option value="${sys.ka.valeur}" data-label="Ka (${sys.ka.valeur})">Ka (${sys.ka.valeur})</option>`,
      `<option value="${sys.simulacre.kaSoleil}" data-label="Ka-Soleil (${sys.simulacre.kaSoleil})">Ka-Soleil (${sys.simulacre.kaSoleil})</option>`
    ];
    for (const [k, cfg] of Object.entries(CONFIG.NEPHILIM2E.kaElements)) {
      const v = sys.pentacle.elements[k]?.valeur ?? 0;
      const nom = game.i18n.localize(cfg.label);
      opts.push(`<option value="${v}" data-label="Ka-${nom} (${v})">Ka-${nom} (${v})</option>`);
    }
    for (const [k, cfg] of Object.entries(CONFIG.NEPHILIM2E.caracteristiques)) {
      const v = sys.simulacre.caracteristiques[k]?.total ?? 0;
      const nom = game.i18n.localize(cfg.label);
      opts.push(`<option value="${v}" data-label="${nom} (${v})">${nom} (${v})</option>`);
    }
    opts.push(`</optgroup>`);

    const clesCourantes = new Set(["athletisme", "nager", "sInformer", "histoire", "esoterisme"]);
    const compOpts = [];
    for (const [gKey, gCfg] of Object.entries(CONFIG.NEPHILIM2E.groupesCompetences)) {
      const base = sys.bases?.[gKey] ?? 0;
      for (const skKey of gCfg.competences) {
        const sk = sys.competences?.[gKey]?.[skKey];
        if (!sk) continue;
        if (!sk.favori && sk.nephilim === 0 && sk.simulacre === 0 && !clesCourantes.has(skKey)) continue;
        const bestScore = Math.max(base + sk.nephilim, base + sk.simulacre);
        const pot = Math.round(bestScore / 5);
        const nom = game.i18n.localize(`NEPHILIM2E.Competences.${skKey}`);
        compOpts.push(`<option value="${pot}" data-label="POT ${nom} (${bestScore}% ÷ 5)">${nom} : ${bestScore}% → POT ${pot}</option>`);
      }
    }
    if (compOpts.length) {
      opts.push(`<optgroup label="Compétences converties en POT (÷ 5)">${compOpts.join("")}</optgroup>`);
    }

    presetsHtml = `
      <div class="neph-dialog-row">
        <label>Source Actif (${actor.name})</label>
        <select name="presetActif">${opts.join("")}</select>
      </div>
    `;
  }

  const seuilInit = CONFIG.NEPHILIM2E.calculerSeuilTU(actifDefaut, passifDefaut);

  const formHtml = `
    <form class="neph-dialog-form neph-tu-form">
      ${presetsHtml}
      <div class="neph-tu-converter">
        <span>Convertir % → POT (÷ 5) :</span>
        <input type="number" name="convPct" placeholder="Ex: 48" min="0" />
        <button type="button" class="quick-tool-btn" data-conv-target="actif">→ Actif</button>
        <button type="button" class="quick-tool-btn" data-conv-target="passif">→ Passif</button>
      </div>
      <div class="neph-tu-grid">
        <div class="neph-tu-col">
          <label>Libellé Actif</label>
          <input type="text" name="labelActif" value="${labelActif}" />
          <label>Valeur Active</label>
          <input type="number" name="actif" value="${actifDefaut}" />
        </div>
        <div class="neph-tu-vs">VS</div>
        <div class="neph-tu-col">
          <label>Libellé Passif</label>
          <input type="text" name="labelPassif" value="${labelPassif}" />
          <label>Valeur Passive</label>
          <input type="number" name="passif" value="${passifDefaut}" />
        </div>
      </div>
      <div class="neph-dialog-row">
        <label>Modificateur (%)</label>
        <input type="number" name="mod" value="0" />
      </div>
      <div class="neph-tu-preview">
        Seuil Table Universelle : <strong data-tu-seuil>${seuilInit}%</strong>
      </div>
    </form>
  `;

  const data = await foundry.applications.api.DialogV2.prompt({
    window: { title: "Table de Résolution Universelle" },
    content: formHtml,
    render: (event, dialog) => {
      const el = dialog.element;
      const actifInput = el.querySelector("input[name='actif']");
      const passifInput = el.querySelector("input[name='passif']");
      const modInput = el.querySelector("input[name='mod']");
      const labelActifInput = el.querySelector("input[name='labelActif']");
      const labelPassifInput = el.querySelector("input[name='labelPassif']");
      const presetSelect = el.querySelector("select[name='presetActif']");
      const convPctInput = el.querySelector("input[name='convPct']");
      const previewEl = el.querySelector("[data-tu-seuil]");

      const updatePreview = () => {
        const base = CONFIG.NEPHILIM2E.calculerSeuilTU(actifInput.value, passifInput.value);
        const mod = Number(modInput.value) || 0;
        previewEl.textContent = `${Math.max(1, base + mod)}%`;
      };

      actifInput?.addEventListener("input", updatePreview);
      passifInput?.addEventListener("input", updatePreview);
      modInput?.addEventListener("input", updatePreview);
      presetSelect?.addEventListener("change", (ev) => {
        const opt = ev.currentTarget.selectedOptions[0];
        if (!opt || !opt.value) return;
        actifInput.value = opt.value;
        labelActifInput.value = opt.dataset.label || "Actif";
        updatePreview();
      });

      el.querySelectorAll("button[data-conv-target]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const pct = Number(convPctInput?.value);
          if (Number.isNaN(pct) || convPctInput?.value === "") return;
          const pot = Math.round(pct / 5);
          if (btn.dataset.convTarget === "actif") {
            actifInput.value = pot;
            labelActifInput.value = `POT (${pct}% ÷ 5)`;
          } else {
            passifInput.value = pot;
            labelPassifInput.value = `POT (${pct}% ÷ 5)`;
          }
          updatePreview();
        });
      });
    },
    ok: {
      label: "Résoudre l'opposition",
      icon: "fa-solid fa-scale-balanced",
      callback: (event, button) => {
        const form = button.form;
        return {
          actif: Number(form.elements.actif.value) || 0,
          passif: Number(form.elements.passif.value) || 0,
          mod: Number(form.elements.mod.value) || 0,
          labelActif: form.elements.labelActif.value.trim() || "Actif",
          labelPassif: form.elements.labelPassif.value.trim() || "Passif"
        };
      }
    },
    rejectClose: false
  });

  if (!data) return null;

  const seuilTU = CONFIG.NEPHILIM2E.calculerSeuilTU(data.actif, data.passif);
  return lancerJetD100(actor, {
    label: `Table Universelle : ${data.labelActif} vs ${data.labelPassif}`,
    seuilBase: seuilTU,
    modificateur: data.mod,
    detail: `Actif (${data.actif}) vs Passif (${data.passif}) → ${seuilTU}%${data.mod ? ` | Mod ${data.mod > 0 ? "+" : ""}${data.mod}%` : ""}`
  });
}

export async function lancerDeRessource(actor, resKey) {
  const resCfg = CONFIG.NEPHILIM2E.ressourcesCthulhu[resKey];
  const resData = actor.system.ressources?.[resKey];
  if (!resCfg || !resData) return null;

  const deActuel = resData.de;
  const deCfg = CONFIG.NEPHILIM2E.desRessources[deActuel];
  const label = game.i18n.localize(resCfg.label);

  if (!deCfg || deCfg.faces === 0) {
    ui.notifications.warn(`${label} : ressource épuisée (0).`);
    return null;
  }

  const choix = await foundry.applications.api.DialogV2.wait({
    window: { title: `Ressource — ${label} (${deActuel})` },
    content: `<p>Effectuer un jet de ressource <strong>${label}</strong> (<strong>${deActuel}</strong> — dégradation sur 1 ou 2) :</p>`,
    buttons: [
      { action: "avantage", label: `Avantage (2${deActuel}, meilleur)`, icon: "fa-solid fa-angles-up" },
      { action: "normal", label: `Normal (1${deActuel})`, icon: "fa-solid fa-dice", default: true },
      { action: "desavantage", label: `Désavantage (2${deActuel}, moins bon)`, icon: "fa-solid fa-angles-down" }
    ],
    rejectClose: false
  });

  if (!choix) return null;

  const formules = {
    normal:      { formula: `1d${deCfg.faces}`,   texte: "Normal" },
    avantage:    { formula: `2d${deCfg.faces}kh`, texte: "Avantage" },
    desavantage: { formula: `2d${deCfg.faces}kl`, texte: "Désavantage" }
  };
  const mode = formules[choix] ?? formules.normal;

  const roll = await new Roll(mode.formula).evaluate();
  const degrade = roll.total <= 2;
  const prochainDe = deCfg.suivant;

  let detailHtml = "";
  const diceResults = roll.dice?.[0]?.results ?? [];
  if (diceResults.length > 1) {
    const formatted = diceResults
      .map((r) => (r.active ? `<strong>${r.result}</strong>` : `<span class="discarded-die">${r.result}</span>`))
      .join(" / ");
    detailHtml = `<p class="card-detail">Dés lancés (${mode.texte}) : ${formatted}</p>`;
  }

  const badgeTexte = choix === "normal" ? deActuel : `${deActuel} (${mode.texte})`;

  const boutonDegradation = degrade
    ? `<div class="card-actions">
         <button type="button" class="neph-chat-btn" data-action="degraderRessource"
                 data-actor-uuid="${actor.uuid}" data-res-key="${resKey}" data-next-die="${prochainDe}">
           <i class="fa-solid fa-arrow-down"></i> Dégrader ${label} (${deActuel} → ${prochainDe})
         </button>
       </div>`
    : "";

  const content = `
    <div class="nephilim2e chat-card">
      <header class="card-header">
        <h3><i class="${resCfg.icon}"></i> Ressource : ${label}</h3>
        <span class="seuil-badge">${badgeTexte}</span>
      </header>
      ${detailHtml}
      <div class="card-result ${degrade ? "failure" : "success"}">
        <span class="roll-total">${roll.total}</span>
        <span class="roll-outcome">${degrade ? "Dégradation (1-2)" : "Ressource maintenue"}</span>
      </div>
      ${boutonDegradation}
    </div>
  `;

  await roll.toMessage({
    speaker: ChatMessage.getSpeaker({ actor }),
    content
  });
  return { roll, degrade, prochainDe };
}

export async function lancerSauvegarde(actor, caracKey) {
  const caracCfg = CONFIG.NEPHILIM2E.caracteristiques[caracKey];
  const caracData = actor.system.simulacre?.caracteristiques?.[caracKey];
  if (!caracCfg || !caracData) return null;

  const seuil = caracData.total;
  const label = game.i18n.localize(caracCfg.label);

  const choix = await foundry.applications.api.DialogV2.wait({
    window: { title: `Sauvegarde — ${label} (${seuil})` },
    content: `<p>Effectuer une sauvegarde de <strong>${label}</strong> (réussite sur &le; <strong>${seuil}</strong>) :</p>`,
    buttons: [
      { action: "avantage", label: "Avantage (2d20 bas)", icon: "fa-solid fa-angles-up" },
      { action: "normal", label: "Normal (1d20)", icon: "fa-solid fa-dice-d20", default: true },
      { action: "desavantage", label: "Désavantage (2d20 haut)", icon: "fa-solid fa-angles-down" }
    ],
    rejectClose: false
  });

  if (!choix) return null;

  const formules = {
    normal: { formula: "1d20", texte: "Normal" },
    avantage: { formula: "2d20kl", texte: "Avantage" },
    desavantage: { formula: "2d20kh", texte: "Désavantage" }
  };
  const mode = formules[choix] ?? formules.normal;

  const roll = await new Roll(mode.formula).evaluate();
  const reussite = roll.total <= seuil;

  let outcome = reussite ? "Sauvegarde réussie" : "Sauvegarde ratée";
  let cssClass = reussite ? "success" : "failure";
  if (roll.total === 1) {
    outcome = "Réussite Critique (1)";
    cssClass = "crit-success";
  } else if (roll.total === 20) {
    outcome = "Échec Critique (20)";
    cssClass = "crit-failure";
  }

  const content = `
    <div class="nephilim2e chat-card">
      <header class="card-header">
        <h3>Sauvegarde : ${label}</h3>
        <span class="seuil-badge">${mode.texte} (&le; ${seuil})</span>
      </header>
      <div class="card-result ${cssClass}">
        <span class="roll-total">${roll.total}</span>
        <span class="roll-outcome">${outcome}</span>
      </div>
    </div>
  `;

  await roll.toMessage({
    speaker: ChatMessage.getSpeaker({ actor }),
    content
  });
  return { roll, reussite };
}
