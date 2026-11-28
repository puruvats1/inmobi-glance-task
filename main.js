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
