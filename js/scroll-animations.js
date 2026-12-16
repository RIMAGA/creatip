/* ========================================
   CREATIP - Scroll Animations Module
   ======================================== */

/**
 * Inicializa las animaciones on-scroll usando IntersectionObserver
 */
export function initScrollAnimations() {
  // Verificar prefers-reduced-motion
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReducedMotion) {
    // Si el usuario prefiere movimiento reducido, mostrar todo directamente
    document.querySelectorAll('.reveal-element, .reveal-up, .reveal-down, .reveal-left, .reveal-right, .reveal-scale, .reveal-rotate, .stagger-container > *').forEach(el => {
      el.classList.add('is-visible');
    });
    document.querySelectorAll('.stagger-container').forEach(el => {
      el.classList.add('is-visible');
    });
    return;
  }

  // 1. Animaciones individuales (reveal-up, reveal-down, etc.)
  initRevealAnimations();

  // 2. Animaciones stagger (grids de servicios, portafolio, proceso)
  initStaggerAnimations();

  // 3. Hero reveal (animación de entrada escalonada)
  initHeroReveal();
}

/**
 * Inicializa animaciones reveal individuales
 */
function initRevealAnimations() {
  const revealElements = document.querySelectorAll(
    '.reveal-element, .reveal-up, .reveal-down, .reveal-left, .reveal-right, .reveal-scale, .reveal-rotate'
  );

  if (!revealElements.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        // Dejar de observar una vez animado
        observer.unobserve(entry.target);
      }
    });
  }, {
    rootMargin: '0px 0px -10% 0px',
    threshold: 0.1
  });

  revealElements.forEach(el => observer.observe(el));
}

/**
 * Inicializa animaciones stagger para contenedores con hijos
 */
function initStaggerAnimations() {
  const staggerContainers = document.querySelectorAll('.stagger-container');

  if (!staggerContainers.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, {
    rootMargin: '0px 0px -10% 0px',
    threshold: 0.1
  });

  staggerContainers.forEach(container => observer.observe(container));
}

/**
 * Inicializa la animación de entrada del Hero
 */
function initHeroReveal() {
  const heroReveal = document.querySelector('.hero-reveal');
  if (!heroReveal) return;

  // La animación se dispara via CSS cuando se añade la clase
  // Aquí solo nos aseguramos de que se añada después de un pequeño delay
  // para que el navegador haya renderizado todo
  requestAnimationFrame(() => {
    heroReveal.classList.add('hero-reveal--active');
  });
}

/**
 * Utilidad para animar elementos dinámicamente (para uso futuro)
 */
export function animateElement(element, animationClass = 'reveal-up') {
  if (!element) return;

  element.classList.add('reveal-element', animationClass);

  // Forzar reflow
  element.offsetHeight;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { rootMargin: '0px 0px -10% 0px', threshold: 0.1 });

  observer.observe(element);
}

/**
 * Utilidad para animar una lista de elementos con stagger
 */
export function animateStaggerList(container, selector = '> *') {
  if (!container) return;

  const items = container.querySelectorAll(selector);
  items.forEach((item, index) => {
    item.style.transitionDelay = `${index * 100}ms`;
    item.classList.add('reveal-element', 'reveal-up');
  });

  container.classList.add('stagger-container');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { rootMargin: '0px 0px -10% 0px', threshold: 0.1 });

  observer.observe(container);
}