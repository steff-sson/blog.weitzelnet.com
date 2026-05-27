const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.15 });

document.querySelectorAll('.animate-in').forEach(el => observer.observe(el));

// Force light mode
(function() {
  if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
    var s = document.createElement('style');
    s.textContent = 'html,body,main,section,header,footer,div{background-color:#F7F5E5!important;color:#3C0555!important}';
    document.head.appendChild(s);
  }
})();

// Sticky header
const header = document.getElementById('site-header');
if (header) {
  let ticking = false;
  window.addEventListener('scroll', () => {
    if (!ticking) {
      requestAnimationFrame(() => {
        if (window.scrollY > 20) {
          header.classList.add('scrolled');
        } else {
          header.classList.remove('scrolled');
        }
        ticking = false;
      });
      ticking = true;
    }
  });
}
