// Finite, input-driven depth. No idle render loop or pointer work on touch devices.
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const precise = matchMedia(
  '(hover: hover) and (pointer: fine) and (min-width: 1024px)',
);
const stage = document.querySelector<HTMLElement>('[data-depth-stage]');
if (stage) {
  let bounds: DOMRect | undefined;
  let frame = 0;
  const planes = [...stage.querySelectorAll<HTMLElement>('.depth-plane')];
  const reset = () => {
    cancelAnimationFrame(frame);
    frame = 0;
    planes.forEach((plane) => {
      plane.style.removeProperty('translate');
    });
  };
  stage.addEventListener('pointerenter', () => {
    bounds = stage.getBoundingClientRect();
  });
  stage.addEventListener('pointermove', (event) => {
    if (!precise.matches || reduced.matches || !bounds) return;
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(() => {
      planes.forEach((plane, index) => {
        const distance = index === 0 ? 12 : -18;
        plane.style.translate = `${x * distance}px ${y * distance}px`;
      });
      frame = 0;
    });
  });
  stage.addEventListener('pointerleave', reset);
  window.addEventListener('blur', reset);
  reduced.addEventListener('change', reset);
  precise.addEventListener('change', reset);
}
for (const button of document.querySelectorAll<HTMLElement>(
  '.hero-links .button, .footer-top .button',
)) {
  let box: DOMRect | undefined;
  let frame = 0;
  const reset = () => {
    cancelAnimationFrame(frame);
    button.style.removeProperty('translate');
  };
  button.addEventListener('pointerenter', () => {
    box = button.getBoundingClientRect();
  });
  button.addEventListener('pointermove', (event) => {
    if (!precise.matches || reduced.matches || !box) return;
    const x = Math.max(
      -4,
      Math.min(4, (event.clientX - box.left - box.width / 2) * 0.07),
    );
    const y = Math.max(
      -3,
      Math.min(3, (event.clientY - box.top - box.height / 2) * 0.1),
    );
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(() => {
      button.style.translate = `${x}px ${y}px`;
    });
  });
  button.addEventListener('pointerleave', reset);
  button.addEventListener('blur', reset);
  reduced.addEventListener('change', reset);
}
const exhibition = document.querySelector<HTMLElement>('[data-exhibition]');
if (exhibition) {
  const controls = [
    ...document.querySelectorAll<HTMLButtonElement>('[data-exhibit]'),
  ];
  const move = (step: number) => {
    const first = exhibition.querySelector<HTMLElement>('.project');
    if (!first) return;
    exhibition.scrollBy({
      left:
        step *
        (first.offsetWidth +
          parseFloat(getComputedStyle(exhibition).columnGap)),
      behavior: reduced.matches ? 'instant' : 'smooth',
    });
  };
  const refresh = () =>
    controls.forEach((button) => {
      button.disabled =
        Number(button.dataset.exhibit) < 0
          ? exhibition.scrollLeft < 4
          : exhibition.scrollLeft + exhibition.clientWidth >=
            exhibition.scrollWidth - 4;
    });
  controls.forEach((button) =>
    button.addEventListener('click', () =>
      move(Number(button.dataset.exhibit)),
    ),
  );
  exhibition.addEventListener('scroll', refresh, { passive: true });
  exhibition.addEventListener('keydown', (event) => {
    if (event.target !== exhibition) return;
    if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
      event.preventDefault();
      move(event.key === 'ArrowRight' ? 1 : -1);
    }
  });
  new ResizeObserver(refresh).observe(exhibition);
  refresh();
}
