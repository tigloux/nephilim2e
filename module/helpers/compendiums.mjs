/**
 * Importateur automatique des Compendiums Nephilim 2E (Foundry V14)
 * Charge les sources JSON depuis systems/nephilim2e/packs-src/
 * et peuple soit les Compendiums du système, soit des Compendiums du monde.
 */

export const PACK_DEFINITIONS = [
  {
    id: "sortileges",
    label: "Magie — Sortilèges",
    src: "systems/nephilim2e/packs-src/sortileges.json"
  },
  {
    id: "invocations",
    label: "Kabbale — Invocations",
    src: "systems/nephilim2e/packs-src/invocations.json"
  },
  {
    id: "formules",
    label: "Alchimie — Formules & Spagyrie",
    src: "systems/nephilim2e/packs-src/formules.json"
  },
  {
    id: "armes",
    label: "Armes & Orichalque",
    src: "systems/nephilim2e/packs-src/armes.json"
  },
  {
    id: "armures",
    label: "Armures & Protections",
    src: "systems/nephilim2e/packs-src/armures.json"
  },
  {
    id: "equipements",
    label: "Équipement, Focus & Artefacts",
    src: "systems/nephilim2e/packs-src/equipements.json"
  },
  {
    id: "incarnations",
    label: "Époques d'Incarnation",
    src: "systems/nephilim2e/packs-src/incarnations.json"
  }
];

/**
 * Récupère ou crée le Compendium cible selon le mode choisi.
 * @param {object} def
 * @param {"system"|"world"} mode
 * @returns {Promise<CompendiumCollection|null>}
 */
async function _getOrCreatePack(def, mode) {
  if (mode === "system") {
    const pack = game.packs.get(`nephilim2e.${def.id}`);
    if (!pack) {
      ui.notifications.warn(
        `Compendium système 'nephilim2e.${def.id}' introuvable. Vérifiez system.json et redémarrez le monde.`
      );
      return null;
    }
    return pack;
  }

  const worldPackId = `world.nephilim2e-${def.id}`;
  let pack = game.packs.get(worldPackId);
  if (!pack) {
    const CompendiumCollection = foundry.documents.collections.CompendiumCollection;
    pack = await CompendiumCollection.createCompendium({
      label: `Nephilim 2E — ${def.label}`,
      name: `nephilim2e-${def.id}`,
      type: "Item",
      ownership: {
        PLAYER: "OBSERVER",
        ASSISTANT: "OWNER"
      }
    });
  }
  return pack;
}

/**
 * Importe les fichiers JSON de packs-src dans les Compendiums Foundry V14.
 * @param {object} [options]
 * @param {"system"|"world"} [options.mode="system"] Cible : compendiums du système ou du monde.
 * @param {boolean} [options.ecraser=false] Si true, vide le compendium avant réimportation.
 * @param {string[]|null} [options.packs=null] Liste d'IDs à importer (tous si null).
 * @returns {Promise<object[]>} Rapport détaillé par pack.
 */
export async function importerCompendiums({ mode = "system", ecraser = false, packs = null } = {}) {
  if (!game.user.isGM) {
    ui.notifications.warn("Seul le Meneur de Jeu peut importer les Compendiums Nephilim 2E.");
    return [];
  }

  const selected = Array.isArray(packs) && packs.length
    ? PACK_DEFINITIONS.filter((d) => packs.includes(d.id))
    : PACK_DEFINITIONS;

  if (!selected.length) {
    ui.notifications.warn("Aucun compendium sélectionné pour l'importation.");
    return [];
  }

  ui.notifications.info(`Nephilim 2E | Importation de ${selected.length} compendium(s) en cours...`);
  const rapport = [];

  for (const def of selected) {
    const entry = { id: def.id, label: def.label, created: 0, skipped: 0, deleted: 0, error: null };
    try {
      const response = await fetch(def.src);
      if (!response.ok) {
        throw new Error(`Impossible de charger ${def.src} (HTTP ${response.status})`);
      }
      const itemsData = await response.json();
      if (!Array.isArray(itemsData)) {
        throw new Error(`Format JSON invalide dans ${def.src} (tableau attendu).`);
      }

      const pack = await _getOrCreatePack(def, mode);
      if (!pack) {
        entry.error = "Compendium introuvable";
        rapport.push(entry);
        continue;
      }

      const wasLocked = pack.locked;
      if (wasLocked) await pack.configure({ locked: false });

      try {
        const index = await pack.getIndex();

        if (ecraser && index.size > 0) {
          const ids = Array.from(index.keys());
          await Item.deleteDocuments(ids, { pack: pack.collection });
          entry.deleted = ids.length;
        }

        const existingNames = ecraser
          ? new Set()
          : new Set(Array.from(index.values()).map((doc) => doc.name));

        const toCreate = [];
        for (const item of itemsData) {
          if (existingNames.has(item.name)) {
            entry.skipped += 1;
          } else {
            toCreate.push(item);
          }
        }

        if (toCreate.length > 0) {
          await Item.createDocuments(toCreate, { pack: pack.collection });
          entry.created = toCreate.length;
        }
      } finally {
        if (wasLocked || mode === "system") {
          await pack.configure({ locked: true });
        }
      }
    } catch (err) {
      console.error(`Nephilim 2E | Erreur import compendium '${def.id}' :`, err);
      entry.error = err.message ?? String(err);
    }
    rapport.push(entry);
  }

  const totalCreated = rapport.reduce((s, r) => s + r.created, 0);
  const totalSkipped = rapport.reduce((s, r) => s + r.skipped, 0);
  const totalErrors = rapport.filter((r) => r.error).length;

  if (totalErrors > 0) {
    ui.notifications.warn(
      `Nephilim 2E | Import terminé avec ${totalErrors} erreur(s) : ${totalCreated} créés, ${totalSkipped} ignorés.`
    );
  } else {
    ui.notifications.info(
      `Nephilim 2E | Import terminé : ${totalCreated} objets créés, ${totalSkipped} déjà présents.`
    );
  }

  const rows = rapport
    .map((r) => {
      if (r.error) {
        return `<li><strong>${r.label}</strong> : <span style="color:#c84b31;">Erreur — ${r.error}</span></li>`;
      }
      const delTxt = r.deleted ? `, ${r.deleted} remplacés` : "";
      return `<li><strong>${r.label}</strong> : ${r.created} créés, ${r.skipped} ignorés${delTxt}</li>`;
    })
    .join("");

  await ChatMessage.create({
    whisper: ChatMessage.getWhisperRecipients("GM").map((u) => u.id),
    speaker: { alias: "Nephilim 2E — Compendiums" },
    content: `
      <div class="nephilim2e-chat-card">
        <h3>Importation des Compendiums (${mode === "system" ? "Système" : "Monde"})</h3>
        <ul>${rows}</ul>
        <p><strong>Total :</strong> ${totalCreated} créés, ${totalSkipped} déjà présents.</p>
      </div>
    `
  });

  return rapport;
}

/**
 * Ouvre la boîte de dialogue V14 permettant au MJ de choisir et lancer l'importation des Compendiums.
 */
export async function ouvrirImportateurCompendiums() {
  if (!game.user.isGM) {
    return ui.notifications.warn("Seul le Meneur de Jeu peut ouvrir l'importateur de Compendiums.");
  }

  const checkboxes = PACK_DEFINITIONS.map(
    (def) => `
      <label style="display:flex; align-items:center; gap:0.5rem; margin:0.2rem 0;">
        <input type="checkbox" name="packs" value="${def.id}" checked />
        <span><strong>${def.label}</strong> <small style="opacity:0.75;">(packs-src/${def.id}.json)</small></span>
      </label>
    `
  ).join("");

  const content = `
    <div style="display:flex; flex-direction:column; gap:0.75rem;">
      <p style="margin:0;">
        Importe les 499 entrées de <code>packs-src/*.json</code> dans les Compendiums Foundry V14.
      </p>
      <div class="form-group">
        <label style="font-weight:600;">Destination</label>
        <select name="mode" style="width:100%;">
          <option value="system" selected>Compendiums du système (nephilim2e.* — recommandé)</option>
          <option value="world">Compendiums du monde (world.nephilim2e-*)</option>
        </select>
      </div>
      <div class="form-group">
        <label style="display:flex; align-items:center; gap:0.5rem;">
          <input type="checkbox" name="ecraser" />
          <span><strong>Écraser et réimporter</strong> (vide les compendiums sélectionnés avant import)</span>
        </label>
      </div>
      <fieldset style="border:1px solid var(--color-border-light-tertiary, #666); padding:0.5rem 0.75rem; border-radius:4px;">
        <legend>Compendiums à importer</legend>
        ${checkboxes}
      </fieldset>
    </div>
  `;

  return foundry.applications.api.DialogV2.prompt({
    window: {
      title: "Nephilim 2E — Importateur de Compendiums",
      icon: "fa-solid fa-book-atlas"
    },
    position: { width: 480 },
    content,
    ok: {
      label: "Lancer l'importation",
      icon: "fa-solid fa-file-import",
      callback: (event, button) => {
        const form = button.form;
        const mode = form.elements.mode?.value || "system";
        const ecraser = Boolean(form.elements.ecraser?.checked);
        const checked = Array.from(form.querySelectorAll("input[name='packs']:checked")).map(
          (el) => el.value
        );
        return importerCompendiums({ mode, ecraser, packs: checked });
      }
    }
  });
}
