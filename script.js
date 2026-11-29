const motion = matchMedia('(prefers-reduced-motion: reduce)');
if (!motion.matches && 'IntersectionObserver' in window) {
  document.documentElement.classList.add('js-motion');
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    }
  }, {threshold: 0.08});
  document.querySelectorAll('.reveal').forEach(item => observer.observe(item));
}
if ('IntersectionObserver' in window) {
  document.documentElement.classList.add('js-scenes');
  const sceneObserver = new IntersectionObserver(entries => {
    for (const entry of entries) {
      entry.target.classList.toggle('in-view', entry.isIntersecting);
    }
  }, { threshold: 0.05 });
  document.querySelectorAll('[data-cinematic]').forEach(scene => sceneObserver.observe(scene));
}

const hero = document.querySelector('.hero');
const knight = hero.querySelector('.knight');
const swordArm = knight.querySelector('.sword-arm');

function swingSword() {
  if (hero.classList.contains('is-attacking')) return;
  hero.classList.add('is-attacking');

  const swing = swordArm.getAnimations().find(animation => animation.animationName === 'sword-swing');
  const reset = () => hero.classList.remove('is-attacking');

  if (swing) {
    swing.finished.then(reset, reset);
  } else {
    // Show a brief static light cue when motion is reduced.
    setTimeout(reset, 260);
  }
}

knight.addEventListener('pointerenter', event => {
  if (event.pointerType !== 'touch') swingSword();
});
knight.addEventListener('click', swingSword);
hero.querySelector('.swing-hint').addEventListener('click', swingSword);
const motes = document.querySelector('.motes');
if (!motion.matches) {
  for (let i = 0; i < 17; i++) {
    const mote = document.createElement('i');
    mote.style.left = (i * 41 % 99) + '%';
    mote.style.top = (23 + i * 37 % 77) + '%';
    mote.style.animationDelay = -(i * .87) + 's';
    motes.append(mote);
  }
}
const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.main-nav');
function setMenu(open) {
  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.setAttribute('aria-label', open ? 'Закрыть меню' : 'Открыть меню');
  nav.classList.toggle('is-open', open);
}
menuButton.addEventListener('click', () => setMenu(!nav.classList.contains('is-open')));
nav.addEventListener('click', () => setMenu(false));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && nav.classList.contains('is-open')) {
    setMenu(false);
    menuButton.focus();
  }
});
document.querySelector('#access-form').addEventListener('submit', event => {
  event.preventDefault();
  event.currentTarget.querySelector('.form-message').textContent = 'Спасибо за интерес! Это демоверсия, адрес не сохранён.';
});
