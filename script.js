(() => {
  const slides = [...document.querySelectorAll('.hero-image')];

  // Run the slideshow only on pages that contain the vehicle carousel.
  if (slides.length > 0) {
    const current = document.getElementById('slide-current');
    const previous = document.getElementById('slide-prev');
    const next = document.getElementById('slide-next');
    let index = 0;
    let timer;

    function show(nextIndex) {
      index = (nextIndex + slides.length) % slides.length;
      slides.forEach((slide, i) => slide.classList.toggle('active', i === index));
      if (current) current.textContent = String(index + 1).padStart(2, '0');
    }

    function restart() {
      window.clearInterval(timer);
      timer = window.setInterval(() => show(index + 1), 6500);
    }

    if (previous) {
      previous.addEventListener('click', () => {
        show(index - 1);
        restart();
      });
    }

    if (next) {
      next.addEventListener('click', () => {
        show(index + 1);
        restart();
      });
    }

    if (slides.length > 1) restart();
  }

  // The same navigation works on the homepage and the information pages.
  const menu = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.main-nav');

  if (menu && nav) {
    menu.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      menu.setAttribute('aria-expanded', String(open));
    });
  }
})();
