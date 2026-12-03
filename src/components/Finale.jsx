import { useState } from 'react';
import styles from './Finale.module.css';
import { config } from '../config';
import Moon from './Moon';

export default function Finale() {
  const [yes, setYes] = useState(false);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const dodge = () => setPos({ x: (Math.random() - 0.5) * 220, y: (Math.random() - 0.5) * 160 });
  return (
    <section className={styles.wrap}>
      <Moon size={130} />
      {!yes ? (
        <>
          <h2 className={styles.h}>{config.name}, will you be my moon forever?</h2>
          <div className={styles.row}>
            <button className={styles.yes} onClick={() => setYes(true)}>Yes 💗</button>
            <button className={styles.no} style={{ transform: `translate(${pos.x}px, ${pos.y}px)` }} onMouseEnter={dodge} onTouchStart={dodge} onClick={dodge}>No</button>
          </div>
        </>
      ) : (
        <>
          <h2 className={styles.h}>Я тебя люблю, {config.nickname} 💗</h2>
          <p className={styles.p}>Forever yours, {config.from}</p>
          <div className={styles.rain} aria-hidden="true">
            {Array.from({ length: 28 }).map((_, i) => (
              <span key={i} style={{ left: `${(i * 37) % 100}%`, animationDelay: `${(i % 9) * 0.3}s`, fontSize: `${16 + (i % 5) * 6}px` }}>{i % 3 ? '💗' : '🌙'}</span>
            ))}
          </div>
        </>
      )}
    </section>
  );
}
