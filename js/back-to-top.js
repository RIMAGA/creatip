/* ========================================
   CREATIP - Back to Top Button Module
   ======================================== */

let backToTopBtn = null;
let isVisible = false;
let scrollThrottle = null;

/**
 * Inicializa el botón "Volver arriba"
 */
export function initBackToTop() {
  backToTopBtn = document.getElementById('backToTop');
  if (!backToTopBtn) return;

  // Evento click para scroll suave
  backToTopBtn.addEventListener('click', scrollToTop);

  // Mostrar/ocultar basado en scroll
  window.addEventListener('scroll', onScroll, { passive: true });

  // Inicializar estado
  updateVisibility(window.scrollY);
}

/**
 * Maneja el scroll (throttled)
 */
function onScroll() {
  if (scrollThrottle) return;

  scrollThrottle = requestAnimationFrame(() => {
    updateVisibility(window.scrollY);
    scrollThrottle = null;
  });
}

/**
 * Actualiza visibilidad del botón
 */
function updateVisibility(scrollY) {
  const shouldShow = scrollY > 300;

  if (shouldShow !== isVisible) {
    isVisible = shouldShow;
    backToTopBtn.classList.toggle('visible', isVisible);
    backToTopBtn.setAttribute('aria-hidden', !isVisible);
  }
}

/**
 * Hace scroll suave al inicio de la página
 */
function scrollToTop() {
  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  });

  // Focus al header para accesibilidad
  const header = document.getElementById('header');
  if (header) {
    header.focus({ preventScroll: true });
  }
}