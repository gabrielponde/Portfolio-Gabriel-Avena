'use client';

import { useEffect, useRef } from 'react';

// Anel que segue o mouse e cresce sobre elementos interativos. Só em ponteiro fino (desktop).
export default function Cursor() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !window.matchMedia('(pointer: fine)').matches) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let x = -100, y = -100, cx = -100, cy = -100, raf = 0;
    const loop = () => {
      cx += (x - cx) * 0.2;
      cy += (y - cy) * 0.2;
      el.style.transform = `translate3d(${cx}px, ${cy}px, 0) translate(-50%, -50%)`;
      raf = requestAnimationFrame(loop);
    };
    const move = (e: MouseEvent) => {
      x = e.clientX;
      y = e.clientY;
      el.dataset.on = '1';
      const t = e.target as HTMLElement | null;
      el.dataset.hot = t?.closest('a, button, [data-cursor]') ? '1' : '0';
    };
    const leave = () => { el.dataset.on = '0'; };

    document.addEventListener('mousemove', move);
    document.addEventListener('mouseleave', leave);
    raf = requestAnimationFrame(loop);
    return () => {
      document.removeEventListener('mousemove', move);
      document.removeEventListener('mouseleave', leave);
      cancelAnimationFrame(raf);
    };
  }, []);

  return <div ref={ref} className="cursor" aria-hidden="true" data-on="0" data-hot="0" />;
}
