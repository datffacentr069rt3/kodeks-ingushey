// Анимация появления секций при скролле
document.addEventListener('DOMContentLoaded', () => {
  const animElems = document.querySelectorAll('.animate');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
      }
    });
  }, { threshold: 0.25 });

  animElems.forEach(elem => observer.observe(elem));

  // Плавный скролл для навигации
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // Форма отправки (заглушка, без сервера)
  const form = document.querySelector('.contact-form');
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    form.reset();
    alert('Спасибо за ваш вопрос! Мы свяжемся с вами.');
  });
});

// CSS для анимации появления (добавить в style.css, если нужно)
const animStyle = document.createElement('style');
animStyle.textContent = `
.animate { opacity: 0; transform: translateY(40px); transition: opacity .8s cubic-bezier(.4,0,.2,1), transform .8s cubic-bezier(.4,0,.2,1);}
.animate.in-view { opacity: 1; transform: none; }
`;
document.head.appendChild(animStyle);

// Блокируем скролл до клика на "Войти" и анимируем появление секций
document.body.style.overflow = 'hidden';

window.addEventListener('DOMContentLoaded', () => {
  const overlay = document.getElementById('overlay');
  const enterBtn = document.getElementById('enterBtn');
  // Разблокировать скролл и прокрутить к контенту
  enterBtn.addEventListener('click', () => {
    overlay.style.opacity = '0';
    overlay.style.visibility = 'hidden';
    document.body.style.overflow = '';
    setTimeout(() => overlay.style.display = 'none', 900);
    // плавно к about
    const about = document.getElementById('about');
    if (about) about.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });

  // Анимация появления секций при скролле
  const animElems = document.querySelectorAll('.animate');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
      }
    });
  }, { threshold: 0.2 });

  animElems.forEach(elem => observer.observe(elem));

  // Плавный скролл для навигации
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      if (overlay && overlay.style.display !== 'none') return; // пока оверлей, не скроллим
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // Форма отправки (заглушка, без сервера)
  const form = document.querySelector('.contact-form');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      form.reset();
      alert('Спасибо за ваше сообщение! Мы ответим вам скоро.');
    });
  }
});