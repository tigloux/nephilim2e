import { EphemeridesApp } from "../apps/ephemerides-app.mjs";

const WEEKDAY_MAP = [
  { regex: /^(lun|mon)/i, key: "lundi" },
  { regex: /^(mar|tue)/i, key: "mardi" },
  { regex: /^(mer|wed)/i, key: "mercredi" },
  { regex: /^(jeu|thu)/i, key: "jeudi" },
  { regex: /^(ven|fri)/i, key: "vendredi" },
  { regex: /^(sam|sat)/i, key: "samedi" },
  { regex: /^(dim|sun)/i, key: "dimanche" }
];

const JOURS_DIMANCHE_PREMIER = ["dimanche", "lundi", "mardi", "mercredi", "jeudi", "vendredi", "samedi"];
const JOURS_LUNDI_PREMIER = ["lundi", "mardi", "mercredi", "jeudi", "vendredi", "samedi", "dimanche"];

let _lastProcessedDateKey = null;
let _isProcessing = false;

/**
 * Vérifie si Simple Calendar Reborn (ou Simple Calendar) est actif et prêt.
 */
export function isSimpleCalendarActive() {
  return Boolean(globalThis.SimpleCalendar?.api);
}

/**
 * Vérifie que ce client est l'unique MJ principal chargé de déclencher le tirage automatique.
 */
function _isPrimaryGM() {
  if (!game.user.isGM) return false;
  if (typeof globalThis.SimpleCalendar?.api?.isPrimaryGM === "function") {
    return globalThis.SimpleCalendar.api.isPrimaryGM();
  }
  return game.users.activeGM?.id === game.user.id;
}

/**
 * Déduit le jour planétaire Nephilim 2E à partir d'un objet DateData de Simple Calendar Reborn.
 */
export function deduireJourPlanetaire(dateData) {
  const rawName = (
    dateData?.display?.weekday
    || globalThis.SimpleCalendar?.api?.getCurrentWeekday?.()?.name
    || ""
  )
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim();

  if (rawName) {
    for (const entry of WEEKDAY_MAP) {
      if (entry.regex.test(rawName)) return entry.key;
    }
  }

  // Repli par index numérique du jour de la semaine (0..6)
  const idx = Number(dateData?.dayOfTheWeek);
  if (Number.isInteger(idx) && idx >= 0) {
    const firstWeekday = String(dateData?.weekdays?.[0] || "").trim();
    const startsMonday = /^(lun|mon)/i.test(firstWeekday);
    const table = startsMonday ? JOURS_LUNDI_PREMIER : JOURS_DIMANCHE_PREMIER;
    return table[idx % 7];
  }

  return game.settings.get("nephilim2e", "jourPlanetaire") || "lundi";
}

/**
 * Déduit le signe zodiacal Nephilim 2E à partir d'un mois (0..11) et d'un jour (0..30) de SCR.
 */
export function deduireMoisZodiacal(monthZeroBased, dayZeroBased) {
  const m = Number(monthZeroBased) + 1;
  const d = Number(dayZeroBased) + 1;

  if (!Number.isFinite(m) || !Number.isFinite(d)) {
    return game.settings.get("nephilim2e", "moisZodiacal") || "belier";
  }

  if ((m === 3 && d >= 21) || (m === 4 && d <= 19)) return "belier";
  if ((m === 4 && d >= 20) || (m === 5 && d <= 20)) return "taureau";
  if ((m === 5 && d >= 21) || (m === 6 && d <= 20)) return "gemeaux";
  if ((m === 6 && d >= 21) || (m === 7 && d <= 22)) return "cancer";
  if ((m === 7 && d >= 23) || (m === 8 && d <= 22)) return "lion";
  if ((m === 8 && d >= 23) || (m === 9 && d <= 22)) return "vierge";
  if ((m === 9 && d >= 23) || (m === 10 && d <= 22)) return "balance";
  if ((m === 10 && d >= 23) || (m === 11 && d <= 21)) return "scorpion";
  if ((m === 11 && d >= 22) || (m === 12 && d <= 21)) return "sagittaire";
  if ((m === 12 && d >= 22) || (m === 1 && d <= 19)) return "capricorne";
  if ((m === 1 && d >= 20) || (m === 2 && d <= 18)) return "verseau";
  return "poissons";
}

/**
 * Récupère les données complètes de date depuis le payload du hook ou l'API SCR.
 */
function _extractDateData(hookData = null) {
  if (hookData?.date && hookData.date.year !== undefined && hookData.date.month !== undefined && hookData.date.day !== undefined) {
    return hookData.date;
  }
  const api = globalThis.SimpleCalendar?.api;
  if (!api) return null;
  if (typeof api.timestamp === "function" && typeof api.timestampToDate === "function") {
    return api.timestampToDate(api.timestamp());
  }
  if (typeof api.currentDateTime === "function") {
    return api.currentDateTime();
  }
  return null;
}

function _buildDateKey(dateData) {
  return `${dateData.year}-${dateData.month}-${dateData.day}`;
}

function _formatDateLabel(dateData) {
  if (dateData?.display?.date) {
    const wd = dateData.display.weekday ? `${dateData.display.weekday} ` : "";
    return `${wd}${dateData.display.date}`.trim();
  }
  const d = String(Number(dateData.day) + 1).padStart(2, "0");
  const m = String(Number(dateData.month) + 1).padStart(2, "0");
  return `${d}/${m}/${dateData.year}`;
}

/**
 * Synchronise immédiatement le jour planétaire et le mois zodiacal avec SCR,
 * et tire optionnellement les Éphémérides du jour.
 */
export async function synchroniserDepuisSCR({ tirer = true, annoncerJoueurs = null } = {}) {
  if (!game.user.isGM) {
    return ui.notifications.warn("Seul le MJ peut synchroniser les Éphémérides avec Simple Calendar Reborn.");
  }
  if (!isSimpleCalendarActive()) {
    return ui.notifications.warn("Le module Simple Calendar Reborn n'est pas actif.");
  }

  const dateData = _extractDateData();
  if (!dateData) {
    return ui.notifications.warn("Impossible de lire la date actuelle depuis Simple Calendar Reborn.");
  }

  const dateKey = _buildDateKey(dateData);
  const dateLabel = _formatDateLabel(dateData);
  const jourPlanetaire = deduireJourPlanetaire(dateData);
  const moisZodiacal = deduireMoisZodiacal(dateData.month, dateData.day);

  _lastProcessedDateKey = dateKey;
  await game.settings.set("nephilim2e", "scrDerniereDate", dateKey);
  await game.settings.set("nephilim2e", "moisZodiacal", moisZodiacal);
  await game.settings.set("nephilim2e", "jourPlanetaire", jourPlanetaire);

  if (tirer) {
    const shouldAnnounce = annoncerJoueurs ?? Boolean(game.settings.get("nephilim2e", "scrAnnoncerAuto"));
    await EphemeridesApp.tirerConjonctionJour({
      source: "Simple Calendar Reborn",
      dateLabel,
      annoncerJoueurs: shouldAnnounce
    });
  } else {
    EphemeridesApp.rafraichirFichesOuvertes();
    EphemeridesApp.rafraichirSiOuvert();
  }

  return { dateKey, dateLabel, moisZodiacal, jourPlanetaire };
}

/**
 * Enregistre les hooks de Simple Calendar Reborn pour le tirage automatique des Éphémérides au changement de jour.
 */
export function registerSimpleCalendarSync() {
  // Initialisation silencieuse de la date courante dès que SCR est prêt
  Hooks.once("simple-calendar-ready", async () => {
    if (!_isPrimaryGM()) return;
    const dateData = _extractDateData();
    if (!dateData) return;

    const currentKey = _buildDateKey(dateData);
    const savedKey = game.settings.get("nephilim2e", "scrDerniereDate");
    _lastProcessedDateKey = savedKey || currentKey;

    if (!savedKey) {
      await game.settings.set("nephilim2e", "scrDerniereDate", currentKey);
    }
    EphemeridesApp.rafraichirSiOuvert();
  });

  // Écoute des changements de date/heure dans Simple Calendar Reborn
  Hooks.on("simple-calendar-date-time-change", async (data) => {
    if (_isProcessing) return;
    if (!_isPrimaryGM()) return;
    if (!game.settings.get("nephilim2e", "syncSimpleCalendar")) return;

    const dateData = _extractDateData(data);
    if (!dateData) return;

    const dateKey = _buildDateKey(dateData);
    const lastSavedKey = _lastProcessedDateKey || game.settings.get("nephilim2e", "scrDerniereDate");

    // Aucun changement de jour (simple avancée d'heures/minutes)
    if (lastSavedKey === dateKey) return;

    // Première initialisation sans référence préalable : on mémorise sans tirage intempestif
    if (!lastSavedKey) {
      _lastProcessedDateKey = dateKey;
      await game.settings.set("nephilim2e", "scrDerniereDate", dateKey);
      return;
    }

    _isProcessing = true;
    try {
      _lastProcessedDateKey = dateKey;
      await game.settings.set("nephilim2e", "scrDerniereDate", dateKey);

      const jourPlanetaire = deduireJourPlanetaire(dateData);
      const moisZodiacal = deduireMoisZodiacal(dateData.month, dateData.day);
      const dateLabel = _formatDateLabel(dateData);

      await game.settings.set("nephilim2e", "moisZodiacal", moisZodiacal);
      await game.settings.set("nephilim2e", "jourPlanetaire", jourPlanetaire);

      const annoncerJoueurs = Boolean(game.settings.get("nephilim2e", "scrAnnoncerAuto"));
      await EphemeridesApp.tirerConjonctionJour({
        source: "Simple Calendar Reborn",
        dateLabel,
        annoncerJoueurs
      });
    } catch (err) {
      console.error("Nephilim 2E | Erreur lors de la synchronisation Simple Calendar Reborn :", err);
    } finally {
      _isProcessing = false;
    }
  });
}
