// Reveal sections as they scroll in. This also starts the pop animations inside them.
const reveal = new IntersectionObserver((entries, io) => {
  entries.forEach(e => {
    if (!e.isIntersecting) return;
    e.target.classList.add('in');
    io.unobserve(e.target);
  });
}, { rootMargin: '0px 0px -8% 0px' });
document.querySelectorAll('[data-r]').forEach(el => reveal.observe(el));

// Mark the chapter crossing the middle of the viewport.
const links = [...document.querySelectorAll('.rail a')];
const chapters = new IntersectionObserver(entries => entries.forEach(e => {
  if (!e.isIntersecting) return;
  links.forEach(a => {
    if (a.hash === '#' + e.target.id) a.setAttribute('aria-current', 'true');
    else a.removeAttribute('aria-current');
  });
}), { rootMargin: '-50% 0px -50% 0px' });
document.querySelectorAll('main > section').forEach(s => chapters.observe(s));

// The flow: the step crossing the middle of the screen decides what the phone shows.
const steps = [...document.querySelectorAll('.step')];
const frames = [...document.querySelectorAll('.phone figure')];
const progress = document.querySelector('.progress');

// On narrow screens each step carries its own copy of the screen.
steps.forEach((step, i) => {
  const shot = document.createElement('div');
  shot.className = 'shot';
  shot.innerHTML = frames[i].innerHTML;
  step.append(shot);
});

const showStep = step => {
  steps.forEach(s => s.classList.toggle('on', s === step));
  frames.forEach(f => f.classList.toggle('on', f.dataset.id === step.dataset.show));
  progress.querySelector('b').textContent = step.dataset.count;
  progress.style.setProperty('--p', (steps.indexOf(step) + 1) / steps.length);
};
showStep(steps[0]);
const playing = new IntersectionObserver(
  entries => entries.forEach(e => e.isIntersecting && showStep(e.target)),
  { rootMargin: '-50% 0px -50% 0px' }
);
steps.forEach(s => playing.observe(s));
