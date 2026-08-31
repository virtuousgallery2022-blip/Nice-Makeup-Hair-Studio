(() => {
  const page = document.body.dataset.page || 'home';
  const nav = [ ['home','Home','index.html'], ['about','About','about.html'], ['services','Services','services.html'], ['academy','Academy','academy.html'], ['gallery','Portfolio','gallery.html'], ['contact','Contact','contact.html'] ];
  const navHtml = nav.map(([id,label,url]) => `<a class="${page === id ? 'is-active' : ''}" href="${url}">${label}</a>`).join('');
  const header = document.querySelector('#site-header');
  const footer = document.querySelector('#site-footer');
  if (header) header.innerHTML = `<div class="topbar"><div class="shell topbar__inner"><a href="mailto:nicemakeupandhairstudio@gmail.com">✉ nicemakeupandhairstudio@gmail.com</a><a href="tel:+917088983933">✆ +91 70889 83933</a><span><a target="_blank" rel="noopener" href="https://www.facebook.com/lovepreetdhanju0001?mibextid=LQQJ4d">Facebook</a><a target="_blank" rel="noopener" href="https://www.instagram.com/nicemakeupstudio_puranpur/">Instagram</a></span></div></div><header class="site-header" id="top"><div class="shell site-header__inner"><a class="logo" href="index.html" aria-label="Nice Makeup & Hair Studio home"><img src="assets/nice-logo.jpg" alt="Nice Makeup & Hair Studio"></a><button class="nav-toggle" aria-label="Open navigation" aria-expanded="false"><i></i><i></i></button><nav class="main-nav" aria-label="Primary navigation">${navHtml}</nav><a class="header-cta" href="booking.html">Book appointment <b>→</b></a></div></header>`;
  if (footer) footer.innerHTML = `<footer class="footer"><div class="shell footer__top"><div><a class="logo logo--footer" href="index.html"><img src="assets/nice-logo.jpg" alt="Nice Makeup & Hair Studio"></a><p>Professional makeup, bridal makeup, hairstyling, beauty services and professional training in Puranpur.</p><div class="footer__social"><a target="_blank" rel="noopener" href="https://www.instagram.com/nicemakeupstudio_puranpur/">Instagram ↗</a><a target="_blank" rel="noopener" href="https://www.facebook.com/lovepreetdhanju0001?mibextid=LQQJ4d">Facebook ↗</a></div></div><div><h3>Quick links</h3><a href="index.html">Home</a><a href="about.html">About us</a><a href="services.html">Our services</a><a href="gallery.html">Gallery</a><a href="contact.html">Contact us</a></div><div><h3>Services</h3><a href="booking.html?service=Bridal%20Makeup">Bridal makeup</a><a href="booking.html?service=Party%20Makeup">Party makeup</a><a href="booking.html?service=Hair%20Styling">Hair styling</a><a href="booking.html?service=Engagement%20Makeup">Engagement makeup</a><a href="booking.html?service=Skin%20Care">Skin care</a></div><div><h3>Visit the studio</h3><p>Kotwali Road, near Hallo Food, Puranpur, Pilibhit – 262122</p><a href="tel:+917088983933">+91 70889 83933</a><a href="mailto:nicemakeupandhairstudio@gmail.com">nicemakeupandhairstudio@gmail.com</a><a class="footer__book" href="booking.html">Book appointment →</a></div></div><div class="shell footer__base"><span>© <span class="current-year"></span> Nice Makeup &amp; Hair Studio. All rights reserved.</span><a href="#top">Back to top ↑</a></div></footer>`;
  document.querySelectorAll('.current-year').forEach(item => item.textContent = new Date().getFullYear());

  const navToggle = document.querySelector('.nav-toggle'); const mainNav = document.querySelector('.main-nav');
  if (navToggle && mainNav) navToggle.addEventListener('click', () => { const open = navToggle.getAttribute('aria-expanded') === 'true'; navToggle.setAttribute('aria-expanded', String(!open)); mainNav.classList.toggle('is-open', !open); });

  const qs = new URLSearchParams(location.search); const preselected = qs.get('service');
  if (preselected) document.querySelectorAll('select[name="service"]').forEach(select => { const match = [...select.options].find(o => o.textContent.toLowerCase() === preselected.toLowerCase()); if (match) select.value = match.value; });

  document.querySelectorAll('[data-booking-form]').forEach(form => form.addEventListener('submit', event => { event.preventDefault(); const data = new FormData(form); const lines = ['Hello Nice Makeup & Hair Studio,', `Name: ${data.get('name') || ''}`, `Phone: ${data.get('phone') || ''}`, data.get('email') ? `Email: ${data.get('email')}` : '', data.get('service') ? `Service: ${data.get('service')}` : '', data.get('date') ? `Preferred date: ${data.get('date')}` : '', data.get('time') ? `Preferred time: ${data.get('time')}` : '', data.get('message') ? `Message: ${data.get('message')}` : ''].filter(Boolean); window.open(`https://wa.me/917210117756?text=${encodeURIComponent(lines.join('\n'))}`, '_blank', 'noopener'); }));

  const certificateForm = document.querySelector('[data-certificate-form]');
  if (certificateForm) certificateForm.addEventListener('submit', event => { event.preventDefault(); const data = new FormData(certificateForm); const certificate = data.get('certificate').trim(); const student = data.get('student').trim(); const result = certificateForm.querySelector('.verify-result'); if (!certificate && !student) { result.textContent = 'Please enter a certificate ID, student name, or both.'; result.hidden = false; return; } const message = `Hello Nice Makeup & Hair Studio, I would like to verify a certificate. Certificate ID: ${certificate || 'Not provided'}; Student Name: ${student || 'Not provided'}.`; result.innerHTML = `Your verification request is ready. <a target="_blank" rel="noopener" href="https://wa.me/917210117756?text=${encodeURIComponent(message)}">Continue on WhatsApp →</a>`; result.hidden = false; });

  const lightbox = document.querySelector('.lightbox');
  document.querySelectorAll('.gallery-item').forEach(item => item.addEventListener('click', () => { lightbox.querySelector('img').src = item.dataset.image; lightbox.querySelector('img').alt = item.querySelector('img').alt; lightbox.querySelector('p').textContent = item.dataset.caption; lightbox.showModal(); }));
  document.querySelector('.dialog-close')?.addEventListener('click', () => lightbox.close());
  lightbox?.addEventListener('click', event => { const rect = lightbox.getBoundingClientRect(); if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) lightbox.close(); });
  document.querySelectorAll('.filter-bar button').forEach(button => button.addEventListener('click', () => { const filter = button.dataset.filter; document.querySelectorAll('.filter-bar button').forEach(item => item.classList.toggle('is-active', item === button)); document.querySelectorAll('.gallery-item').forEach(item => item.hidden = filter !== 'all' && item.dataset.kind !== filter); }));

  const slider = document.querySelector('[data-hero-slider]');
  if (slider) {
    const slides = [...slider.querySelectorAll('.hero-slide')];
    const dots = [...slider.querySelectorAll('.hero-slider__dots button')];
    const previous = slider.querySelector('.hero-slider__arrow--previous');
    const next = slider.querySelector('.hero-slider__arrow--next');
    const counter = slider.querySelector('.hero-slider__count b');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let activeSlide = 0;
    let timer;
    const showSlide = (index) => {
      activeSlide = (index + slides.length) % slides.length;
      slides.forEach((slide, itemIndex) => { const active = itemIndex === activeSlide; slide.classList.toggle('is-active', active); slide.setAttribute('aria-hidden', String(!active)); });
      dots.forEach((dot, itemIndex) => { const active = itemIndex === activeSlide; dot.classList.toggle('is-active', active); dot.setAttribute('aria-selected', String(active)); });
      counter.textContent = String(activeSlide + 1).padStart(2, '0');
    };
    const stopAutoPlay = () => { if (timer) window.clearInterval(timer); };
    const startAutoPlay = () => { stopAutoPlay(); if (!reducedMotion) timer = window.setInterval(() => showSlide(activeSlide + 1), 5800); };
    previous.addEventListener('click', () => { showSlide(activeSlide - 1); startAutoPlay(); });
    next.addEventListener('click', () => { showSlide(activeSlide + 1); startAutoPlay(); });
    dots.forEach((dot, index) => dot.addEventListener('click', () => { showSlide(index); startAutoPlay(); }));
    slider.addEventListener('mouseenter', stopAutoPlay);
    slider.addEventListener('mouseleave', startAutoPlay);
    slider.addEventListener('focusin', stopAutoPlay);
    slider.addEventListener('focusout', () => window.setTimeout(startAutoPlay, 0));
    document.addEventListener('visibilitychange', () => document.hidden ? stopAutoPlay() : startAutoPlay());
    startAutoPlay();
  }
})();
