import styles from './Moon.module.css';

export default function Moon({ size = 120 }) {
  return (
    <svg className={styles.moon} width={size} height={size} viewBox="0 0 120 120" aria-hidden="true">
      <defs><radialGradient id="mg" cx="40%" cy="35%"><stop offset="0" stopColor="#fff6d6" /><stop offset="1" stopColor="#ffd98a" /></radialGradient></defs>
      <path d="M78 12a50 50 0 1 0 28 66A42 42 0 0 1 78 12z" fill="url(#mg)" />
      <circle cx="52" cy="58" r="12" fill="#ffe9a8" opacity=".6" />
      <g className={styles.eyes}><ellipse cx="46" cy="60" rx="4" ry="6" fill="#3a1d5c" /><ellipse cx="68" cy="66" rx="4" ry="6" fill="#3a1d5c" /></g>
      <path d="M50 78q8 9 18 2" stroke="#3a1d5c" strokeWidth="3" fill="none" strokeLinecap="round" />
      <circle cx="40" cy="74" r="5" fill="#ff7aa8" opacity=".55" /><circle cx="74" cy="80" r="5" fill="#ff7aa8" opacity=".55" />
    </svg>
  );
}
