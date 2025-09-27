// Mobile nav toggle
document.addEventListener('DOMContentLoaded', () => {
  const toggleButton = document.querySelector('[data-menu-toggle]');
  const mobileMenu = document.getElementById('mobile-menu');
  if (toggleButton && mobileMenu) {
    toggleButton.addEventListener('click', () => {
      mobileMenu.classList.toggle('hidden');
    });
  }

  // Update footer year
  const yearSpan = document.getElementById('year');
  if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
  }

  // Simple lightbox for gallery images
  const galleryImages = document.querySelectorAll('.gallery-image');
  if (galleryImages.length) {
    const backdrop = document.createElement('div');
    backdrop.className = 'lightbox-backdrop';
    backdrop.innerHTML = '<img alt="Preview" class="lightbox-image" />';
    document.body.appendChild(backdrop);

    const preview = backdrop.querySelector('img');

    const closeLightbox = () => {
      backdrop.classList.remove('open');
      document.body.classList.remove('no-scroll');
      if (preview) preview.src = '';
    };

    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop) {
        closeLightbox();
      }
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeLightbox();
    });

    galleryImages.forEach((img) => {
      img.addEventListener('click', () => {
        if (!preview) return;
        preview.src = img.getAttribute('src') || '';
        backdrop.classList.add('open');
        document.body.classList.add('no-scroll');
      });
    });
  }
});

