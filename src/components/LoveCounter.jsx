import { useEffect, useState } from 'react';
import styles from './LoveCounter.module.css';

const KEY = 'dasha_love_counts_v1';

export default function LoveCounter() {
  const [counts, setCounts] = useState(() => {
    try { return JSON.parse(localStorage.getItem(KEY) || '{"kisses":0,"hugs":0}'); }
    catch { return { kisses: 0, hugs: 0 }; }
  });
  const [bursts, setBursts] = useState([]);

  useEffect(() => {
    try { localStorage.setItem(KEY, JSON.stringify(counts)); } catch {}
  }, [counts]);

  const send = (type, emoji) => {
    setCounts((c) => ({ ...c, [type]: c[type] + 1 }));
    const id = Date.now() + Math.random();
    const items = Array.from({ length: 7 }, (_, i) => ({
      id: `${id}-${i}`,
      emoji: i % 2 === 0 ? emoji : '💗',
      left: 15 + Math.random() * 70,
      delay: Math.random() * 0.25
    }));
    setBursts((b) => [...b, ...items]);
    setTimeout(() => {
      setBursts((b) => b.filter((x) => !x.id.startsWith(String(id))));
    }, 1800);
  };

  return (
    <section className={styles.wrap}>
      <h2 className={styles.h}>Send me a kiss or a hug 🤗</h2>
      <p className={styles.sub}>Every tap sends a little love my way—I&apos;ll feel it from here ✨</p>
      <div className={styles.row}>
        <button className={styles.btn} onClick={() => send('kisses', '💋')}>
          <span className={styles.ico}>💋</span>
          <span className={styles.lbl}>Virtual Kiss</span>
          <b className={styles.num}>{counts.kisses}</b>
        </button>
        <button className={styles.btn} onClick={() => send('hugs', '🤗')}>
          <span className={styles.ico}>🤗</span>
          <span className={styles.lbl}>Virtual Hug</span>
          <b className={styles.num}>{counts.hugs}</b>
        </button>
      </div>
      <div className={styles.sky} aria-hidden="true">
        {bursts.map((b) => (
          <span key={b.id} className={styles.float} style={{ left: `${b.left}%`, animationDelay: `${b.delay}s` }}>
            {b.emoji}
          </span>
        ))}
      </div>
    </section>
  );
}
