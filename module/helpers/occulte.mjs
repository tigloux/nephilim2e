import { evaluerD100 } from "./rolls.mjs";

/**
 * Tables officielles des Maladresses (Nephilim 2E, Livre de base).
 */
export const MALADRESSES_MAGIE = [
  { max: 20,  titre: "Dispersion", desc: "Le sortilège se répand dans les champs magiques et n'a aucun effet." },
  { max: 40,  titre: "Mauvais ciblage", desc: "La cible est déterminée aléatoirement ou au choix du MJ, de façon néfaste au personnage." },
  { max: 50,  titre: "Erreur d'incantation", desc: "Un autre sortilège du même cercle est lancé à la place (aléatoire ou choix du MJ)." },
  { max: 60,  titre: "Sortilège incontrôlable", desc: "Le sortilège produit des effets aussi inattendus que brutaux, nuisant au personnage (choix du MJ)." },
  { max: 70,  titre: "Effets contraires", desc: "Les effets du sortilège sont l'inverse de ceux escomptés (ex. soins → blessures)." },
  { max: 80,  titre: "Apparition (Effet-Dragon)", desc: "Un Effet-Dragon de même élément que le sortilège naît des courants et attaque le lanceur. Le sort est sans effet." },
  { max: 90,  titre: "Inconscience", desc: "Le Nephilim sombre dans l'inconscience pour 1d6 minutes (état similaire au Chakra) et le sort est incontrôlé." },
  { max: 100, titre: "Libération du Ka", desc: "Le Ka-élément s'échappe et provoque une émulation incontrôlée des champs alentour pendant 1d6 minutes." },
  { max: 999, titre: "Entropie", desc: "Le pentacle s'abîme (Libération du Ka sur tous les éléments). Le Nephilim perd définitivement 1 point de Ka et gagne +1 % en Khaïba." }
];

export const MALADRESSES_ALCHIMIE = [
  { max: 10,  titre: "Erreur de cible", desc: "La formule n'atteint pas la cible choisie, mais une autre (en principe la plus proche)." },
  { max: 20,  titre: "Révolte de la matière", desc: "Le Ka de la matière réagit violemment : l'alchimiste encaisse 1 niveau de blessure (1er cercle), 2 (2e cercle) ou 3 (Grand Œuvre)." },
  { max: 30,  titre: "Désintégration des Substances", desc: "Les Substances portées sont détruites (70 % : même type uniquement ; 30 % : toutes les Substances)." },
  { max: 40,  titre: "Transmutation contraire", desc: "La formule produit les effets inverses de ceux prescrits (interprétation du MJ)." },
  { max: 50,  titre: "Transmutation chaotique", desc: "La Substance répand ses effets dans l'anarchie totale." },
  { max: 60,  titre: "Perte du lien alchimique", desc: "Le lien alchimique avec l'Athanor / le laboratoire est brisé." },
  { max: 70,  titre: "Effet-Dragon", desc: "Le Ka de la matière implose et engendre un Effet-Dragon de même élément qui attaque le lanceur." },
  { max: 80,  titre: "Dissolution du métamorphe", desc: "La transmutation se retourne contre l'alchimiste : son métamorphe perd 1d10 points." },
  { max: 90,  titre: "Désintégration du focus", desc: "Le focus tombe en poussière (si apprise par cœur, le Nephilim perd 1 point de Ka et oublie la formule)." },
  { max: 999, titre: "Désintégration du laboratoire", desc: "Le laboratoire explose. Les constructs sont détruits, sauf l'Athanor qui perd 1d10 points dans chaque Ka-élément." }
];

function _trouverEntreeTable(table, total) {
  return table.find((e) => total <= e.max) ?? table[table.length - 1];
}

function _formatDureeMagie(seuil, cercle, accelere, stasePts, sacrifice) {
  const base = Math.max(1, Math.floor((Number(seuil) || 0) / 10));
  const niveauCercle = cercle === "grandSecret" ? 3 : (cercle === "haute" ? 2 : 1);

  if (sacrifice) {
    return `${niveauCercle * 2} Passes (Rituel de Sacrifice)`;
  }

  let dureeTexte = "";
  if (accelere) {
    if (cercle === "grandSecret") dureeTexte = `${base} minute(s)`;
    else if (cercle === "haute") dureeTexte = `${base} Passe(s)`;
    else dureeTexte = "Instantané";
  } else {
    if (cercle === "grandSecret") dureeTexte = `${base} heure(s)`;
    else if (cercle === "haute") dureeTexte = `${base} minute(s)`;
    else dureeTexte = `${base} Passe(s)`;
  }

  if (stasePts > 0) {
    return `${dureeTexte} + ${stasePts} Passe(s) (Stase)`;
  }
  return dureeTexte;
}

/* ========================================================================== */
/*  1. MAGIE (SORTILÈGES)                                                     */
/* ========================================================================== */

/**
 * Ouvre le dialogue de lancement d'un Sortilège de Magie (Nephilim 2E)
 * et exécute la Prime opération (compétence du cercle).
 */
export async function lancerSortilege(actor, item) {
  const sys = item.system;
  const cercle = sys.cercle || "basse";
  const elemKey = sys.element || "feu";
  const seuilSort = Number(sys.seuil) || 0;

  const cercleCfg = CONFIG.NEPHILIM2E.cerclesMagie[cercle] ?? CONFIG.NEPHILIM2E.cerclesMagie.basse;
  const elemCfg = CONFIG.NEPHILIM2E.kaElements[elemKey] ?? CONFIG.NEPHILIM2E.kaElements.feu;
  const labelCercle = game.i18n.localize(cercleCfg.label);
  const labelElem = game.i18n.localize(elemCfg.label);

  const compCercle = Number(actor.system.sciencesOccultes?.magie?.[cercle]) || 0;
  const kaElem = Number(actor.system.pentacle?.elements?.[elemKey]?.valeur) || 0;
  const staseDispo = Number(actor.system.pentacle?.elements?.[elemKey]?.stase) || 0;
  const modAstro = actor.getModificateurAstrologique(elemKey);
  const malusSante = Number(actor.system.sante?.malusGlobal) || 0;
  const coutSacrifice = cercle === "grandSecret" ? 3 : (cercle === "haute" ? 2 : 1);
  const interditLune = elemKey === "lune" || actor.system.pentacle?.dominant === "lune";

  const alerteSeuil = compCercle < seuilSort
    ? `<p class="neph-alert warn"><i class="fa-solid fa-triangle-exclamation"></i> Compétence (${compCercle}%) inférieure au seuil du sort (${seuilSort}%).</p>`
    : "";

  const dureeNormale = _formatDureeMagie(seuilSort, cercle, false, 0, false);

  const content = `
    <form class="neph-dialog-form">
      <div class="neph-occult-summary">
        <div><strong>${item.name}</strong> — ${labelCercle} (${labelElem})</div>
        <div>Seuil : <strong>${seuilSort}%</strong> | Compétence : <strong>${compCercle}%</strong> | Durée : <strong>${dureeNormale}</strong></div>
        <div>Ka-${labelElem} : <strong>${kaElem}</strong> | Astro : <strong>${modAstro >= 0 ? "+" : ""}${modAstro}</strong> | Stase dispo : <strong>${staseDispo}</strong></div>
      </div>
      ${alerteSeuil}
      <div class="neph-dialog-row">
        <label>Accélérer l'incantation</label>
        <label class="checkbox-inline">
          <input type="checkbox" name="accelere" />
          <span>Compétence ÷ 2 (${Math.floor(compCercle / 2)}%), unité de temps inférieure</span>
        </label>
      </div>
      <div class="neph-dialog-row">
        <label>Rituel de la Stase</label>
        <input type="number" name="stasePts" value="0" min="0" max="${staseDispo}" />
      </div>
      <div class="neph-dialog-row">
        <label>Rituel de Sacrifice</label>
        <label class="checkbox-inline">
          <input type="checkbox" name="sacrifice" ${interditLune ? "disabled" : ""} />
          <span>${interditLune ? "Interdit aux Nephilim / sorts de Lune" : `Sacrifier ${coutSacrifice} pt(s) de Ka-${labelElem} (2e op. auto + jet Khaïba)`}</span>
        </label>
      </div>
      <div class="neph-dialog-row">
        <label>Modificateur libre (%)</label>
        <input type="number" name="mod" value="0" />
      </div>
    </form>
  `;

  const opts = await foundry.applications.api.DialogV2.prompt({
    window: { title: `Sortilège — ${item.name}` },
    content,
    ok: {
      label: "1re Opération (Compétence)",
      icon: "fa-solid fa-wand-sparkles",
      callback: (event, button) => {
        const form = button.form;
        return {
          accelere: Boolean(form.elements.accelere?.checked),
          stasePts: Math.min(staseDispo, Math.max(0, Number(form.elements.stasePts?.value) || 0)),
          sacrifice: Boolean(form.elements.sacrifice?.checked) && !interditLune,
          mod: Number(form.elements.mod?.value) || 0
        };
      }
    },
    rejectClose: false
  });

  if (!opts) return null;

  const baseComp = opts.accelere ? Math.floor(compCercle / 2) : compCercle;
  const seuilFinal = Math.max(1, baseComp + malusSante + opts.mod);
  const dureeFinale = _formatDureeMagie(seuilSort, cercle, opts.accelere, opts.stasePts, opts.sacrifice);

  const roll = await new Roll("1d100").evaluate();
  const res = evaluerD100(roll.total, seuilFinal);
  const margeTexte = res.marge >= 0 ? `+${res.marge}` : `${res.marge}`;

  const details = [`${labelCercle} ${baseComp}%${opts.accelere ? " (accéléré ÷2)" : ""}`];
  if (malusSante) details.push(`Santé ${malusSante}%`);
  if (opts.mod) details.push(`Mod ${opts.mod > 0 ? "+" : ""}${opts.mod}%`);
  details.push(`Durée : ${dureeFinale}`);

  const actionsHtml = [];

  if (opts.sacrifice) {
    actionsHtml.push(`
      <button type="button" class="neph-chat-btn warn" data-action="sacrifierKa"
              data-actor-uuid="${actor.uuid}" data-element="${elemKey}" data-cout="${coutSacrifice}">
        <i class="fa-solid fa-droplet"></i> Sacrifier ${coutSacrifice} pt(s) de Ka-${labelElem} (Rituel de Sacrifice)
      </button>
    `);
  } else {
    if (opts.stasePts > 0) {
      actionsHtml.push(`
        <button type="button" class="neph-chat-btn" data-action="depenserStase"
                data-actor-uuid="${actor.uuid}" data-element="${elemKey}" data-points="${opts.stasePts}">
          <i class="fa-solid fa-gem"></i> Dépenser ${opts.stasePts} pt(s) de Stase (${labelElem})
        </button>
      `);
    }
    if (res.reussite) {
      const kaEff = Math.max(0, kaElem + modAstro + opts.stasePts);
      const seuilKa = kaEff * cercleCfg.multiplicateur;
      actionsHtml.push(`
        <button type="button" class="neph-chat-btn primary" data-action="secondeOpMagie"
                data-actor-uuid="${actor.uuid}" data-item-id="${item.id}" data-nom="${foundry.utils.escapeHTML(item.name)}"
                data-cercle="${cercle}" data-element="${elemKey}" data-mult="${cercleCfg.multiplicateur}"
                data-stase-bonus="${opts.stasePts}">
          <i class="fa-solid fa-fire"></i> 2e Opération : Ka-${labelElem} ×${cercleCfg.multiplicateur} (${seuilKa}%)
        </button>
      `);
    }
  }

  let noteHtml = "";
  if (res.reussite && res.critique) {
    noteHtml = `<p class="neph-alert info"><i class="fa-solid fa-star"></i> Réussite critique : jet d'expérience immédiat en ${labelCercle} !</p>`;
  } else if (!res.reussite && res.critique) {
    noteHtml = `<p class="card-detail">Échec critique sur la Prime opération : le rituel échoue sans conséquence (règle 2E).</p>`;
  } else if (opts.sacrifice && res.reussite) {
    noteHtml = `<p class="neph-alert info"><i class="fa-solid fa-check"></i> Rituel de Sacrifice réussi : le sortilège se déclenche automatiquement (pensez au jet de Khaïba).</p>`;
  }

  const contentCard = `
    <div class="nephilim2e chat-card occult-card">
      <header class="card-header">
        <h3><i class="fa-solid fa-wand-sparkles"></i> ${item.name} — 1re Opération</h3>
        <span class="seuil-badge">Seuil : ${seuilFinal}%</span>
      </header>
      <p class="card-detail">${details.join(" | ")}</p>
      <div class="card-result ${res.cssClass}">
        <span class="roll-total">${roll.total}</span>
        <div class="roll-outcome-wrap">
          <span class="roll-outcome">${res.label}</span>
          <span class="roll-margin">Marge : ${margeTexte}</span>
        </div>
      </div>
      ${noteHtml}
      ${actionsHtml.length ? `<div class="card-actions stack">${actionsHtml.join("")}</div>` : ""}
    </div>
  `;

  await roll.toMessage({ speaker: ChatMessage.getSpeaker({ actor }), content: contentCard });
  return { roll, res };
}

/**
 * Exécute la Seconde opération de Magie (Jet de Ka-élément ×3 / ×2 / ×1)
 * avec gestion des tentatives dégressives et des maladresses.
 */
export async function lancerSecondeOperationMagie(actor, { nom, cercle, element, mult, staseBonus = 0 }) {
  const elemCfg = CONFIG.NEPHILIM2E.kaElements[element] ?? CONFIG.NEPHILIM2E.kaElements.feu;
  const labelElem = game.i18n.localize(elemCfg.label);
  const kaElem = Number(actor.system.pentacle?.elements?.[element]?.valeur) || 0;
  const modAstro = actor.getModificateurAstrologique(element);
  const m = Number(mult) || 1;
  const bonusS = Number(staseBonus) || 0;

  const kaEff = Math.max(0, kaElem + modAstro + bonusS);
  const seuilFinal = Math.max(1, kaEff * m);

  const roll = await new Roll("1d100").evaluate();
  const res = evaluerD100(roll.total, seuilFinal);
  const margeTexte = res.marge >= 0 ? `+${res.marge}` : `${res.marge}`;

  const detail = `(Ka-${labelElem} ${kaElem}${modAstro ? ` ${modAstro > 0 ? "+" : ""}${modAstro} astro` : ""}${bonusS ? ` +${bonusS} stase` : ""}) × ${m}`;
  const actionsHtml = [];
  let noteHtml = "";

  if (res.reussite) {
    noteHtml = `<p class="neph-alert success"><i class="fa-solid fa-sparkles"></i> Le sortilège <strong>${nom}</strong> prend effet !${res.critique ? " (Réussite critique : jet d'XP en Ka en fin de scénario.)" : ""}</p>`;
  } else if (res.critique) {
    noteHtml = `<p class="neph-alert danger"><i class="fa-solid fa-skull"></i> Échec critique ! Jet obligatoire sur la Table des Maladresses de Magie et +1 % en Khaïba.</p>`;
    actionsHtml.push(`
      <button type="button" class="neph-chat-btn danger" data-action="maladresseMagie"
              data-actor-uuid="${actor.uuid}" data-cercle="${cercle}" data-nom="${foundry.utils.escapeHTML(nom)}">
        <i class="fa-solid fa-burst"></i> Tirer sur la Table des Maladresses (Magie)
      </button>
      <button type="button" class="neph-chat-btn warn" data-action="ajouterKhaiba"
              data-actor-uuid="${actor.uuid}" data-delta="1">
        <i class="fa-solid fa-plus"></i> Ajouter +1 % en Khaïba
      </button>
    `);
  } else if (m > 1) {
    const nextMult = m - 1;
    const nextSeuil = Math.max(1, kaEff * nextMult);
    actionsHtml.push(`
      <button type="button" class="neph-chat-btn" data-action="secondeOpMagie"
              data-actor-uuid="${actor.uuid}" data-nom="${foundry.utils.escapeHTML(nom)}"
              data-cercle="${cercle}" data-element="${element}" data-mult="${nextMult}"
              data-stase-bonus="${bonusS}">
        <i class="fa-solid fa-rotate-right"></i> Nouvelle tentative : Ka-${labelElem} ×${nextMult} (${nextSeuil}%)
      </button>
    `);
  } else {
    noteHtml = `<p class="neph-alert warn"><i class="fa-solid fa-ban"></i> Échec définitif : impossible de relancer ce sortilège avant minuit (jour suivant).</p>`;
  }

  const contentCard = `
    <div class="nephilim2e chat-card occult-card">
      <header class="card-header">
        <h3><i class="fa-solid fa-fire"></i> ${nom} — 2e Opération (×${m})</h3>
        <span class="seuil-badge">Seuil : ${seuilFinal}%</span>
      </header>
      <p class="card-detail">${detail}</p>
      <div class="card-result ${res.cssClass}">
        <span class="roll-total">${roll.total}</span>
        <div class="roll-outcome-wrap">
          <span class="roll-outcome">${res.label}</span>
          <span class="roll-margin">Marge : ${margeTexte}</span>
        </div>
      </div>
      ${noteHtml}
      ${actionsHtml.length ? `<div class="card-actions stack">${actionsHtml.join("")}</div>` : ""}
    </div>
  `;

  await roll.toMessage({ speaker: ChatMessage.getSpeaker({ actor }), content: contentCard });
  return { roll, res };
}

/**
 * Tire sur la Table des Maladresses de Magie (p. 225).
 */
export async function tirerMaladresseMagie(actor, { cercle = "basse", nom = "Sortilège" } = {}) {
  const modCercle = cercle === "basse" ? 20 : (cercle === "haute" ? 10 : 0);
  const roll = await new Roll(`1d100 + ${modCercle}`).evaluate();
  const entree = _trouverEntreeTable(MALADRESSES_MAGIE, roll.total);

  const content = `
    <div class="nephilim2e chat-card occult-card">
      <header class="card-header">
        <h3><i class="fa-solid fa-burst"></i> Maladresse de Magie — ${nom}</h3>
        <span class="seuil-badge">d100${modCercle ? ` +${modCercle}` : ""}</span>
      </header>
      <div class="card-result crit-failure">
        <span class="roll-total">${roll.total}</span>
        <span class="roll-outcome">${entree.titre}</span>
      </div>
      <p class="card-detail">${entree.desc}</p>
    </div>
  `;
  await roll.toMessage({ speaker: ChatMessage.getSpeaker({ actor }), content });
  return { roll, entree };
}

/* ========================================================================== */
/*  2. KABBALE (INVOCATIONS)                                                  */
/* ========================================================================== */

/**
 * Lance une Invocation de Kabbale :
 * - Rituel long en lieu consacré (~1h) → passe directement au Contrat (Table Universelle).
 * - Procédure rapide → Concentration (Ka×5 ou Ka×3) → Apparition (Cercle) → Contrat (TU).
 */
export async function lancerInvocation(actor, item) {
  const sys = item.system;
  const cercle = sys.cercle || "premier";
  const elemKey = sys.element || "air";
  const seuilInv = Number(sys.seuil) || 0;
  const contrat = Number(sys.contrat) || 12;

  const cercleCfg = CONFIG.NEPHILIM2E.cerclesKabbale[cercle] ?? CONFIG.NEPHILIM2E.cerclesKabbale.premier;
  const elemCfg = CONFIG.NEPHILIM2E.kaElements[elemKey] ?? CONFIG.NEPHILIM2E.kaElements.air;
  const labelCercle = game.i18n.localize(cercleCfg.label);
  const labelElem = game.i18n.localize(elemCfg.label);

  const compCercle = Number(actor.system.sciencesOccultes?.kabbale?.[cercle]) || 0;
  const kaGlobal = Number(actor.system.ka?.valeur) || 0;
  const passes = Math.max(1, Math.floor(seuilInv / 10));
  const estBlesse = (Number(actor.system.sante?.niveau) || 0) > 0;

  const alerteSeuil = compCercle < seuilInv
    ? `<p class="neph-alert warn"><i class="fa-solid fa-triangle-exclamation"></i> Compétence de Kabbale (${compCercle}%) inférieure au seuil (${seuilInv}%).</p>`
    : "";

  const content = `
    <form class="neph-dialog-form">
      <div class="neph-occult-summary">
        <div><strong>${item.name}</strong> — ${labelCercle} (${sys.monde} / ${sys.sephirah})</div>
        <div>Seuil : <strong>${seuilInv}%</strong> | Compétence : <strong>${compCercle}%</strong> | Contrat : <strong>${contrat}</strong></div>
        <div>Durée rapide : <strong>${passes} Passe(s)</strong> | Élément : <strong>${labelElem}</strong> | Rupture : <em>${sys.rupture || "—"}</em></div>
      </div>
      ${alerteSeuil}
      <div class="neph-dialog-row">
        <label>Rituel long (~1h)</label>
        <label class="checkbox-inline">
          <input type="checkbox" name="rituelLong" />
          <span>Lieu consacré aux 5 éléments (Concentration &amp; Apparition auto → Contrat direct)</span>
        </label>
      </div>
      <div class="neph-dialog-row">
        <label>Milieu hostile / blessé</label>
        <label class="checkbox-inline">
          <input type="checkbox" name="hostile" ${estBlesse ? "checked" : ""} />
          <span>Concentration à Ka × 3 (${kaGlobal * 3}%) au lieu de Ka × 5 (${kaGlobal * 5}%)</span>
        </label>
      </div>
      <div class="neph-dialog-row">
        <label>Modificateur libre (%)</label>
        <input type="number" name="mod" value="0" />
      </div>
    </form>
  `;

  const opts = await foundry.applications.api.DialogV2.prompt({
    window: { title: `Invocation — ${item.name}` },
    content,
    ok: {
      label: "Lancer l'Invocation",
      icon: "fa-solid fa-pentagram",
      callback: (event, button) => {
        const form = button.form;
        return {
          rituelLong: Boolean(form.elements.rituelLong?.checked),
          hostile: Boolean(form.elements.hostile?.checked),
          mod: Number(form.elements.mod?.value) || 0
        };
      }
    },
    rejectClose: false
  });

  if (!opts) return null;

  // Rituel long (~1h en lieu consacré) : on passe directement au Contrat
  if (opts.rituelLong) {
    return lancerContratKabbale(actor, {
      nom: item.name,
      contrat,
      rupture: sys.rupture || "Non précisée",
      mod: opts.mod,
      noteContexte: "Rituel long (~1h en lieu consacré) : Concentration et Apparition automatiques."
    });
  }

  // Étape 1 : Concentration (Ka × 5 ou Ka × 3)
  const multConc = opts.hostile ? 3 : 5;
  const seuilConc = Math.max(1, kaGlobal * multConc + opts.mod);
  const roll = await new Roll("1d100").evaluate();
  const res = evaluerD100(roll.total, seuilConc);
  const margeTexte = res.marge >= 0 ? `+${res.marge}` : `${res.marge}`;

  const actionSuivante = res.reussite
    ? `<div class="card-actions">
         <button type="button" class="neph-chat-btn primary" data-action="apparitionKabbale"
                 data-actor-uuid="${actor.uuid}" data-item-id="${item.id}" data-mod="${opts.mod}">
           <i class="fa-solid fa-eye"></i> Étape 2 : Apparition (${labelCercle} : ${compCercle}%)
         </button>
       </div>`
    : `<p class="neph-alert warn">Concentration rompue : le rituel doit être repris depuis le début.</p>`;

  const contentCard = `
    <div class="nephilim2e chat-card occult-card">
      <header class="card-header">
        <h3><i class="fa-solid fa-circle-nodes"></i> ${item.name} — 1. Concentration</h3>
        <span class="seuil-badge">Seuil : ${seuilConc}%</span>
      </header>
      <p class="card-detail">Ka (${kaGlobal}) × ${multConc}${opts.hostile ? " (hostile/blessé)" : ""} | Durée : ${passes} Passe(s)</p>
      <div class="card-result ${res.cssClass}">
        <span class="roll-total">${roll.total}</span>
        <div class="roll-outcome-wrap">
          <span class="roll-outcome">${res.label}</span>
          <span class="roll-margin">Marge : ${margeTexte}</span>
        </div>
      </div>
      ${actionSuivante}
    </div>
  `;

  await roll.toMessage({ speaker: ChatMessage.getSpeaker({ actor }), content: contentCard });
  return { roll, res };
}

/**
 * Étape 2 de Kabbale : Apparition (Jet de compétence du cercle).
 */
export async function lancerApparitionKabbale(actor, item, mod = 0) {
  const sys = item.system;
  const cercle = sys.cercle || "premier";
  const cercleCfg = CONFIG.NEPHILIM2E.cerclesKabbale[cercle] ?? CONFIG.NEPHILIM2E.cerclesKabbale.premier;
  const labelCercle = game.i18n.localize(cercleCfg.label);
  const compCercle = Number(actor.system.sciencesOccultes?.kabbale?.[cercle]) || 0;
  const malusSante = Number(actor.system.sante?.malusGlobal) || 0;
  const seuilFinal = Math.max(1, compCercle + malusSante + Number(mod || 0));

  const roll = await new Roll("1d100").evaluate();
  const res = evaluerD100(roll.total, seuilFinal);
  const margeTexte = res.marge >= 0 ? `+${res.marge}` : `${res.marge}`;

  const kaGlobal = Number(actor.system.ka?.valeur) || 0;
  const seuilContrat = CONFIG.NEPHILIM2E.calculerSeuilTU(kaGlobal, sys.contrat);

  const actionSuivante = res.reussite
    ? `<div class="card-actions">
         <button type="button" class="neph-chat-btn primary" data-action="contratKabbale"
                 data-actor-uuid="${actor.uuid}" data-nom="${foundry.utils.escapeHTML(item.name)}"
                 data-contrat="${sys.contrat}" data-rupture="${foundry.utils.escapeHTML(sys.rupture || "Non précisée")}">
           <i class="fa-solid fa-scale-balanced"></i> Étape 3 : Contrat (Ka ${kaGlobal} vs ${sys.contrat} → ${seuilContrat}%)
         </button>
       </div>`
    : `<p class="neph-alert warn">L'entité n'apparaît pas : le rituel peut être recommencé.</p>`;

  const contentCard = `
    <div class="nephilim2e chat-card occult-card">
      <header class="card-header">
        <h3><i class="fa-solid fa-eye"></i> ${item.name} — 2. Apparition</h3>
        <span class="seuil-badge">Seuil : ${seuilFinal}%</span>
      </header>
      <p class="card-detail">Kabbale (${labelCercle}) ${compCercle}%${malusSante ? ` | Santé ${malusSante}%` : ""}</p>
      <div class="card-result ${res.cssClass}">
        <span class="roll-total">${roll.total}</span>
        <div class="roll-outcome-wrap">
          <span class="roll-outcome">${res.label}</span>
          <span class="roll-margin">Marge : ${margeTexte}</span>
        </div>
      </div>
      ${actionSuivante}
    </div>
  `;

  await roll.toMessage({ speaker: ChatMessage.getSpeaker({ actor }), content: contentCard });
  return { roll, res };
}

/**
 * Étape 3 de Kabbale : Contrat (Table Universelle : Ka du Nephilim vs Contrat de la créature).
 */
export async function lancerContratKabbale(actor, { nom, contrat, rupture = "Non précisée", mod = 0, noteContexte = "" }) {
  const kaGlobal = Number(actor.system.ka?.valeur) || 0;
  const valContrat = Number(contrat) || 0;
  const seuilTU = CONFIG.NEPHILIM2E.calculerSeuilTU(kaGlobal, valContrat);
  const seuilFinal = Math.max(1, seuilTU + Number(mod || 0));

  const roll = await new Roll("1d100").evaluate();
  const res = evaluerD100(roll.total, seuilFinal);
  const margeTexte = res.marge >= 0 ? `+${res.marge}` : `${res.marge}`;

  const outcomeBlock = res.reussite
    ? `<p class="neph-alert success"><i class="fa-solid fa-handshake"></i> Contrat scellé ! La créature se soumet à la volonté du kabbaliste.</p>`
    : `<p class="neph-alert danger"><i class="fa-solid fa-triangle-exclamation"></i> <strong>Rupture du contrat :</strong> ${rupture}</p>`;

  const contentCard = `
    <div class="nephilim2e chat-card occult-card">
      <header class="card-header">
        <h3><i class="fa-solid fa-scale-balanced"></i> ${nom} — 3. Contrat</h3>
        <span class="seuil-badge">Seuil : ${seuilFinal}%</span>
      </header>
      ${noteContexte ? `<p class="card-detail">${noteContexte}</p>` : ""}
      <p class="card-detail">Table Universelle : Ka (${kaGlobal}) vs Contrat (${valContrat}) → ${seuilTU}%</p>
      <div class="card-result ${res.cssClass}">
        <span class="roll-total">${roll.total}</span>
        <div class="roll-outcome-wrap">
          <span class="roll-outcome">${res.label}</span>
          <span class="roll-margin">Marge : ${margeTexte}</span>
        </div>
      </div>
      ${outcomeBlock}
    </div>
  `;

  await roll.toMessage({ speaker: ChatMessage.getSpeaker({ actor }), content: contentCard });
  return { roll, res };
}

/* ========================================================================== */
/*  3. ALCHIMIE (FORMULES)                                                    */
/* ========================================================================== */

/**
 * Lance une Formule d'Alchimie :
 * Étape 1 (Compétence du cercle) → Étape 2 (Transmutation sur Ka-élément × multiplicateur du jour).
 */
export async function lancerFormuleAlchimie(actor, item) {
  const sys = item.system;
  const cercle = sys.cercle || "oeuvreNoir";
  const elemKey = sys.element || "terre";
  const seuilForm = Number(sys.seuil) || 0;

  const cercleCfg = CONFIG.NEPHILIM2E.cerclesAlchimie[cercle] ?? CONFIG.NEPHILIM2E.cerclesAlchimie.oeuvreNoir;
  const elemCfg = CONFIG.NEPHILIM2E.kaElements[elemKey] ?? CONFIG.NEPHILIM2E.kaElements.terre;
  const labelCercle = game.i18n.localize(cercleCfg.label);
  const labelElem = game.i18n.localize(elemCfg.label);

  const compCercle = Number(actor.system.sciencesOccultes?.alchimie?.[cercle]) || 0;
  const kaElem = Number(actor.system.pentacle?.elements?.[elemKey]?.valeur) || 0;
  const modAstro = actor.getModificateurAstrologique(elemKey);
  const malusSante = Number(actor.system.sante?.malusGlobal) || 0;

  const dosesRequises = cercleCfg.doses;
  const dosesDispo = Number(sys.dosesDisponibles) || 0;
  const multJour = Math.min(cercleCfg.multiplicateur, Number(sys.multiplicateurJour ?? cercleCfg.multiplicateur));

  const alertes = [];
  if (compCercle < seuilForm) {
    alertes.push(`<p class="neph-alert warn"><i class="fa-solid fa-triangle-exclamation"></i> Compétence (${compCercle}%) inférieure au seuil (${seuilForm}%).</p>`);
  }
  if (dosesDispo < dosesRequises) {
    alertes.push(`<p class="neph-alert warn"><i class="fa-solid fa-flask"></i> Doses insuffisantes (${dosesDispo} dispo / ${dosesRequises} requise(s)).</p>`);
  }
  if (multJour <= 0) {
    alertes.push(`<p class="neph-alert danger"><i class="fa-solid fa-ban"></i> Multiplicateur journalier épuisé (×0) : impossible de retenter avant minuit (ou réinitialisez la journée).</p>`);
  }

  const content = `
    <form class="neph-dialog-form">
      <div class="neph-occult-summary">
        <div><strong>${item.name}</strong> — ${labelCercle} (${labelElem})</div>
        <div>Substance : <strong>${sys.substance || "—"}</strong> | Doses : <strong>${dosesDispo}</strong> (${dosesRequises} requise(s))</div>
        <div>Seuil : <strong>${seuilForm}%</strong> | Compétence : <strong>${compCercle}%</strong> | Mult. du jour : <strong>×${multJour}</strong></div>
        <div>Durée : <strong>${3 + dosesRequises} Passes</strong> (3 Substance + ${dosesRequises} Cercle) | Astro : <strong>${modAstro >= 0 ? "+" : ""}${modAstro}</strong></div>
      </div>
      ${alertes.join("")}
      <div class="neph-dialog-row">
        <label>Ka-${labelElem} (Athanor)</label>
        <input type="number" name="kaAthanor" value="${kaElem}" min="0" />
      </div>
      <div class="neph-dialog-row">
        <label>Modificateur libre (%)</label>
        <input type="number" name="mod" value="0" />
      </div>
    </form>
  `;

  const opts = await foundry.applications.api.DialogV2.prompt({
    window: { title: `Formule — ${item.name}` },
    content,
    ok: {
      label: "1. Jet de Formule (Cercle)",
      icon: "fa-solid fa-flask",
      callback: (event, button) => {
        const form = button.form;
        return {
          kaAthanor: Math.max(0, Number(form.elements.kaAthanor?.value) || 0),
          mod: Number(form.elements.mod?.value) || 0
        };
      }
    },
    rejectClose: false
  });

  if (!opts) return null;

  const seuilFinal = Math.max(1, compCercle + malusSante + opts.mod);
  const roll = await new Roll("1d100").evaluate();
  const res = evaluerD100(roll.total, seuilFinal);
  const margeTexte = res.marge >= 0 ? `+${res.marge}` : `${res.marge}`;

  const actionsHtml = [];
  if (res.reussite && multJour > 0) {
    const kaEff = Math.max(0, opts.kaAthanor + modAstro);
    const seuilTrans = Math.max(1, kaEff * multJour);
    actionsHtml.push(`
      <button type="button" class="neph-chat-btn primary" data-action="transmutationAlchimie"
              data-actor-uuid="${actor.uuid}" data-item-id="${item.id}" data-nom="${foundry.utils.escapeHTML(item.name)}"
              data-element="${elemKey}" data-ka-athanor="${opts.kaAthanor}" data-mult="${multJour}"
              data-doses-requises="${dosesRequises}">
        <i class="fa-solid fa-fire-burner"></i> 2. Transmutation : Ka-${labelElem} ×${multJour} (${seuilTrans}%)
      </button>
    `);
  }
  if (!res.reussite && res.critique) {
    actionsHtml.push(`
      <button type="button" class="neph-chat-btn warn" data-action="ajouterKhaiba"
              data-actor-uuid="${actor.uuid}" data-delta="1">
        <i class="fa-solid fa-plus"></i> Échec critique Cercle : +1 % Khaïba
      </button>
    `);
  }

  const contentCard = `
    <div class="nephilim2e chat-card occult-card">
      <header class="card-header">
        <h3><i class="fa-solid fa-flask"></i> ${item.name} — 1. Formule</h3>
        <span class="seuil-badge">Seuil : ${seuilFinal}%</span>
      </header>
      <p class="card-detail">${labelCercle} ${compCercle}% | Doses requises : ${dosesRequises} | Durée : ${3 + dosesRequises} Passes</p>
      <div class="card-result ${res.cssClass}">
        <span class="roll-total">${roll.total}</span>
        <div class="roll-outcome-wrap">
          <span class="roll-outcome">${res.label}</span>
          <span class="roll-margin">Marge : ${margeTexte}</span>
        </div>
      </div>
      ${actionsHtml.length ? `<div class="card-actions stack">${actionsHtml.join("")}</div>` : ""}
    </div>
  `;

  await roll.toMessage({ speaker: ChatMessage.getSpeaker({ actor }), content: contentCard });
  return { roll, res };
}

/**
 * Étape 2 d'Alchimie : Transmutation (Ka-élément de l'Athanor modifié par astro × multiplicateur).
 */
export async function lancerTransmutationAlchimie(actor, { itemId, nom, element, kaAthanor, mult, dosesRequises = 1 }) {
  const elemCfg = CONFIG.NEPHILIM2E.kaElements[element] ?? CONFIG.NEPHILIM2E.kaElements.terre;
  const labelElem = game.i18n.localize(elemCfg.label);
  const modAstro = actor.getModificateurAstrologique(element);
  const m = Number(mult) || 1;
  const kaBase = Number(kaAthanor) || 0;
  const kaEff = Math.max(0, kaBase + modAstro);
  const seuilFinal = Math.max(1, kaEff * m);

  const roll = await new Roll("1d100").evaluate();
  const res = evaluerD100(roll.total, seuilFinal);
  const margeTexte = res.marge >= 0 ? `+${res.marge}` : `${res.marge}`;

  const actionsHtml = [];
  let noteHtml = "";

  // Bouton semi-automatique de consommation des doses
  if (itemId) {
    actionsHtml.push(`
      <button type="button" class="neph-chat-btn" data-action="consommerDoses"
              data-actor-uuid="${actor.uuid}" data-item-id="${itemId}" data-doses="${dosesRequises}">
        <i class="fa-solid fa-vial"></i> Décompter ${dosesRequises} dose(s) de Substance
      </button>
    `);
  }

  if (res.reussite) {
    noteHtml = `<p class="neph-alert success"><i class="fa-solid fa-sparkles"></i> Transmutation réussie ! L'effet de <strong>${nom}</strong> se réalise immédiatement.</p>`;
  } else if (res.critique) {
    noteHtml = `<p class="neph-alert danger"><i class="fa-solid fa-skull"></i> Échec critique ! Tirez sur la Table des Incidents de Transmutation.</p>`;
    actionsHtml.push(`
      <button type="button" class="neph-chat-btn danger" data-action="maladresseAlchimie"
              data-actor-uuid="${actor.uuid}" data-nom="${foundry.utils.escapeHTML(nom)}">
        <i class="fa-solid fa-burst"></i> Table des Incidents de Transmutation
      </button>
    `);
  } else {
    const nextMult = Math.max(0, m - 1);
    if (itemId) {
      actionsHtml.push(`
        <button type="button" class="neph-chat-btn warn" data-action="majMultAlchimie"
                data-actor-uuid="${actor.uuid}" data-item-id="${itemId}" data-next-mult="${nextMult}">
          <i class="fa-solid fa-arrow-down"></i> Abaisser le multiplicateur du jour (×${m} → ×${nextMult})
        </button>
      `);
    }
    if (nextMult > 0) {
      const nextSeuil = Math.max(1, kaEff * nextMult);
      actionsHtml.push(`
        <button type="button" class="neph-chat-btn primary" data-action="transmutationAlchimie"
                data-actor-uuid="${actor.uuid}" data-item-id="${itemId || ""}" data-nom="${foundry.utils.escapeHTML(nom)}"
                data-element="${element}" data-ka-athanor="${kaBase}" data-mult="${nextMult}"
                data-doses-requises="${dosesRequises}">
          <i class="fa-solid fa-rotate-right"></i> Retenter à Ka-${labelElem} ×${nextMult} (${nextSeuil}%)
        </button>
      `);
    } else {
      noteHtml = `<p class="neph-alert warn"><i class="fa-solid fa-ban"></i> Échec définitif : dose perdue, impossible de retenter avant minuit.</p>`;
    }
  }

  const contentCard = `
    <div class="nephilim2e chat-card occult-card">
      <header class="card-header">
        <h3><i class="fa-solid fa-fire-burner"></i> ${nom} — 2. Transmutation (×${m})</h3>
        <span class="seuil-badge">Seuil : ${seuilFinal}%</span>
      </header>
      <p class="card-detail">(Athanor Ka-${labelElem} ${kaBase}${modAstro ? ` ${modAstro > 0 ? "+" : ""}${modAstro} astro` : ""}) × ${m}</p>
      <div class="card-result ${res.cssClass}">
        <span class="roll-total">${roll.total}</span>
        <div class="roll-outcome-wrap">
          <span class="roll-outcome">${res.label}</span>
          <span class="roll-margin">Marge : ${margeTexte}</span>
        </div>
      </div>
      ${noteHtml}
      ${actionsHtml.length ? `<div class="card-actions stack">${actionsHtml.join("")}</div>` : ""}
    </div>
  `;

  await roll.toMessage({ speaker: ChatMessage.getSpeaker({ actor }), content: contentCard });
  return { roll, res };
}

/**
 * Tire sur la Table des Incidents de Transmutation (Alchimie).
 */
export async function tirerMaladresseAlchimie(actor, { nom = "Formule" } = {}) {
  const roll = await new Roll("1d100").evaluate();
  const entree = _trouverEntreeTable(MALADRESSES_ALCHIMIE, roll.total);

  const content = `
    <div class="nephilim2e chat-card occult-card">
      <header class="card-header">
        <h3><i class="fa-solid fa-burst"></i> Incident de Transmutation — ${nom}</h3>
        <span class="seuil-badge">1d100</span>
      </header>
      <div class="card-result crit-failure">
        <span class="roll-total">${roll.total}</span>
        <span class="roll-outcome">${entree.titre}</span>
      </div>
      <p class="card-detail">${entree.desc}</p>
    </div>
  `;
  await roll.toMessage({ speaker: ChatMessage.getSpeaker({ actor }), content });
  return { roll, entree };
}
