import { useEffect, useRef, useState } from 'react';
import styles from './Memories.module.css';
import { config } from '../config';

const pad = (n) => String(n).padStart(2, '0');
const ROT = [-3, 2, -1.5, 3.5, -2.5];

function buildItems() {
  const items = [];
  let p = 1;
  for (let i = 1; i <= config.videoCount; i++) {
    items.push({ type: 'video', src: `/videos/v${pad(i)}.mp4`, poster: `/videos/v${pad(i)}.jpg` });
    if (i % 3 === 0 && p <= config.photoCount) items.push({ type: 'photo', src: `/photos/p${pad(p++)}.jpg` });
  }
  while (p <= config.photoCount) items.push({ type: 'photo', src: `/photos/p${pad(p++)}.jpg` });
  return items;
}

function AutoVideo({ src, poster }) {
  const ref = useRef(null);
  useEffect(() => {
    const v = ref.current;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) v.play().catch(() => {}); else v.pause(); }, { threshold: 0.5 });
    io.observe(v);
    return () => io.disconnect();
  }, []);
  return <video ref={ref} className={styles.media} src={src} poster={poster} muted loop playsInline preload="metadata" />;
}

export default function Memories() {
  const items = buildItems();
  const [selIdx, setSelIdx] = useState(null);
  const sel = selIdx !== null ? items[selIdx] : null;

  useEffect(() => {
    if (selIdx === null) return;
    const onKey = (e) => {
      if (e.key === 'Escape') setSelIdx(null);
      else if (e.key === 'ArrowRight') setSelIdx((i) => (i + 1) % items.length);
      else if (e.key === 'ArrowLeft') setSelIdx((i) => (i - 1 + items.length) % items.length);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selIdx, items.length]);

  const prev = (e) => { e.stopPropagation(); setSelIdx((i) => (i - 1 + items.length) % items.length); };
  const next = (e) => { e.stopPropagation(); setSelIdx((i) => (i + 1) % items.length); };

  return (
    <section>
      <h2 className={styles.h}>Every shade of you ✨</h2>
      <div className={styles.grid}>
        {items.map((it, i) => (
          <button key={i} className={styles.polaroid} style={{ '--r': `${ROT[i % ROT.length]}deg` }} onClick={() => setSelIdx(i)}>
            <div className={styles.frame}>
              {it.type === 'video' ? <AutoVideo src={it.src} poster={it.poster} /> : <img className={styles.media} src={it.src} alt="" loading="lazy" />}
            </div>
            <span className={styles.cap}>{config.captions[i % config.captions.length]}</span>
          </button>
        ))}
      </div>
      {sel && (
        <div className={styles.box} onClick={() => setSelIdx(null)}>
          <button className={styles.close} onClick={() => setSelIdx(null)} aria-label="Close">✕</button>
          <button className={`${styles.nav} ${styles.prev}`} onClick={prev} aria-label="Previous">‹</button>
          <div className={styles.lightroom} onClick={(e) => e.stopPropagation()}>
            {sel.type === 'video'
              ? <video key={sel.src} className={styles.big} src={sel.src} autoPlay loop muted playsInline controls />
              : <img key={sel.src} className={styles.big} src={sel.src} alt="" />}
            <div className={styles.meta}>
              <span className={styles.lightCap}>{config.captions[selIdx % config.captions.length]}</span>
              <span className={styles.count}>{selIdx + 1} / {items.length}</span>
            </div>
          </div>
          <button className={`${styles.nav} ${styles.next}`} onClick={next} aria-label="Next">›</button>
        </div>
      )}
    </section>
  );
}
