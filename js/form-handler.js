/* ========================================
   CREATIP - Form Handler Module
   ======================================== */

import { showToast } from './toast.js';

/**
 * Inicializa el manejo del formulario de contacto
 */
export function initFormHandler() {
  const form = document.getElementById('contactForm');
  if (!form) return;

  // Validación en tiempo real
  setupRealTimeValidation(form);

  // Envío del formulario
  form.addEventListener('submit', handleFormSubmit);

  // Reset de estados al hacer focus
  form.querySelectorAll('.form-input').forEach(input => {
    input.addEventListener('focus', () => clearFieldError(input));
  });
}

/**
 * Configura validación en tiempo real
 */
function setupRealTimeValidation(form) {
  const inputs = form.querySelectorAll('.form-input[required]');

  inputs.forEach(input => {
    // Validar al perder el foco
    input.addEventListener('blur', () => validateField(input));

    // Validar al escribir (después de haber interactuado)
    let hasInteracted = false;
    input.addEventListener('input', () => {
      if (hasInteracted) {
        validateField(input);
      }
    });
    input.addEventListener('change', () => {
      hasInteracted = true;
      validateField(input);
    });
  });
}

/**
 * Valida un campo individual
 */
function validateField(input) {
  const isValid = input.checkValidity();
  const errorMessage = input.nextElementSibling;

  if (!isValid && input.value !== '') {
    showFieldError(input, errorMessage);
    return false;
  } else {
    clearFieldError(input);
    return true;
  }
}

/**
 * Muestra error en un campo
 */
function showFieldError(input, errorElement) {
  input.setAttribute('aria-invalid', 'true');
  if (errorElement && errorElement.classList.contains('form-error')) {
    errorElement.style.display = 'block';
  }
}

/**
 * Limpia error de un campo
 */
function clearFieldError(input) {
  input.removeAttribute('aria-invalid');
  const errorElement = input.nextElementSibling;
  if (errorElement && errorElement.classList.contains('form-error')) {
    errorElement.style.display = 'none';
  }
}

/**
 * Maneja el envío del formulario
 */
async function handleFormSubmit(e) {
  e.preventDefault();

  const form = e.target;
  const submitBtn = form.querySelector('button[type="submit"]');
  const formSuccess = document.getElementById('formSuccess');

  // Validar todos los campos
  const inputs = form.querySelectorAll('.form-input[required]');
  let isFormValid = true;

  inputs.forEach(input => {
    if (!validateField(input)) {
      isFormValid = false;
    }
  });

  if (!isFormValid) {
    // Focus en el primer campo inválido
    const firstInvalid = form.querySelector('.form-input[aria-invalid="true"]');
    if (firstInvalid) {
      firstInvalid.focus();
    }
    showToast('Por favor, corrige los errores en el formulario', 'error');
    return;
  }

  // Estado de carga
  setLoadingState(submitBtn, true);

  try {
    // Simular envío (reemplazar con fetch real a tu backend)
    await submitFormData(new FormData(form));

    // Éxito
    form.reset();
    formSuccess.classList.add('visible');
    submitBtn.style.display = 'none';

    showToast('¡Mensaje enviado correctamente! Te responderé pronto.', 'success');

    // Ocultar mensaje de éxito después de 5 segundos
    setTimeout(() => {
      formSuccess.classList.remove('visible');
      submitBtn.style.display = 'inline-flex';
    }, 5000);

  } catch (error) {
    console.error('Error enviando formulario:', error);
    showToast('Error al enviar. Inténtalo de nuevo o escríbeme por WhatsApp.', 'error');
  } finally {
    setLoadingState(submitBtn, false);
  }
}

/**
 * Envía los datos del formulario (simulado)
 * REEMPLAZAR con tu endpoint real
 */
function submitFormData(formData) {
  return new Promise((resolve, reject) => {
    // Simular latencia de red
    setTimeout(() => {
      // Simular éxito (90% de las veces)
      if (Math.random() > 0.1) {
        console.log('Formulario enviado:', Object.fromEntries(formData));
        resolve({ success: true });
      } else {
        reject(new Error('Error de red simulado'));
      }
    }, 1500);
  });
}

/**
 * Establece estado de carga en el botón
 */
function setLoadingState(button, isLoading) {
  const btnText = button.querySelector('.btn-text');
  const btnLoading = button.querySelector('.btn-loading');

  if (isLoading) {
    button.disabled = true;
    if (btnText) btnText.style.display = 'none';
    if (btnLoading) btnLoading.style.display = 'inline-flex';
  } else {
    button.disabled = false;
    if (btnText) btnText.style.display = 'inline';
    if (btnLoading) btnLoading.style.display = 'none';
  }
}

/**
 * Valida email
 */
export function isValidEmail(email) {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
}

/**
 * Valida teléfono (formato español básico)
 */
export function isValidPhone(phone) {
  const re = /^(\+34|0034|34)?[6789]\d{8}$/;
  return re.test(phone.replace(/\s/g, ''));
}