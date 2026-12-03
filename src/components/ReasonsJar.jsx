import { useEffect, useState } from 'react';
import styles from './ReasonsJar.module.css';
import { config } from '../config';

const KEY = 'dasha_reasons_drawn_v1';

export default function ReasonsJar() {
  const reasons = config.reasons || [];
  const [drawn, setDrawn] = useState(() => {
    try { return JSON.parse(localStorage.getItem(KEY) || '[]'); } catch { return []; }
  });
  const [current, setCurrent] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(KEY) || '[]');
      return saved.length ? reasons[saved[saved.length - 1]] : null;
    } catch { return null; }
  });
  const [flipping, setFlipping] = useState(false);

  useEffect(() => {
    try { localStorage.setItem(KEY, JSON.stringify(drawn)); } catch {}
  }, [drawn]);

  const draw = () => {
    if (!reasons.length) return;
    setFlipping(true);
    setTimeout(() => setFlipping(false), 380);
    const remaining = reasons.map((_, i) => i).filter((i) => !drawn.includes(i));
    const pool = remaining.length ? remaining : reasons.map((_, i) => i);
    const pick = pool[Math.floor(Math.random() * pool.length)];
    setCurrent(reasons[pick]);
    setDrawn((prev) => (prev.includes(pick) ? prev : [...prev, pick]));
  };

  return (
    <section className={styles.wrap}>
      <h2 className={styles.h}>Reasons I love you 💗</h2>
      <p className={styles.sub}>Tap the jar to pull a note ({drawn.length} / {reasons.length} discovered)</p>
      <div className={styles.stage}>
        <button className={styles.jar} onClick={draw} aria-label="Draw a reason">
          <span className={styles.lid} />
          <span className={styles.body}>
            <span className={styles.hearts}>💗 ✨ 🌙</span>
            <span className={styles.tap}>Tap to draw</span>
          </span>
        </button>
        <div className={`${styles.card} ${flipping ? styles.pop : ''}`}>
          {current ? (
            <>
              <span className={styles.quote}>“</span>
              <p className={styles.text}>{current}</p>
            </>
          ) : (
            <p className={styles.empty}>Your first note is waiting inside…</p>
          )}
        </div>
      </div>
    </section>
  );
}
