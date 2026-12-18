const navToggle = document.querySelector('.menu-toggle');
const header = document.querySelector('.site-header');
navToggle.addEventListener('click', () => {
  const open = header.classList.toggle('open');
  navToggle.setAttribute('aria-expanded', open);
});
document.querySelectorAll('nav a').forEach(link => link.addEventListener('click', () => header.classList.remove('open')));

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add('visible');
    entry.target.querySelectorAll('.meter i').forEach(meter => meter.style.width = `${meter.dataset.width}%`);
    entry.target.querySelectorAll('[data-count]').forEach(counter => {
      if (counter.dataset.done) return;
      counter.dataset.done = 'true';
      const target = Number(counter.dataset.count); let value = 0;
      const tick = () => { value += 1; counter.textContent = `${value}${value === target ? counter.dataset.suffix || '' : ''}`; if (value < target) setTimeout(tick, 125); };
      tick();
    });
    observer.unobserve(entry.target);
  });
}, { threshold: .16 });
document.querySelectorAll('.reveal, .skill-group, .stat-grid').forEach(element => observer.observe(element));

const words = ['Mobile app architect', 'React Native specialist', 'Cross-platform builder'];
const typed = document.getElementById('typed'); let word = 0;
setInterval(() => { typed.style.opacity = 0; setTimeout(() => { word = (word + 1) % words.length; typed.textContent = words[word]; typed.style.opacity = 1; }, 260); }, 2800);

document.querySelector('.contact-form').addEventListener('submit', event => {
  event.preventDefault(); const data = new FormData(event.currentTarget);
  const subject = encodeURIComponent(`Portfolio enquiry from ${data.get('name')}`);
  const body = encodeURIComponent(`Name: ${data.get('name')}\nEmail: ${data.get('email')}\n\n${data.get('message')}`);
  document.querySelector('.form-note').textContent = 'Opening your email client…';
  window.location.href = `mailto:Satishkanjariya65@gmail.com?subject=${subject}&body=${body}`;
});
