import { $, $$, on, toggleClass } from './utils.js';
export function initNavToggle() {
  const btn = $('#nav-toggle');
  const navbar = document.getElementById('navbar');
  if (!btn || !navbar) return;
  on(btn, 'click', () => toggleClass(navbar, 'open'));
}
export function initSmoothScroll() {
  const anchors = $$('a[href^="#"]');
  anchors.forEach(a => {
    a.addEventListener('click', (e) => {
      const href = a.getAttribute('href');
      if (!href || href === '#') return;
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });
}
export function initMenuFilter() {
  const buttons = $$('.filter-btn');
  const items = $$('.menu-item');
  buttons.forEach(btn => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;
      items.forEach(item => {
        item.style.display = (filter === 'all' || item.dataset.category === filter) ? '' : 'none';
      });
      buttons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
    });
  });
}
export function initGalleryLightbox() {
  const gallery = $('.img-gallery');
  if (!gallery) return;
  const overlay = document.createElement('div');
  overlay.id = 'lightbox-overlay';
  overlay.style.cssText = 'position:fixed;inset:0;display:flex;align-items:center;justify-content:center;background:rgba(0,0,0,0.8);z-index:9999;visibility:hidden;opacity:0;transition:opacity .2s';
  overlay.innerHTML = '<img id="lightbox-img" style="max-width:90%;max-height:90%;border-radius:12px;">';
  document.body.appendChild(overlay);
  gallery.addEventListener('click', (e) => {
    const img = e.target.closest('.gallery-img');
    if (!img) return;
    $('#lightbox-img').src = img.src;
    overlay.style.visibility = 'visible';
    overlay.style.opacity = '1';
  });
  overlay.addEventListener('click', () => {
    overlay.style.opacity = '0';
    setTimeout(() => overlay.style.visibility = 'hidden', 200);
  });
}
export function initContactForm() {
  const form = $('#contact form');
  const msg = $('#form-message');
  if (!form) return;
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = $('#name').value.trim();
    const email = $('#email').value.trim();
    const message = $('#message').value.trim();
    if (!name || !email || !message) {
      msg.textContent = 'من فضلك املأ كل الحقول.';
      return;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      msg.textContent = 'البريد الإلكتروني غير صحيح.';
      return;
    }
    msg.textContent = 'تم إرسال الرسالة بنجاح! (محاكاة)';
    form.reset();
  });
}