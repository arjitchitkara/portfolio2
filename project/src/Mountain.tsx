import { useEffect, useRef } from 'react';

const source = '/media/ridge.svg';
const radius = 120;
const scale = 2;

// The artwork is a 660 x 324 plot of straight contour segments.
function readContours(svg: string) {
  const doc = new DOMParser().parseFromString(svg, 'image/svg+xml');
  return Array.from(doc.querySelectorAll('path'), path => ({
    opacity: Number(path.getAttribute('opacity')),
    points: path.getAttribute('d')!.slice(1).split('L').map(pair => pair.split(' ').map(Number)),
  }));
}

function draw(ctx: CanvasRenderingContext2D, contours: ReturnType<typeof readContours>,
  x: number, y: number, strength: number) {
  ctx.clearRect(0, 0, 660, 324);
  ctx.fillStyle = '#ff6445';
  ctx.beginPath();
  ctx.arc(473, 84, 46, 0, 2 * Math.PI);
  ctx.fill();

  ctx.strokeStyle = '#90efca';
  ctx.lineWidth = 1.25;
  ctx.fillStyle = '#e2fff5';
  // Use the closest contour at the pointer's X position as the survey trace.
  const column = Math.max(0, Math.min(contours[0].points.length - 1, Math.round(x / 3)));
  const nearest = contours.reduce((best, line) =>
    Math.abs(line.points[column][1] - y) < Math.abs(best.points[column][1] - y) ? line : best);
  for (const [row, line] of contours.entries()) {
    ctx.globalAlpha = line.opacity;
    const trace = line === nearest ? new Path2D() : null;
    ctx.beginPath();
    for (const [px, py] of line.points) {
      const distance = (px - x) ** 2 + (py - y) ** 2;
      const influence = Math.max(0, 1 - distance / radius ** 2) ** 2 * strength;
      const height = py - 6 * influence;
      ctx.lineTo(px, height);
      trace?.lineTo(px, height);
      if (influence && row % 4 === 0 && px % 24 === 0) {
        ctx.globalAlpha = influence;
        ctx.fillRect(px - 1.8, height - 1.8, 3.6, 3.6);
        ctx.globalAlpha = line.opacity;
      }
    }
    ctx.stroke();
    if (trace) {
      ctx.save();
      ctx.beginPath();
      ctx.arc(x, y, radius * .8, 0, Math.PI * 2);
      ctx.clip();
      ctx.strokeStyle = '#e2fff5';
      ctx.lineWidth = 2.2;
      ctx.globalAlpha = strength;
      ctx.stroke(trace);
      ctx.restore();
    }
  }

  ctx.save();
  ctx.beginPath();
  ctx.arc(x, y, radius, 0, 2 * Math.PI);
  ctx.clip();
  ctx.globalAlpha = .23 * strength;
  ctx.lineWidth = 1;
  ctx.beginPath();
  for (let i = 0; i < 660; i += 24) {
    ctx.moveTo(i, 0);
    ctx.lineTo(i, 324);
    ctx.moveTo(0, i);
    ctx.lineTo(660, i);
  }
  ctx.stroke();
  ctx.globalAlpha = .45 * strength;
  ctx.beginPath();
  ctx.arc(x, y, radius - 1, 0, Math.PI * 2);
  ctx.stroke();
  ctx.globalAlpha = strength;
  ctx.strokeStyle = '#edfff6';
  ctx.beginPath();
  ctx.arc(x, y, 10, 0, 2 * Math.PI);
  for (let i = 0; i < 4; i++) {
    ctx.moveTo(x + 6, y);
    ctx.lineTo(x + 19, y);
    ctx.translate(x, y);
    ctx.rotate(Math.PI / 2);
    ctx.translate(-x, -y);
  }
  ctx.stroke();
  ctx.restore();
  ctx.globalAlpha = 1;
}

export default function Mountain() {
  const coordinates = useRef<HTMLSpanElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const el = canvas.current!;
    const ctx = el.getContext('2d');
    if (!ctx) return;
    ctx.setTransform(scale, 0, 0, scale, 0, 0);
    const enabled = matchMedia('(min-width: 721px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');
    let contours: ReturnType<typeof readContours> = [];
    let x = 0, y = 0, strength = 0, frame = 0, target = 0;
    const request = new AbortController();
    function paint() {
      frame = 0;
      if (!contours.length || !enabled.matches) return;
      strength += (target - strength) * .23;
      if (Math.abs(strength - target) < .02) strength = target;
      el.classList.toggle('active', strength > 0);
      if (strength) {
        draw(ctx!, contours, x, y, strength);
        coordinates.current!.textContent = 'X ' + String(Math.round(x)).padStart(3, '0') +
          '  Y ' + String(Math.round(324 - y)).padStart(3, '0');
      }
      if (strength !== target) frame = requestAnimationFrame(paint);
    }
    function update(value: number) {
      target = value;
      if (!frame) frame = requestAnimationFrame(paint);
    }
    function move(event: PointerEvent) {
      if (event.pointerType === 'touch' || !enabled.matches) return;
      const box = el.getBoundingClientRect();
      x = (event.clientX - box.left) * 660 / box.width;
      y = (event.clientY - box.top) * 324 / box.height;
      update(1);
    }
    function leave() { update(0); }
    function reset() {
      el.classList.remove('active');
      strength = target = 0;
      if (enabled.matches && !contours.length) {
        fetch(source, { signal: request.signal }).then(r => r.text()).then(svg => {
          contours = readContours(svg);
          if (target) update(1);
        }).catch(() => { /* Keep the static SVG if the interactive layer is unavailable. */ });
      }
    }
    reset();
    enabled.addEventListener('change', reset);
    el.addEventListener('pointermove', move);
    el.addEventListener('pointerleave', leave);
    el.addEventListener('pointercancel', leave);
    window.addEventListener('blur', leave);
    return () => {
      request.abort();
      cancelAnimationFrame(frame);
      enabled.removeEventListener('change', reset);
      el.removeEventListener('pointermove', move);
      el.removeEventListener('pointerleave', leave);
      el.removeEventListener('pointercancel', leave);
      window.removeEventListener('blur', leave);
    };
  }, []);

  return <div className="ridge" aria-hidden="true">
    <canvas ref={canvas} width={660 * scale} height={324 * scale} />
    <img src={source} alt="" />
    <span className="survey-coordinates" ref={coordinates} />
  </div>;
}
