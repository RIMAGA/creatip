/* ========================================
   CREATIP - Portfolio Filter Module
   ======================================== */

/**
 * Inicializa el filtro del portafolio
 */
export function initPortfolioFilter() {
  const filterButtons = document.querySelectorAll('.filter-btn');
  const portfolioCards = document.querySelectorAll('.portfolio-card');

  if (!filterButtons.length || !portfolioCards.length) return;

  filterButtons.forEach(button => {
    button.addEventListener('click', () => handleFilterClick(button, filterButtons, portfolioCards));
    button.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        handleFilterClick(button, filterButtons, portfolioCards);
      }
    });
  });
}

/**
 * Maneja el click en un botón de filtro
 */
function handleFilterClick(clickedButton, allButtons, cards) {
  const filter = clickedButton.dataset.filter;

  // Actualizar estado activo de botones
  allButtons.forEach(btn => {
    const isActive = btn === clickedButton;
    btn.classList.toggle('active', isActive);
    btn.setAttribute('aria-pressed', isActive);
  });

  // Filtrar tarjetas con animación
  filterCards(filter, cards);
}

/**
 * Filtra las tarjetas del portafolio con animación
 */
function filterCards(filter, cards) {
  cards.forEach((card, index) => {
    const category = card.dataset.category;
    const shouldShow = filter === 'all' || category === filter;

    if (shouldShow) {
      // Mostrar con animación escalonada
      card.style.display = 'block';
      // Forzar reflow para que la animación funcione
      card.offsetHeight;
      card.classList.remove('hidden');
      card.classList.add('visible');
      card.style.animationDelay = `${index * 50}ms`;
    } else {
      // Ocultar con animación
      card.classList.remove('visible');
      card.classList.add('hidden');

      // Esperar a que termine la animación para ocultar del todo
      setTimeout(() => {
        if (card.classList.contains('hidden')) {
          card.style.display = 'none';
        }
      }, 300);
    }
  });

  // Anunciar cambio para lectores de pantalla
  announceFilterChange(filter, cards);
}

/**
 * Anuncia el cambio de filtro para accesibilidad
 */
function announceFilterChange(filter, cards) {
  const visibleCount = Array.from(cards).filter(card =>
    filter === 'all' || card.dataset.category === filter
  ).length;

  const categoryLabels = {
    all: 'todos los proyectos',
    web: 'proyectos de diseño web',
    photo: 'proyectos de fotografía de producto'
  };

  const message = `Mostrando ${visibleCount} ${categoryLabels[filter] || 'proyectos'}`;

  // Crear o actualizar live region
  let liveRegion = document.getElementById('portfolio-live-region');
  if (!liveRegion) {
    liveRegion = document.createElement('div');
    liveRegion.id = 'portfolio-live-region';
    liveRegion.className = 'sr-only';
    liveRegion.setAttribute('aria-live', 'polite');
    liveRegion.setAttribute('aria-atomic', 'true');
    document.body.appendChild(liveRegion);
  }

  liveRegion.textContent = message;
}