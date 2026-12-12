import { evaluerD100 } from "./rolls.mjs";

/**
 * Calcule le malus total des armures/protections équipées (Confrontation & Discrétion).
 */
export function getMalusArmures(actor) {
  return actor.items
    .filter((i) => i.type === "armure" && i.system.equipe)
    .reduce((sum, a) => sum + (Number(a.system.malus) || 0), 0);
}

/**
 * Retourne les protections cumulées des armures équipées d'un acteur.
 */
export function getProtectionsActeur(actor) {
  if (!actor) return { physique: 0, feu: 0, magique: 0 };
  if (actor.type === "creature") {
    return {
      physique: Number(actor.system.protectionPhysique) || 0,
      feu: Number(actor.system.protectionPhysique) || 0,
      magique: Number(actor.system.protectionMagique) || 0
    };
  }
  return actor.items
    .filter((i) => i.type === "armure" && i.system.equipe)
    .reduce(
      (acc, a) => {
        acc.physique += Number(a.system.protectionPhysique) || 0;
        acc.feu += Number(a.system.protectionFeu) || 0;
        acc.magique += Number(a.system.protectionMagique) || 0;
        return acc;
      },
      { physique: 0, feu: 0, magique: 0 }
    );
}

/**
 * Récupère la Constitution effective d'une cible (Nephilim, Humain ou Créature).
 */
export function getConstitutionCible(actor) {
  if (!actor) return 10;
  if (actor.type === "nephilim") return Number(actor.system.simulacre?.caracteristiques?.con?.total) || 10;
  if (actor.type === "humain") return Number(actor.system.caracteristiques?.con) || 10;
  if (actor.type === "creature") return Number(actor.system.ka?.valeur) || 10;
  return 10;
}

/**
 * Récupère la Force effective d'un attaquant (pour les armes naturelles).
 */
function _getForceAttaquant(actor) {
  if (!actor) return 10;
  if (actor.type === "nephilim") return Number(actor.system.simulacre?.caracteristiques?.for?.total) || 10;
  if (actor.type === "humain") return Number(actor.system.caracteristiques?.for) || 10;
  if (actor.type === "creature") return Number(actor.system.ka?.valeur) || 10;
  return 10;
}

/**
 * Récupère le premier token ciblé par l'utilisateur (s'il y en a un).
 */
function _getPremiereCible() {
  const targets = Array.from(game.user.targets ?? []);
  return targets[0]?.actor ?? null;
}

/**
 * Lance une attaque avec une arme (Nephilim 2E — Passe d'armes).
 */
export async function lancerAttaqueArme(actor, item) {
  const sys = item.system;
  const typeArme = sys.typeArme || "corpsACorps";
  const compKey = sys.competence || "melee";
  const estArmeFeu = typeArme === "feu";
  const estContact = typeArme === "corpsACorps";
  const estArtsMartiaux = compKey === "artsMartiaux";

  const potBase = sys.armeNaturelle ? _getForceAttaquant(actor) : (Number(sys.potGravite) || 0);
  const domBase = Number(sys.dommagesBase) || 0;
  const malusArmure = getMalusArmures(actor);
  const malusSante = Number(actor.system.sante?.malusPhysique ?? actor.system.sante?.malusGlobal) || 0;

  // Calcul des seuils de compétence selon le type d'acteur
  let sourceHtml = "";
  let compLabel = game.i18n.has(`NEPHILIM2E.Competences.${compKey}`)
    ? game.i18n.localize(`NEPHILIM2E.Competences.${compKey}`)
    : compKey;

  let seuilNep = 0;
  let seuilSim = 0;
  let seuilHumain = 40;

  if (actor.type === "nephilim") {
    const base = Number(actor.system.bases?.confrontation) || 0;
    const sk = actor.system.competences?.confrontation?.[compKey];
    seuilNep = base + (Number(sk?.nephilim) || 0);
    seuilSim = base + (Number(sk?.simulacre) || 0);
    const defNep = seuilNep >= seuilSim ? "selected" : "";
    const defSim = seuilSim > seuilNep ? "selected" : "";
    sourceHtml = `
      <div class="neph-dialog-row">
        <label>Compétence (${compLabel})</label>
        <select name="source">
          <option value="nep" ${defNep}>Nephilim (${seuilNep}%)</option>
          <option value="sim" ${defSim}>Simulacre (${seuilSim}%)</option>
        </select>
      </div>
    `;
  } else if (actor.type === "humain") {
    const found = (actor.system.competences ?? []).find(
      (c) => c.nom.toLowerCase() === compLabel.toLowerCase() || c.nom.toLowerCase() === compKey.toLowerCase()
    );
    seuilHumain = found ? Number(found.valeur) : 40;
    sourceHtml = `
      <div class="neph-dialog-row">
        <label>Compétence (${compLabel})</label>
        <input type="number" name="seuilHumain" value="${seuilHumain}" min="0" />
      </div>
    `;
  } else {
    seuilHumain = (Number(actor.system.ka?.valeur) || 10) * 3;
    sourceHtml = `
      <div class="neph-dialog-row">
        <label>Score d'attaque (%)</label>
        <input type="number" name="seuilHumain" value="${seuilHumain}" min="0" />
      </div>
    `;
  }

  // Options tactiques spécifiques au type d'arme
  let optionsTactiquesHtml = "";
  if (estArmeFeu) {
    optionsTactiquesHtml = `
      <div class="neph-dialog-row">
        <label>Mode de tir</label>
        <select name="modeTir">
          <option value="simple" selected>Coup par coup (1 munition)</option>
          <option value="rafale">Rafale de 3 balles (+1 Dom., +3 POT, 3 mun.)</option>
          <option value="auto">Tir automatique pleine cadence (Zone 45°, POT -5)</option>
        </select>
      </div>
    `;
  } else if (estContact) {
    const amOpts = estArtsMartiaux
      ? `<option value="chute">Arts Martiaux : Faire chuter (-30 %, 0 dom., cible à terre)</option>
         <option value="puissant">Arts Martiaux : Coup puissant (Comp. ÷ 2, +1 Dom.)</option>`
      : "";
    optionsTactiquesHtml = `
      <div class="neph-dialog-row">
        <label>Manœuvre</label>
        <select name="manoeuvre">
          <option value="normale" selected>Attaque normale</option>
          <option value="speciale">Attaque spéciale / Feinte / Charge (Comp. ÷ 2, Parade adv. ÷ 2)</option>
          ${amOpts}
        </select>
      </div>
    `;
  }

  const malusResume = [];
  if (malusSante) malusResume.push(`Santé ${malusSante}%`);
  if (malusArmure) malusResume.push(`Armure ${malusArmure}%`);

  const content = `
    <form class="neph-dialog-form">
      <div class="neph-occult-summary">
        <div><strong>${item.name}</strong> — Dom. base : <strong>${domBase}</strong> | POT Gravité : <strong>${potBase}</strong>${sys.armeNaturelle ? " (FOR)" : ""}${sys.parade ? ` | Parade : <strong>${sys.parade}</strong>` : ""}</div>
        ${estArmeFeu && sys.munitionsMax > 0 ? `<div>Munitions : <strong>${sys.munitions} / ${sys.munitionsMax}</strong></div>` : ""}
        ${malusResume.length ? `<div>Malus actifs : <strong>${malusResume.join(" | ")}</strong></div>` : ""}
      </div>
      ${sourceHtml}
      ${optionsTactiquesHtml}
      <div class="neph-dialog-row">
        <label>Situation (préréglage)</label>
        <select name="modPreset">
          <option value="0" selected>Standard (0%)</option>
          <option value="30">Adversaire de dos (+30%)</option>
          <option value="20">Position avantageuse (+20%)</option>
          <option value="-20">Situation difficile / À genou (-20%)</option>
          <option value="-30">Conditions difficiles / Obscurité (-30%)</option>
          <option value="-50">Combattant à terre (-50%)</option>
        </select>
      </div>
      <div class="neph-dialog-row">
        <label>Modificateur libre (%)</label>
        <input type="number" name="modLibre" value="0" />
      </div>
    </form>
  `;

  const opts = await foundry.applications.api.DialogV2.prompt({
    window: { title: `Attaque — ${item.name}` },
    content,
    ok: {
      label: "Attaquer (d100)",
      icon: "fa-solid fa-crosshairs",
      callback: (event, button) => {
        const f = button.form;
        return {
          source: f.elements.source?.value ?? "humain",
          seuilHumain: Number(f.elements.seuilHumain?.value) || seuilHumain,
          modeTir: f.elements.modeTir?.value ?? "simple",
          manoeuvre: f.elements.manoeuvre?.value ?? "normale",
          modPreset: Number(f.elements.modPreset?.value) || 0,
          modLibre: Number(f.elements.modLibre?.value) || 0
        };
      }
    },
    rejectClose: false
  });

  if (!opts) return null;

  // Calcul du seuil final, des dommages effectifs et des munitions
  let seuilBase = opts.seuilHumain;
  let originLabel = "";
  if (actor.type === "nephilim") {
    seuilBase = opts.source === "sim" ? seuilSim : seuilNep;
    originLabel = opts.source === "sim" ? "Simulacre" : "Nephilim";
  }

  let modManoeuvre = 0;
  let diviseParDeux = false;
  let domEffectif = domBase;
  let potEffectif = potBase;
  let munitionsConso = estArmeFeu && sys.munitionsMax > 0 ? 1 : 0;
  const notesTactiques = [];

  if (estArmeFeu) {
    if (opts.modeTir === "rafale") {
      domEffectif += 1;
      potEffectif += 3;
      munitionsConso = sys.munitionsMax > 0 ? 3 : 0;
      notesTactiques.push("Rafale 3 balles (+1 Dom., +3 POT)");
    } else if (opts.modeTir === "auto") {
      potEffectif = Math.max(0, potEffectif - 5);
      munitionsConso = sys.munitionsMax > 0 ? Math.min(sys.munitions, 5) : 0;
      notesTactiques.push("Tir automatique (Zone 45°, POT -5)");
    }
  } else if (estContact) {
    if (opts.manoeuvre === "speciale") {
      diviseParDeux = true;
      notesTactiques.push("Attaque spéciale (Comp. ÷ 2, Parade adverse ÷ 2)");
    } else if (opts.manoeuvre === "chute") {
      modManoeuvre = -30;
      domEffectif = 0;
      notesTactiques.push("Arts Martiaux — Faire chuter (-30 %, cible projetée à terre)");
    } else if (opts.manoeuvre === "puissant") {
      diviseParDeux = true;
      domEffectif += 1;
      notesTactiques.push("Arts Martiaux — Coup puissant (Comp. ÷ 2, +1 Dom.)");
    }
  }

  const seuilAvantDiv = Math.max(1, seuilBase + malusSante + malusArmure + modManoeuvre + opts.modPreset + opts.modLibre);
  const seuilFinal = diviseParDeux ? Math.max(1, Math.floor(seuilAvantDiv / 2)) : seuilAvantDiv;

  const roll = await new Roll("1d100").evaluate();
  // En attaque spéciale, les chances de critique restent celles d'origine (règle p. 140)
  let res = evaluerD100(roll.total, seuilFinal);
  if (diviseParDeux && res.reussite && roll.total <= Math.max(1, Math.floor(seuilAvantDiv / 10))) {
    res = { ...res, critique: true, label: "Réussite Critique", cssClass: "crit-success" };
  }
  const margeTexte = res.marge >= 0 ? `+${res.marge}` : `${res.marge}`;

  const details = [`${compLabel}${originLabel ? ` (${originLabel})` : ""} ${seuilBase}%`];
  if (malusSante) details.push(`Santé ${malusSante}%`);
  if (malusArmure) details.push(`Armure ${malusArmure}%`);
  if (opts.modPreset + opts.modLibre) {
    const m = opts.modPreset + opts.modLibre;
    details.push(`Mod ${m > 0 ? "+" : ""}${m}%`);
  }
  if (notesTactiques.length) details.push(notesTactiques.join(" | "));

  const actionsHtml = [];
  let alertHtml = "";

  if (munitionsConso > 0) {
    actionsHtml.push(`
      <button type="button" class="neph-chat-btn" data-action="consommerMunitions"
              data-actor-uuid="${actor.uuid}" data-item-id="${item.id}" data-count="${munitionsConso}">
        <i class="fa-solid fa-bullseye"></i> Décompter ${munitionsConso} munition(s)
      </button>
    `);
  }

  if (res.reussite) {
    if (res.critique) {
      alertHtml = `<p class="neph-alert info"><i class="fa-solid fa-star"></i> <strong>Réussite Critique :</strong> le coup ne peut pas être paré (sauf critique défensif).</p>`;
    }
    if (opts.manoeuvre === "chute") {
      alertHtml += `<p class="neph-alert success"><i class="fa-solid fa-person-falling"></i> L'adversaire est projeté à terre (-50 % Attaque/Esquive, -20 % Défense à la Passe suivante).</p>`;
    } else {
      actionsHtml.push(`
        <button type="button" class="neph-chat-btn primary" data-action="resoudreDommages"
                data-actor-uuid="${actor.uuid}" data-arme-nom="${foundry.utils.escapeHTML(item.name)}"
                data-type-arme="${typeArme}" data-dom-base="${domEffectif}" data-pot-gravite="${potEffectif}">
          <i class="fa-solid fa-burst"></i> Résoudre les Dommages (Base ${domEffectif} | POT ${potEffectif})
        </button>
      `);
    }
  } else if (res.critique && estArmeFeu && opts.modeTir === "auto") {
    alertHtml = `<p class="neph-alert danger"><i class="fa-solid fa-triangle-exclamation"></i> <strong>Arme enrayée !</strong> Nécessite un tour complet et un jet de compétence pour la désenrayer.</p>`;
  }

  const contentCard = `
    <div class="nephilim2e chat-card combat-card">
      <header class="card-header">
        <h3><i class="fa-solid fa-swords"></i> ${item.name}</h3>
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
      ${alertHtml}
      ${actionsHtml.length ? `<div class="card-actions stack">${actionsHtml.join("")}</div>` : ""}
    </div>
  `;

  await roll.toMessage({ speaker: ChatMessage.getSpeaker({ actor }), content: contentCard });
  return { roll, res };
}

/**
 * Résout les dommages d'une attaque sur la Table Universelle (POT de Gravité vs CON de la cible).
 * Applique les règles 2E : Critique +2, Réussite +1, Échec +0, Échec critique -1,
 * Projection à terre >= 4 niveaux bruts, puis déduction Parade et Protection.
 */
export async function resoudreDommages(attacker, { armeNom = "Attaque", typeArme = "corpsACorps", domBase = 1, potGravite = 10 } = {}) {
  const cible = _getPremiereCible();
  const conDefaut = cible ? getConstitutionCible(cible) : 10;
  const prots = getProtectionsActeur(cible);
  const protDefaut = typeArme === "feu"
    ? prots.feu
    : (typeArme === "magique" ? prots.magique : prots.physique);

  const seuilInit = CONFIG.NEPHILIM2E.calculerSeuilTU(potGravite, conDefaut);

  const formHtml = `
    <form class="neph-dialog-form">
      <div class="neph-occult-summary">
        <div><strong>${armeNom}</strong> — Dommages de base : <strong>${domBase}</strong> | POT Gravité : <strong>${potGravite}</strong></div>
        <div>Cible détectée : <strong>${cible ? cible.name : "Aucune (saisie libre)"}</strong></div>
      </div>
      <div class="neph-dialog-row">
        <label>POT de Gravité (Actif)</label>
        <input type="number" name="pot" value="${potGravite}" min="0" />
      </div>
      <div class="neph-dialog-row">
        <label>CON / Ka Cible (Passif)</label>
        <input type="number" name="con" value="${conDefaut}" min="0" />
      </div>
      <div class="neph-dialog-row">
        <label>Protection armure</label>
        <input type="number" name="protection" value="${protDefaut}" min="0" />
      </div>
      <div class="neph-dialog-row">
        <label>Parade réussie (niveaux)</label>
        <input type="number" name="parade" value="0" min="0" />
      </div>
      <div class="neph-tu-preview">
        Seuil de Gravité (T.U.) : <strong data-grav-seuil>${seuilInit}%</strong>
      </div>
    </form>
  `;

  const data = await foundry.applications.api.DialogV2.prompt({
    window: { title: `Dommages — ${armeNom}` },
    content: formHtml,
    render: (event, dialog) => {
      const el = dialog.element;
      const potIn = el.querySelector("input[name='pot']");
      const conIn = el.querySelector("input[name='con']");
      const prev = el.querySelector("[data-grav-seuil]");
      const refresh = () => {
        prev.textContent = `${CONFIG.NEPHILIM2E.calculerSeuilTU(potIn.value, conIn.value)}%`;
      };
      potIn?.addEventListener("input", refresh);
      conIn?.addEventListener("input", refresh);
    },
    ok: {
      label: "Calculer la blessure",
      icon: "fa-solid fa-burst",
      callback: (event, button) => {
        const f = button.form;
        return {
          pot: Number(f.elements.pot.value) || 0,
          con: Number(f.elements.con.value) || 0,
          protection: Math.max(0, Number(f.elements.protection.value) || 0),
          parade: Math.max(0, Number(f.elements.parade.value) || 0)
        };
      }
    },
    rejectClose: false
  });

  if (!data) return null;

  const seuilTU = CONFIG.NEPHILIM2E.calculerSeuilTU(data.pot, data.con);
  const roll = await new Roll("1d100").evaluate();
  const res = evaluerD100(roll.total, seuilTU);

  // Règle officielle p. 141
  let delta = 0;
  if (res.reussite && res.critique) delta = 2;
  else if (res.reussite) delta = 1;
  else if (!res.reussite && res.critique) delta = -1;

  const domBruts = Math.max(0, Number(domBase) + delta);
  const projetteATerre = domBruts >= 4;
  const domNets = Math.max(0, domBruts - data.protection - data.parade);

  const niveauInfo = CONFIG.NEPHILIM2E.niveauxSante[Math.min(6, domNets)];
  const niveauLabel = domNets > 0 && niveauInfo ? game.i18n.localize(niveauInfo.label) : "Aucun dommage";

  const alertes = [];
  if (projetteATerre) {
    alertes.push(`<p class="neph-alert warn"><i class="fa-solid fa-person-falling"></i> <strong>Impact violent (${domBruts} niv. bruts &ge; 4) :</strong> la cible est projetée à terre !</p>`);
  }

  let boutonAppliquer = "";
  if (domNets > 0) {
    const cibleUuid = cible?.uuid ?? "";
    const cibleNom = cible ? cible.name : "la cible sélectionnée";
    boutonAppliquer = `
      <div class="card-actions">
        <button type="button" class="neph-chat-btn danger" data-action="appliquerBlessure"
                data-target-uuid="${cibleUuid}" data-niveaux="${domNets}">
          <i class="fa-solid fa-heart-crack"></i> Appliquer ${domNets} niv. (${niveauLabel}) sur ${cibleNom}
        </button>
      </div>
    `;
  }

  const contentCard = `
    <div class="nephilim2e chat-card combat-card">
      <header class="card-header">
        <h3><i class="fa-solid fa-burst"></i> Dommages — ${armeNom}</h3>
        <span class="seuil-badge">T.U. : ${seuilTU}%</span>
      </header>
      <p class="card-detail">POT ${data.pot} vs CON ${data.con} | Base ${domBase} ${delta >= 0 ? `+${delta}` : delta} = ${domBruts} brut(s) − Prot. ${data.protection} − Parade ${data.parade}</p>
      <div class="card-result ${domNets > 0 ? "crit-failure" : "success"}">
        <span class="roll-total">${domNets} niv.</span>
        <div class="roll-outcome-wrap">
          <span class="roll-outcome">${niveauLabel}</span>
          <span class="roll-margin">Jet T.U. : ${roll.total} (${res.label})</span>
        </div>
      </div>
      ${alertes.join("")}
      ${boutonAppliquer}
    </div>
  `;

  await roll.toMessage({
    speaker: attacker ? ChatMessage.getSpeaker({ actor: attacker }) : ChatMessage.getSpeaker(),
    content: contentCard
  });
  return { roll, res, domBruts, domNets };
}

/**
 * Applique des niveaux de blessure à un acteur selon les règles d'accumulation Nephilim 2E (p. 145).
 */
export async function appliquerBlessure(targetActor, niveaux) {
  const dmg = Math.max(0, Math.floor(Number(niveaux) || 0));
  if (!targetActor || dmg <= 0) return null;

  // Créatures de Kabbale : les dommages réduisent le Ka / Contrat
  if (targetActor.type === "creature") {
    const kaActuel = Number(targetActor.system.ka?.valeur) || 0;
    const kaNouveau = Math.max(0, kaActuel - dmg);
    await targetActor.update({ "system.ka.valeur": kaNouveau });
    const msg = kaNouveau === 0
      ? `${targetActor.name} atteint 0 Ka et se dissipe !`
      : `${targetActor.name} perd ${dmg} Ka (${kaActuel} → ${kaNouveau}).`;
    ui.notifications.info(msg);
    return `Ka : ${kaNouveau}`;
  }

  const actuel = Number(targetActor.system.sante?.niveau) || 0;
  const condition = targetActor.system.sante?.condition ?? "normale";
  let nouveau = actuel;
  let noteChoc = false;

  if (actuel === 0) {
    if (condition === "mauvaise" && dmg === 1) {
      nouveau = 2; // Pas de niveau Choqué en mauvaise santé
    } else {
      nouveau = Math.min(6, dmg);
    }
  } else if (dmg > actuel) {
    nouveau = Math.min(6, dmg);
  } else if (dmg >= 2) {
    nouveau = Math.min(6, actuel + 1);
  } else {
    noteChoc = true; // + Choqué (-10 % à la Passe suivante) sans aggraver le palier
  }

  if (nouveau !== actuel) {
    await targetActor.update({
      "system.sante.niveau": nouveau,
      "system.sante.soigne": false
    });
  }

  const labelNouveau = game.i18n.localize(CONFIG.NEPHILIM2E.niveauxSante[nouveau].label);
  if (nouveau === 6) {
    ui.notifications.warn(`${targetActor.name} est Mortellement Blessé (Chakra / Inconscient) !`);
  } else if (noteChoc) {
    ui.notifications.info(`${targetActor.name} reste ${labelNouveau} et est Choqué (-10 % à la Passe suivante).`);
  } else {
    ui.notifications.info(`${targetActor.name} passe à l'état : ${labelNouveau}.`);
  }
  return noteChoc ? `${labelNouveau} (+Choqué)` : labelNouveau;
}

/**
 * Jet de Résistance à la douleur (CON × 2 ou Ka-Terre × 3) pour ignorer les malus de blessure durant la Passe.
 */
export async function lancerResistanceDouleur(actor) {
  const con = getConstitutionCible(actor);
  const seuilCon = con * 2;
  const kaTerre = actor.type === "nephilim" ? (Number(actor.system.pentacle?.elements?.terre?.valeur) || 0) : 0;
  const seuilTerre = kaTerre * 3;

  const buttons = [
    { action: "con", label: `Résistance — CON × 2 (${seuilCon}%)`, icon: "fa-solid fa-heart-pulse", default: seuilCon >= seuilTerre }
  ];
  if (actor.type === "nephilim") {
    buttons.push({
      action: "terre",
      label: `Ka-Terre × 3 (${seuilTerre}%)`,
      icon: "fa-solid fa-mountain",
      default: seuilTerre > seuilCon
    });
  }

  const choix = await foundry.applications.api.DialogV2.wait({
    window: { title: "Résister à la douleur" },
    content: "<p>Ignorer les malus de blessure pendant la Passe d'armes (attention : inconscience sur échec critique) :</p>",
    buttons,
    rejectClose: false
  });
  if (!choix) return null;

  const isTerre = choix === "terre";
  const seuil = Math.max(1, isTerre ? seuilTerre : seuilCon);
  const label = isTerre ? "Résistance à la douleur (Ka-Terre ×3)" : "Résistance à la douleur (CON ×2)";

  const roll = await new Roll("1d100").evaluate();
  const res = evaluerD100(roll.total, seuil);
  const margeTexte = res.marge >= 0 ? `+${res.marge}` : `${res.marge}`;

  let note = "";
  if (res.reussite) {
    note = `<p class="neph-alert success">Malus de blessure ignoré pour cette Passe d'armes.</p>`;
  } else if (res.critique) {
    note = `<p class="neph-alert danger"><i class="fa-solid fa-skull"></i> <strong>Échec critique :</strong> le personnage tombe inconscient sous la douleur !</p>`;
  }

  const content = `
    <div class="nephilim2e chat-card combat-card">
      <header class="card-header">
        <h3><i class="fa-solid fa-heart-pulse"></i> ${label}</h3>
        <span class="seuil-badge">Seuil : ${seuil}%</span>
      </header>
      <div class="card-result ${res.cssClass}">
        <span class="roll-total">${roll.total}</span>
        <div class="roll-outcome-wrap">
          <span class="roll-outcome">${res.label}</span>
          <span class="roll-margin">Marge : ${margeTexte}</span>
        </div>
      </div>
      ${note}
    </div>
  `;

  await roll.toMessage({ speaker: ChatMessage.getSpeaker({ actor }), content });
  return { roll, res };
}
