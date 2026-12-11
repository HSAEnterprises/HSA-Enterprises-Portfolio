(() => {
  const header = document.getElementById('header');
  const progress = document.getElementById('progress-bar');
  const menuButton = document.querySelector('.menu-toggle');
  const nav = document.getElementById('navbar');

  const updateScroll = () => {
    const y = window.scrollY || document.documentElement.scrollTop;
    if (header) header.classList.toggle('scrolled', y > 25);
    const total = document.documentElement.scrollHeight - window.innerHeight;
    if (progress) progress.style.width = `${total > 0 ? (y / total) * 100 : 0}%`;
  };
  window.addEventListener('scroll', updateScroll, { passive: true });
  updateScroll();

  if (menuButton && nav) {
    menuButton.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      menuButton.setAttribute('aria-expanded', String(open));
      menuButton.innerHTML = open ? '<i class="fa-solid fa-xmark"></i>' : '<i class="fa-solid fa-bars"></i>';
    });
    nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
      nav.classList.remove('open');
      menuButton.setAttribute('aria-expanded', 'false');
      menuButton.innerHTML = '<i class="fa-solid fa-bars"></i>';
    }));
  }


  document.addEventListener('click', event => {
    if (nav && menuButton && nav.classList.contains('open') && !nav.contains(event.target) && !menuButton.contains(event.target)) {
      nav.classList.remove('open');
      menuButton.setAttribute('aria-expanded', 'false');
      menuButton.innerHTML = '<i class="fa-solid fa-bars"></i>';
    }
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && nav && menuButton) {
      nav.classList.remove('open');
      menuButton.setAttribute('aria-expanded', 'false');
      menuButton.innerHTML = '<i class="fa-solid fa-bars"></i>';
    }
  });

  const revealItems = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealItems.forEach(item => observer.observe(item));
  } else {
    revealItems.forEach(item => item.classList.add('visible'));
  }

  document.querySelectorAll('.faq-question').forEach(button => {
    button.addEventListener('click', () => {
      const item = button.closest('.faq-item');
      const willOpen = !item.classList.contains('open');
      document.querySelectorAll('.faq-item').forEach(row => {
        row.classList.remove('open');
        row.querySelector('.faq-question').setAttribute('aria-expanded', 'false');
      });
      if (willOpen) {
        item.classList.add('open');
        button.setAttribute('aria-expanded', 'true');
      }
    });
  });

  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  const form = document.getElementById('contact-form');
  const status = document.getElementById('form-status');
  if (form) {
    form.addEventListener('submit', async event => {
      event.preventDefault();
      if (!status) return;
      if (!window.emailjs) {
        status.textContent = 'The enquiry form is temporarily unavailable. Please contact us directly on WhatsApp or email.';
        status.classList.add('error');
        return;
      }
      status.textContent = 'Sending your enquiry…';
      status.classList.remove('error');
      const submit = form.querySelector('button[type="submit"]');
      if (submit) submit.disabled = true;
      try {
        emailjs.init({ publicKey: 'sjuwfOnyjgPpyBULR' });
        await emailjs.sendForm('service_28u5z9c', 'template_yyexrrh', form);
        status.textContent = 'Thank you! Your enquiry has been sent successfully.';
        form.reset();
      } catch (error) {
        console.error('EmailJS submission failed:', error);
        status.textContent = 'We could not send your enquiry right now. Please contact us directly on WhatsApp or email.';
        status.classList.add('error');
      } finally {
        if (submit) submit.disabled = false;
      }
    });
  }
})();
