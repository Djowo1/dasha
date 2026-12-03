import { useEffect, useRef } from 'react';
import styles from './Hero.module.css';
import { config } from '../config';

const WORDS = [config.name, config.nickname, 'Pretty Moon', 'Я тебя люблю', 'heart'];

function sample(word, w, h, gap) {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  const x = c.getContext('2d', { willReadFrequently: true });
  x.fillStyle = '#fff'; x.textAlign = 'center'; x.textBaseline = 'middle';
  if (word === 'heart') {
    const s = Math.min(w, h * 1.1) / 36;
    x.beginPath();
    for (let t = 0; t <= Math.PI * 2; t += 0.02) {
      const px = 16 * Math.sin(t) ** 3;
      const py = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t));
      x.lineTo(w / 2 + px * s, h / 2 + py * s);
    }
    x.fill();
  } else {
    const lines = w < h * 1.1 && word.includes(' ') ? word.split(' ') : [word];
    const maxLen = Math.max(...lines.map((l) => l.length), 4);
    const fs = Math.min((h * 0.65) / lines.length, (w * 1.35) / maxLen);
    x.font = `900 ${fs}px Georgia, serif`;
    const lh = fs * 1.12;
    const startY = h / 2 - ((lines.length - 1) * lh) / 2;
    lines.forEach((ln, i) => x.fillText(ln, w / 2, startY + i * lh));
  }
  const d = x.getImageData(0, 0, w, h).data;
  const pts = [];
  for (let y = 0; y < h; y += gap) for (let xx = 0; xx < w; xx += gap) if (d[(y * w + xx) * 4 + 3] > 128) pts.push([xx, y]);
  return pts;
}

export default function Hero() {
  const wrap = useRef(null);
  const cv = useRef(null);

  useEffect(() => {
    const c = cv.current, ctx = c.getContext('2d');
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let raf, timer, parts = [], targets = [], idx = 0;

    const build = () => {
      if (!wrap.current) return;
      const w = Math.round(wrap.current.clientWidth * dpr);
      const h = Math.round(wrap.current.clientHeight * dpr);
      if (!w || !h) return;
      c.width = w; c.height = h;
      const gap = Math.max(3, Math.round(w / 120));
      targets = WORDS.map((wd) => sample(wd, w, h, gap));
      const n = Math.min(3200, Math.max(...targets.map((t) => t.length)));
      parts = Array.from({ length: n }, () => ({ x: Math.random() * w, y: Math.random() * h, tx: w / 2, ty: h / 2, hue: Math.random() }));
      assign();
    };
    const assign = () => {
      const t = targets[idx];
      if (!t || !t.length) return;
      parts.forEach((p, i) => {
        const q = t[Math.floor((i * t.length) / parts.length)];
        p.tx = q[0]; p.ty = q[1];
      });
    };
    const loop = () => {
      ctx.clearRect(0, 0, c.width, c.height);
      for (const p of parts) {
        p.x += (p.tx - p.x) * 0.1 + (Math.random() - 0.5) * 0.25;
        p.y += (p.ty - p.y) * 0.1 + (Math.random() - 0.5) * 0.25;
        ctx.fillStyle = p.hue > 0.5 ? '#ff7aa8' : '#ffd98a';
        ctx.fillRect(p.x, p.y, 3 * dpr, 3 * dpr);
      }
      raf = requestAnimationFrame(loop);
    };
    build();
    loop();
    timer = setInterval(() => { idx = (idx + 1) % WORDS.length; assign(); }, 3200);
    const ro = new ResizeObserver(build);
    ro.observe(wrap.current);
    return () => { cancelAnimationFrame(raf); clearInterval(timer); ro.disconnect(); };
  }, []);

  return (
    <section className={styles.hero}>
      <div ref={wrap} className={styles.stage}><canvas ref={cv} className={styles.canvas} /></div>
      <p className={styles.sub}>Scroll down, my moon ↓</p>
    </section>
  );
}
