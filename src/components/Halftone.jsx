import { useEffect, useRef, useState } from 'react';
import styles from './Halftone.module.css';
import { config } from '../config';

const NOTES = {
  dots: 'Every picture of you starts as light…',
  bw: '…then it becomes a memory…',
  color: '…and then it is you. My moon. ✨'
};
const GLYPHS = ' .:-=+*#%@';
const FOCUS_Y = 0.32; // keep her face in frame when the video is cropped to fill the screen

export default function Halftone() {
  const wrap = useRef(null);
  const stageEl = useRef(null);
  const cv = useRef(null);
  const vid = useRef(null);
  const run = useRef({ t0: 0, play: false });
  const [stage, setStage] = useState('dots');

  useEffect(() => {
    const c = cv.current, ctx = c.getContext('2d'), v = vid.current, box = stageEl.current;
    const off = document.createElement('canvas');
    const o = off.getContext('2d', { willReadFrequently: true });
    let raf = 0, last = 0, cols = 0, rows = 0, cell = 8, W = 0, H = 0, dpr = 1, rnd = new Float32Array(0), cur = 'dots';

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = box.clientWidth; H = box.clientHeight;
      c.width = Math.round(W * dpr); c.height = Math.round(H * dpr);
      cell = Math.max(7, Math.round(Math.min(W, 1100) / 62));
      cols = Math.ceil(W / cell); rows = Math.ceil(H / cell);
      off.width = cols; off.height = rows;
      rnd = new Float32Array(cols * rows).map(() => Math.random());
    };
    resize();
    const ro = new ResizeObserver(resize); ro.observe(box);

    const ease = (x) => (x < 0 ? 0 : x > 1 ? 1 : x * x * (3 - 2 * x));
    const setSt = (s) => { if (s !== cur) { cur = s; setStage(s); } };

    const draw = (now) => {
      raf = requestAnimationFrame(draw);
      if (!run.current.play || now - last < 38 || v.readyState < 2) return;
      last = now;
      const T = (now - run.current.t0) / 1000;

      // phases (seconds): 0-2.4 dissolve in · 2.4-7 bold halftone + zoom + ASCII sweep · 7-9 crossfade to B&W video · 9+ colour
      const zoom = 1 + 0.16 * ease(T / 8);
      box.style.setProperty('--z', zoom.toFixed(4));
      setSt(T < 7 ? 'dots' : T < 9.5 ? 'bw' : 'color');
      const canvasAlpha = 1 - ease((T - 7) / 2);
      c.style.opacity = canvasAlpha.toFixed(3);
      if (canvasAlpha <= 0) return;

      // draw video cover-cropped into the tiny grid
      const vw = v.videoWidth || 9, vh = v.videoHeight || 16;
      const ar = cols / rows;
      let sw = vw, sh = vh;
      if (vw / vh > ar) sw = vh * ar; else sh = vw / ar;
      o.drawImage(v, (vw - sw) / 2, (vh - sh) * FOCUS_Y, sw, sh, 0, 0, cols, rows);
      const d = o.getImageData(0, 0, cols, rows).data;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.fillStyle = '#05030a'; ctx.fillRect(0, 0, W, H);
      const grow = ease(T / 2.4);
      const sweep = (T - 2.6) / 3.6 * (rows + 24) - 8; // row index of the glowing ASCII band
      const pulse = 0.04 * Math.sin(T * 2.2);
      ctx.fillStyle = '#fff'; ctx.beginPath();
      const glyphCells = [];
      for (let y = 0; y < rows; y++) for (let x = 0; x < cols; x++) {
        const k = y * cols + x, i = k * 4;
        let l = (d[i] * 0.3 + d[i + 1] * 0.59 + d[i + 2] * 0.11) / 255;
        l = Math.min(1, Math.max(0, (l - 0.1) * 1.5 + pulse));
        const vis = ease((grow * 1.4 - rnd[k] * 0.9) / 0.5); // random per-cell dissolve
        const r = cell * 0.78 * Math.sqrt(l) * vis;
        if (r < 0.5) continue;
        const cx = x * cell + cell / 2, cy = y * cell + cell / 2;
        if (T > 2.6 && Math.abs(y - sweep) < 6) glyphCells.push([cx, cy, l]);
        else { ctx.moveTo(cx + r, cy); ctx.arc(cx, cy, r, 0, 6.2832); }
      }
      ctx.fill();
      if (glyphCells.length) {
        ctx.fillStyle = '#ffd98a';
        ctx.font = `700 ${cell * 1.25}px ui-monospace, Menlo, Consolas, monospace`;
        ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        for (const [cx, cy, l] of glyphCells) {
          const ch = GLYPHS[Math.min(GLYPHS.length - 1, Math.floor(l * GLYPHS.length))];
          if (ch !== ' ') ctx.fillText(ch, cx, cy);
        }
      }
    };

    const start = () => {
      run.current.t0 = performance.now();
      run.current.play = true;
      setStage('dots'); cur = 'dots';
      v.currentTime = 0; v.play().catch(() => {});
    };
    run.current.start = start;

    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && e.intersectionRatio > 0.45) { if (!run.current.play) start(); }
      else if (!e.isIntersecting) { run.current.play = false; v.pause(); }
    }, { threshold: [0, 0.45, 0.8] });
    io.observe(wrap.current);

    raf = requestAnimationFrame(draw);
    return () => { cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); };
  }, []);

  return (
    <section ref={wrap} className={styles.wrap}>
      <div ref={stageEl} className={`${styles.stage} ${styles[stage]}`}>
        <video ref={vid} className={styles.video} src={config.portraitVideo} muted loop playsInline preload="auto" />
        <canvas ref={cv} className={styles.canvas} />
        <div className={styles.shade} />
        <h2 className={styles.h}>Моя луна</h2>
        <p key={stage} className={styles.note}>{NOTES[stage]}</p>
        <button className={styles.replay} onClick={() => run.current.start && run.current.start()}>↻ replay</button>
      </div>
    </section>
  );
}
