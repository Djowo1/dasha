import { useEffect, useRef, useState } from 'react';
import styles from './Letter.module.css';
import { config } from '../config';

function since() {
  const s = Math.max(0, Math.floor((Date.now() - new Date(config.startDate).getTime()) / 1000));
  return { d: Math.floor(s / 86400), h: Math.floor(s / 3600) % 24, m: Math.floor(s / 60) % 60, s: s % 60 };
}

const FULL_TEXT = config.letter.join('\n');

export default function Letter() {
  const [t, setT] = useState(since());
  const [chars, setChars] = useState(0);
  const [active, setActive] = useState(false);
  const paperRef = useRef(null);

  useEffect(() => { const id = setInterval(() => setT(since()), 1000); return () => clearInterval(id); }, []);

  useEffect(() => {
    const el = paperRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        setChars(0);
        setActive(true);
      } else {
        setActive(false);
        setChars(0);
      }
    }, { threshold: 0.25 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!active || chars >= FULL_TEXT.length) return;
    const id = setTimeout(() => setChars((c) => c + 1), 14);
    return () => clearTimeout(id);
  }, [active, chars]);

  const typedLines = FULL_TEXT.slice(0, chars).split('\n');
  const typing = active && chars < FULL_TEXT.length;

  return (
    <section className={styles.wrap}>
      <div className={styles.count}>
        <p className={styles.lbl}>Since I found my moon</p>
        <div className={styles.nums}>
          {[['d', 'days'], ['h', 'hours'], ['m', 'min'], ['s', 'sec']].map(([k, n]) => (
            <div key={k} className={styles.box}><b>{t[k]}</b><span>{n}</span></div>
          ))}
        </div>
      </div>
      <article ref={paperRef} className={styles.paper}>
        {config.letter.map((_, i) => {
          const text = typedLines[i] ?? '';
          const isCursorLine = i === typedLines.length - 1;
          return (
            <p key={i} className={styles.line}>
              {text}
              {isCursorLine && <span className={`${styles.cursor} ${typing ? styles.typing : ''}`}>|</span>}
            </p>
          );
        })}
        <p className={`${styles.sign} ${chars >= FULL_TEXT.length ? styles.signShow : ''}`}>{config.from}</p>
        {typing && (
          <button className={styles.skip} onClick={() => setChars(FULL_TEXT.length)}>
            Skip to end ⏭
          </button>
        )}
      </article>
    </section>
  );
}
