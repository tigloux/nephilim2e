/**
 * Amélioration des fenêtres ImagePopout (Foundry V14) :
 * Rend toutes les images ouvertes depuis les Journaux (ou fiches) zoomables et scrollables,
 * avec barre de contrôle (+ / - / 1:1 / Ajuster), molette centrée sur le curseur,
 * double-clic et déplacement au clic-glisser (pan).
 */

const MIN_SCALE = 0.2;
const MAX_SCALE = 5.0;
const STEP_SCALE = 0.25;

/**
 * Enregistre le hook renderImagePopout pour activer le zoom et le défilement.
 */
export function registerImagePopoutZoom() {
  Hooks.on("renderImagePopout", (app, element) => {
    const root = element instanceof HTMLElement ? element : element?.[0];
    if (!root || root.dataset.nephZoomReady) return;

    const img = root.querySelector("figure img, .window-content img");
    if (!img) return;
    root.dataset.nephZoomReady = "1";
    root.classList.add("neph-zoomable-popout");

    const figure = img.closest("figure") ?? img.parentElement;
    const windowContent = root.querySelector(".window-content") ?? figure.parentElement;

    // 1. Créer la barre d'outils de zoom
    const toolbar = document.createElement("div");
    toolbar.className = "neph-image-zoom-bar";
    toolbar.innerHTML = `
      <div class="neph-zoom-controls">
        <button type="button" class="neph-zoom-btn" data-zoom-action="out" title="Dézoomer (-25%)">
          <i class="fa-solid fa-magnifying-glass-minus"></i>
        </button>
        <button type="button" class="neph-zoom-btn neph-zoom-readout" data-zoom-action="fit" title="Cliquer pour ajuster à la fenêtre">
          100%
        </button>
        <button type="button" class="neph-zoom-btn" data-zoom-action="in" title="Zoomer (+25%)">
          <i class="fa-solid fa-magnifying-glass-plus"></i>
        </button>
        <button type="button" class="neph-zoom-btn" data-zoom-action="native" title="Taille réelle (1:1)">
          1:1
        </button>
        <button type="button" class="neph-zoom-btn" data-zoom-action="fit" title="Ajuster à la fenêtre">
          <i class="fa-solid fa-expand"></i> Ajuster
        </button>
      </div>
      <span class="neph-zoom-hint">Molette : zoom • Glisser / barres : défiler • Double-clic : ×2</span>
    `;

    // 2. Encapsuler l'image dans un conteneur scrollable dédié
    const viewport = document.createElement("div");
    viewport.className = "neph-image-viewport";
    img.parentNode.insertBefore(viewport, img);
    viewport.appendChild(img);
    img.draggable = false;

    windowContent.insertBefore(toolbar, windowContent.firstChild);

    const readout = toolbar.querySelector(".neph-zoom-readout");

    // État du zoom : baseW/baseH = taille ajustée initiale (100% visuel)
    let naturalW = 0;
    let naturalH = 0;
    let fitScale = 1;
    let currentScale = 1; // relatif à la taille native (1.0 = 1:1 pixels)
    let isFitMode = true;

    const computeFitScale = () => {
      if (!naturalW || !naturalH) return 1;
      const vw = Math.max(200, viewport.clientWidth - 16);
      const vh = Math.max(200, viewport.clientHeight - 16);
      return Math.min(vw / naturalW, vh / naturalH, 1);
    };

    const updateReadout = () => {
      const pct = Math.round(currentScale * 100);
      readout.textContent = isFitMode ? `Ajusté (${pct}%)` : `${pct}%`;
      const canPan =
        viewport.scrollWidth > viewport.clientWidth + 2 ||
        viewport.scrollHeight > viewport.clientHeight + 2;
      viewport.classList.toggle("can-pan", canPan);
    };

    const applyScale = (newScale, anchorClientX = null, anchorClientY = null) => {
      if (!naturalW || !naturalH) return;
      const clamped = Math.min(MAX_SCALE, Math.max(MIN_SCALE, newScale));

      // Mémoriser le point sous le curseur pour zoomer de façon centrée
      let relX = 0.5;
      let relY = 0.5;
      let offsetX = viewport.clientWidth / 2;
      let offsetY = viewport.clientHeight / 2;

      if (anchorClientX !== null && anchorClientY !== null) {
        const rect = viewport.getBoundingClientRect();
        offsetX = anchorClientX - rect.left;
        offsetY = anchorClientY - rect.top;
      }

      const prevW = img.offsetWidth || naturalW * currentScale;
      const prevH = img.offsetHeight || naturalH * currentScale;
      if (prevW > 0 && prevH > 0) {
        relX = (viewport.scrollLeft + offsetX) / prevW;
        relY = (viewport.scrollTop + offsetY) / prevH;
      }

      currentScale = clamped;
      const targetW = Math.max(1, Math.round(naturalW * currentScale));
      const targetH = Math.max(1, Math.round(naturalH * currentScale));

      img.style.width = `${targetW}px`;
      img.style.height = `${targetH}px`;
      img.style.maxWidth = "none";
      img.style.maxHeight = "none";

      // Restaurer la position de scroll autour du point d'ancrage
      viewport.scrollLeft = Math.max(0, relX * targetW - offsetX);
      viewport.scrollTop = Math.max(0, relY * targetH - offsetY);

      updateReadout();
    };

    const resetToFit = () => {
      fitScale = computeFitScale();
      isFitMode = true;
      applyScale(fitScale);
    };

    const initDimensions = () => {
      naturalW = img.naturalWidth || img.width || 600;
      naturalH = img.naturalHeight || img.height || 400;
      // Laisser un léger délai pour que le layout de la fenêtre soit stabilisé
      requestAnimationFrame(() => {
        resetToFit();
      });
    };

    if (img.complete && img.naturalWidth > 0) initDimensions();
    else img.addEventListener("load", initDimensions, { once: true });

    // 3. Boutons de la barre d'outils
    toolbar.addEventListener("click", (event) => {
      const btn = event.target.closest("[data-zoom-action]");
      if (!btn) return;
      const action = btn.dataset.zoomAction;
      if (action === "in") {
        isFitMode = false;
        applyScale(currentScale + STEP_SCALE);
      } else if (action === "out") {
        isFitMode = false;
        applyScale(currentScale - STEP_SCALE);
      } else if (action === "native") {
        isFitMode = false;
        applyScale(1);
      } else if (action === "fit") {
        resetToFit();
      }
    });

    // 4. Zoom à la molette (Shift+Molette laisse défiler horizontalement)
    viewport.addEventListener("wheel", (event) => {
      if (event.shiftKey) return;
      event.preventDefault();
      isFitMode = false;
      const factor = event.deltaY < 0 ? 1.15 : 1 / 1.15;
      applyScale(currentScale * factor, event.clientX, event.clientY);
    }, { passive: false });

    // 5. Double-clic : bascule Ajuster <-> Zoom ×2 (centré sur le clic)
    viewport.addEventListener("dblclick", (event) => {
      event.preventDefault();
      if (isFitMode || currentScale < fitScale * 1.5) {
        isFitMode = false;
        applyScale(Math.max(fitScale * 2, 1.5), event.clientX, event.clientY);
      } else {
        resetToFit();
      }
    });

    // 6. Déplacement au clic-glisser (Pan)
    let isPanning = false;
    let panStartX = 0;
    let panStartY = 0;
    let scrollStartX = 0;
    let scrollStartY = 0;

    viewport.addEventListener("pointerdown", (event) => {
      if (event.button !== 0) return;
      if (!viewport.classList.contains("can-pan")) return;
      isPanning = true;
      panStartX = event.clientX;
      panStartY = event.clientY;
      scrollStartX = viewport.scrollLeft;
      scrollStartY = viewport.scrollTop;
      viewport.classList.add("is-panning");
      viewport.setPointerCapture?.(event.pointerId);
      event.preventDefault();
    });

    viewport.addEventListener("pointermove", (event) => {
      if (!isPanning) return;
      viewport.scrollLeft = scrollStartX - (event.clientX - panStartX);
      viewport.scrollTop = scrollStartY - (event.clientY - panStartY);
    });

    const stopPan = (event) => {
      if (!isPanning) return;
      isPanning = false;
      viewport.classList.remove("is-panning");
      if (event?.pointerId !== undefined) {
        try { viewport.releasePointerCapture?.(event.pointerId); } catch {}
      }
    };
    viewport.addEventListener("pointerup", stopPan);
    viewport.addEventListener("pointercancel", stopPan);

    // 7. Réajuster automatiquement si la fenêtre est redimensionnée en mode Ajusté
    if (typeof ResizeObserver !== "undefined") {
      const ro = new ResizeObserver(() => {
        if (isFitMode && naturalW > 0) {
          fitScale = computeFitScale();
          applyScale(fitScale);
        } else {
          updateReadout();
        }
      });
      ro.observe(viewport);
    }
  });
}
