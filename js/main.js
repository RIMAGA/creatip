/* ========================================
   CREATIP - Main Entry Point
   ======================================== */

import { initNavigation } from './navigation.js';
import { initPortfolioFilter } from './portfolio-filter.js';
import { initScrollAnimations } from './scroll-animations.js';
import { initFormHandler } from './form-handler.js';
import { initBackToTop } from './back-to-top.js';

// Inicialización cuando el DOM está listo
document.addEventListener('DOMContentLoaded', () => {
  // Inicializar todos los módulos
  initNavigation();
  initPortfolioFilter();
  initScrollAnimations();
  initFormHandler();
  initBackToTop();

  // Marcar hero como visible para animaciones de entrada
  requestAnimationFrame(() => {
    document.querySelector('.hero-reveal')?.classList.add('hero-reveal--active');
  });

  // Manejar hash en URL para scroll suave
  handleInitialHash();
});

/**
 * Maneja el hash inicial en la URL para hacer scroll a la sección
 */
function handleInitialHash() {
  if (window.location.hash) {
    const targetId = window.location.hash.slice(1);
    const targetElement = document.getElementById(targetId);
    if (targetElement) {
      // Pequeño delay para asegurar que todo está renderizado
      setTimeout(() => {
        targetElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
        // Actualizar nav activo
        updateActiveNav(targetId);
      }, 100);
    }
  }
}

/**
 * Actualiza el enlace activo en la navegación
 */
function updateActiveNav(sectionId) {
  const navLinks = document.querySelectorAll('.nav__link[data-section]');
  navLinks.forEach(link => {
    link.classList.toggle('active', link.dataset.section === sectionId);
  });
}

// Exponer función para uso en otros módulos
window.CreatipUtils = {
  updateActiveNav,
  handleInitialHash
};