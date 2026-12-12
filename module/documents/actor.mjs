/**
 * Classe Document Actor personnalisée pour Nephilim 2E (Foundry V14).
 */
export class NephilimActor extends Actor {
  /** @override */
  prepareDerivedData() {
    super.prepareDerivedData();
  }

  /**
   * Calcule le modificateur astrologique actuel pour un Ka-élément donné
   * en fonction des paramètres du monde (Éphémérides).
   * @param {string} element - "feu" | "air" | "eau" | "lune" | "terre"
   * @returns {number}
   */
  getModificateurAstrologique(element) {
    if (!game.settings.get("nephilim2e", "activerConjonctions")) return 0;

    const champ = game.settings.get("nephilim2e", "champDominantJour");
    const force = Math.abs(Number(game.settings.get("nephilim2e", "modificateurAstrologique")) || 0);
    if (!champ || champ === "aucun" || force === 0) return 0;

    // Orichalque (Samedi ou mois de Saturne) : malus global appliqué à tous les Ka-éléments
    if (champ === "orichalque") {
      return -force;
    }

    const elemCfg = CONFIG.NEPHILIM2E.kaElements[champ];
    if (!elemCfg) return 0;

    if (element === champ) return force;
    if (elemCfg.opposes.includes(element)) return -force;
    return 0;
  }
}
