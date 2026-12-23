/**
 * Появление блоков с [data-reveal].
 * Инициализация на astro:page-load, снятие наблюдателя на astro:before-swap.
 */

let observer: IntersectionObserver | null = null;

function initReveal(): void {
  observer?.disconnect();
  observer = null;

  const elements = document.querySelectorAll<HTMLElement>('[data-reveal]');
  if (elements.length === 0) return;

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    elements.forEach((el) => el.classList.add('is-revealed'));
    return;
  }

  observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add('is-revealed');
        observer?.unobserve(entry.target);
      }
    },
    { rootMargin: '0px 0px -10% 0px' },
  );

  elements.forEach((el) => observer?.observe(el));
}

document.addEventListener('astro:page-load', initReveal);
document.addEventListener('astro:before-swap', () => {
  observer?.disconnect();
  observer = null;
});
