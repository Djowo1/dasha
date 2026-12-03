import { useState } from 'react';
import styles from './OpenWhen.module.css';
import { config } from '../config';

export default function OpenWhen() {
  const [sel, setSel] = useState(null);
  return (
    <section className={styles.wrap}>
      <h2 className={styles.h}>Open when…</h2>
      <p className={styles.p}>Little letters for every kind of day 💌</p>
      <div className={styles.grid}>
        {config.openWhen.map((l, i) => (
          <button key={i} className={styles.env} style={{ '--d': `${i * 0.25}s` }} onClick={() => setSel(l)}>
            <span className={styles.flap} />
            <span className={styles.label}>{l.title}</span>
          </button>
        ))}
      </div>
      {sel && (
        <div className={styles.modal} onClick={() => setSel(null)}>
          <div className={styles.paper} onClick={(e) => e.stopPropagation()}>
            <h3 className={styles.t}>{sel.title}</h3>
            <p className={styles.txt}>{sel.text}</p>
            <button className={styles.ok} onClick={() => setSel(null)}>Close 💗</button>
          </div>
        </div>
      )}
    </section>
  );
}
