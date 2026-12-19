'use strict';

/* ==========================================================================
   CONFIGURAÇÃO (edite aqui)
   ========================================================================== */
const CONFIG = {
  whatsappNumber: '5521995277031',
  defaultMessage: 'Olá Dra. Dayane! Eu gostaria de agendar uma avaliação.',
};

/* ==========================================================================
   WhatsApp: todo elemento com [data-whatsapp] recebe o link.
   Mensagem personalizada: data-whatsapp="texto".
   ========================================================================== */
function setupWhatsApp() {
  document.querySelectorAll('[data-whatsapp]').forEach((el) => {
    const message = el.dataset.whatsapp || CONFIG.defaultMessage;
    el.href = `https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
    el.target = '_blank';
    el.rel = 'noopener';
  });
}

/* ==========================================================================
   Menu mobile
   ========================================================================== */
function setupMenu() {
  const toggle = document.querySelector('.header__toggle');
  const menu = document.getElementById('menu');
  if (!toggle || !menu) return;

  const setOpen = (open) => {
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
    menu.classList.toggle('is-open', open);
  };

  toggle.addEventListener('click', () => setOpen(toggle.getAttribute('aria-expanded') !== 'true'));
  menu.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => setOpen(false)));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setOpen(false); });
}

/* ==========================================================================
   FAQ: mantém apenas uma pergunta aberta por vez
   ========================================================================== */
function setupFaq() {
  const items = document.querySelectorAll('.faq details');
  items.forEach((item) => {
    item.addEventListener('toggle', () => {
      if (!item.open) return;
      items.forEach((other) => { if (other !== item) other.open = false; });
    });
  });
}

/* ==========================================================================
   Animação de entrada ao rolar
   ========================================================================== */
function setupReveal() {
  const targets = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window)) return;

  document.documentElement.classList.add('js');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.15 });

  targets.forEach((el) => observer.observe(el));
}

/* ==========================================================================
   Ano no rodapé
   ========================================================================== */
function setupYear() {
  const el = document.querySelector('[data-year]');
  if (el) el.textContent = new Date().getFullYear();
}

document.addEventListener('DOMContentLoaded', () => {
  setupWhatsApp();
  setupMenu();
  setupFaq();
  setupReveal();
  setupYear();
});