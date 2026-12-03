import { useEffect, useState } from 'react';
import styles from './DistanceTime.module.css';
import { config } from '../config';

function formatTime(tz) {
  try {
    return new Intl.DateTimeFormat('en-GB', {
      timeZone: tz,
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false
    }).format(new Date());
  } catch {
    return '--:--:--';
  }
}

export default function DistanceTime() {
  const { you, her, distanceKm } = config.places || {
    you: { label: 'Me', city: 'Lagos', tz: 'Africa/Lagos' },
    her: { label: 'Dasha', city: 'Moscow', tz: 'Europe/Moscow' },
    distanceKm: 5600
  };
  const [times, setTimes] = useState({ you: formatTime(you.tz), her: formatTime(her.tz) });

  useEffect(() => {
    const id = setInterval(() => {
      setTimes({ you: formatTime(you.tz), her: formatTime(her.tz) });
    }, 1000);
    return () => clearInterval(id);
  }, [you.tz, her.tz]);

  return (
    <section className={styles.wrap}>
      <h2 className={styles.h}>Two cities, one moon 🌙</h2>
      <div className={styles.card}>
        <div className={styles.city}>
          <span className={styles.who}>{you.label}</span>
          <strong className={styles.name}>{you.city}</strong>
          <span className={styles.clock}>{times.you}</span>
        </div>
        <div className={styles.bridge}>
          <span className={styles.line} />
          <span className={styles.dist}>{distanceKm.toLocaleString()} km apart</span>
          <span className={styles.line} />
        </div>
        <div className={styles.city}>
          <span className={styles.who}>{her.label}</span>
          <strong className={styles.name}>{her.city}</strong>
          <span className={styles.clock}>{times.her}</span>
        </div>
      </div>
    </section>
  );
}
