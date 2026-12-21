// Retain the Nerfies carousel and load only clips visible in the viewport.
const [gallery] = bulmaCarousel.attach('.carousel', {
  slidesToScroll: 1, slidesToShow: 3, loop: true, infinite: false,
  autoplay: false, pagination: false
});
const visible = new Set();
const observer = new IntersectionObserver(entries => {
  for (const {target:video, isIntersecting} of entries) {
    if (!isIntersecting) {
      visible.delete(video);
      video.pause();
      continue;
    }
    visible.add(video);
    if (!video.src) video.src = video.dataset.src;
    video.muted = true;
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
      video.play().catch(() => {});
    }
  }
}, {threshold: 0.05});
document.querySelectorAll('video[data-src]').forEach(video => observer.observe(video));
document.querySelector('#results-carousel').addEventListener('keydown', event => {
  if (event.target !== event.currentTarget) return;
  if (event.key === 'ArrowRight') gallery.next();
  if (event.key === 'ArrowLeft') gallery.previous();
});
