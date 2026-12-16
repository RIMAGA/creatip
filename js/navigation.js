/* ========================================
   CREATIP - Navigation Module
   ======================================== */

let lastScrollY = 0;
let ticking = false;

/**
 * Inicializa la navegación: menú móvil, scroll header, smooth scroll
 */
export function initNavigation() {
  const header = document.getElementById('header');
  const navMenu = document.getElementById('navMenu');
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.querySelectorAll('.nav__link[data-section]');

  if (!header || !navMenu || !navToggle) return;

  // 1. Menú hamburguesa móvil
  navToggle.addEventListener('click', toggleMobileMenu);
  navToggle.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      toggleMobileMenu();
    }
  });

  // Cerrar menú al hacer click en un enlace (móvil)
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      if (window.innerWidth < 768) {
        closeMobileMenu();
      }
    });
  });

  // Cerrar menú al hacer click fuera
  document.addEventListener('click', (e) => {
    if (window.innerWidth < 768 &&
        navMenu.classList.contains('active') &&
        !navMenu.contains(e.target) &&
        !navToggle.contains(e.target)) {
      closeMobileMenu();
    }
  });

  // Cerrar menú con tecla Escape
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && navMenu.classList.contains('active')) {
      closeMobileMenu();
      navToggle.focus();
    }
  });

  // 2. Header on scroll (show/hide + background)
  window.addEventListener('scroll', onScroll, { passive: true });

  // 3. Smooth scroll para anclas internas
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', handleSmoothScroll);
  });

  // 4. Actualizar nav activo en scroll (IntersectionObserver)
  initActiveNavOnScroll();

  // 5. Manejar resize para cerrar menú si se pasa a desktop
  let resizeTimer;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      if (window.innerWidth >= 768 && navMenu.classList.contains('active')) {
        closeMobileMenu();
      }
    }, 100);
  });
}

/**
 * Alterna el menú móvil
 */
function toggleMobileMenu() {
  const navMenu = document.getElementById('navMenu');
  const navToggle = document.getElementById('navToggle');

  const isOpen = navMenu.classList.toggle('active');
  navToggle.classList.toggle('active', isOpen);
  navToggle.setAttribute('aria-expanded', isOpen);
  navToggle.setAttribute('aria-label', isOpen ? 'Cerrar menú' : 'Abrir menú');

  // Bloquear scroll del body cuando el menú está abierto
  document.body.style.overflow = isOpen ? 'hidden' : '';
}

/**
 * Cierra el menú móvil
 */
function closeMobileMenu() {
  const navMenu = document.getElementById('navMenu');
  const navToggle = document.getElementById('navToggle');

  navMenu.classList.remove('active');
  navToggle.classList.remove('active');
  navToggle.setAttribute('aria-expanded', 'false');
  navToggle.setAttribute('aria-label', 'Abrir menú');
  document.body.style.overflow = '';
}

/**
 * Maneja el scroll del header (throttled con requestAnimationFrame)
 */
function onScroll() {
  lastScrollY = window.scrollY;

  if (!ticking) {
    requestAnimationFrame(() => {
      updateHeaderOnScroll(lastScrollY);
      ticking = false;
    });
    ticking = true;
  }
}

/**
 * Actualiza estilos del header basado en scroll
 */
function updateHeaderOnScroll(scrollY) {
  const header = document.getElementById('header');
  if (!header) return;

  // Clase scrolled para sombra y fondo más opaco
  if (scrollY > 50) {
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }

  // Opcional: hide header on scroll down, show on scroll up
  // if (scrollY > lastScrollY && scrollY > 200) {
  //   header.style.transform = 'translateY(-100%)';
  // } else {
  //   header.style.transform = 'translateY(0)';
  // }
}

/**
 * Maneja el smooth scroll para anclas
 */
function handleSmoothScroll(e) {
  const href = this.getAttribute('href');

  // Ignorar enlaces vacíos o solo #
  if (!href || href === '#') return;

  const target = document.querySelector(href);
  if (!target) return;

  e.preventDefault();

  const header = document.getElementById('header');
  const headerHeight = header ? header.offsetHeight : 72;

  const targetPosition = target.getBoundingClientRect().top + window.scrollY - headerHeight;

  window.scrollTo({
    top: targetPosition,
    behavior: 'smooth'
  });

  // Actualizar URL sin recargar
  history.pushState(null, '', href);

  // Actualizar nav activo
  if (window.CreatipUtils) {
    window.CreatipUtils.updateActiveNav(href.slice(1));
  }

  // Focus para accesibilidad
  target.setAttribute('tabindex', '-1');
  target.focus({ preventScroll: true });
}

/**
 * Inicializa IntersectionObserver para actualizar nav activo en scroll
 */
function initActiveNavOnScroll() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav__link[data-section]');

  if (!sections.length || !navLinks.length) return;

  const observerOptions = {
    rootMargin: '-50% 0px -50% 0px',
    threshold: 0
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const sectionId = entry.target.id;
        updateActiveNavLink(sectionId, navLinks);
      }
    });
  }, observerOptions);

  sections.forEach(section => observer.observe(section));
}

/**
 * Actualiza el enlace activo en la navegación
 */
function updateActiveNavLink(sectionId, navLinks) {
  navLinks.forEach(link => {
    const isActive = link.dataset.section === sectionId;
    link.classList.toggle('active', isActive);
    link.setAttribute('aria-current', isActive ? 'page' : 'false');
  });
}