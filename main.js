// Screens: a missing PNG removes itself, so the named placeholder shows until the design is dropped into img/.
const dropIfMissing = img => {
  const drop = () => img.remove();
  if (img.complete && !img.naturalWidth) drop();
  else img.addEventListener('error', drop, { once: true });
};

const frames = [...document.querySelectorAll('.phone figure')];
const steps = [...document.querySelectorAll('.step')];

// On narrow screens each step carries its own copy of the screen.
steps.forEach(step => {
  const frame = frames.find(f => f.dataset.id === step.dataset.show);
  if (!frame) return;
  const shot = document.createElement('div');
  shot.className = 'shot';
  shot.setAttribute('aria-hidden', 'true');
  shot.innerHTML = frame.innerHTML;
  step.append(shot);
});
document.querySelectorAll('.phone img, .shot img').forEach(dropIfMissing);

// Calls back with whichever element is crossing the middle of the viewport.
const atMiddle = (els, onEnter) => {
  const io = new IntersectionObserver(
    entries => entries.forEach(e => e.isIntersecting && onEnter(e.target)),
    { rootMargin: '-50% 0px -50% 0px' }
  );
  els.forEach(el => io.observe(el));
};

const showStep = step => {
  steps.forEach(s => s.classList.toggle('on', s === step));
  frames.forEach(f => f.classList.toggle('on', f.dataset.id === step.dataset.show));
};
if (steps.length) showStep(steps[0]);
atMiddle(steps, showStep);

const links = [...document.querySelectorAll('.rail a')];
atMiddle(document.querySelectorAll('main > section'), section => {
  links.forEach(a => {
    if (a.hash === '#' + section.id) a.setAttribute('aria-current', 'true');
    else a.removeAttribute('aria-current');
  });
});

const reveal = new IntersectionObserver((entries, io) => {
  entries.forEach(e => {
    if (!e.isIntersecting) return;
    e.target.classList.add('in');
    io.unobserve(e.target);
  });
}, { rootMargin: '0px 0px -8% 0px' });
document.querySelectorAll('[data-r]').forEach(el => reveal.observe(el));
