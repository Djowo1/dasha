import { useState } from 'react';
import styles from './Gate.module.css';
import { config } from '../config';
import Moon from './Moon';

const KEYS = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '', '0', '⌫'];

export default function Gate({ onOpen }) {
  const [code, setCode] = useState('');
  const [bad, setBad] = useState(false);
  const [ok, setOk] = useState(false);
  const len = config.passcode.length;

  const press = (k) => {
    if (bad || ok || !k) return;
    if (k === '⌫') { setCode((c) => c.slice(0, -1)); return; }
    const next = (code + k).slice(0, len);
    setCode(next);
    if (next.length === len) {
      if (next === config.passcode) { setOk(true); setTimeout(onOpen, 900); }
      else { setBad(true); setTimeout(() => { setBad(false); setCode(''); }, 650); }
    }
  };

  return (
    <section className={styles.gate}>
      <Moon size={96} />
      <h1 className={styles.title}>💗 For {config.name}, my moon 🌙 💗</h1>
      <p className={styles.hint}>{ok ? 'Welcome, my moon 🌙' : 'Enter our secret code'}</p>
      <div className={`${styles.dots} ${bad ? styles.shake : ''}`}>
        {Array.from({ length: len }).map((_, i) => (
          <span key={i} className={`${styles.dot} ${i < code.length ? styles.full : ''}`} />
        ))}
      </div>
      <div className={styles.pad}>
        {KEYS.map((k, i) => (
          <button key={i} className={styles.key} onClick={() => press(k)} disabled={!k} aria-label={k || 'empty'}>{k}</button>
        ))}
      </div>
    </section>
  );
}
