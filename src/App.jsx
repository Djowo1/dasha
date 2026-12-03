import { useRef, useState } from 'react';
import styles from './App.module.css';
import { config } from './config';
import Gate from './components/Gate';
import Hero from './components/Hero';
import Halftone from './components/Halftone';
import Memories from './components/Memories';
import OpenWhen from './components/OpenWhen';
import Letter from './components/Letter';
import Finale from './components/Finale';
import Reveal from './components/Reveal';
import ReasonsJar from './components/ReasonsJar';
import LoveCounter from './components/LoveCounter';

export default function App() {
  const [open, setOpen] = useState(false);
  const [muted, setMuted] = useState(true);
  const [pos, setPos] = useState(() => ({ x: 14, y: typeof window !== 'undefined' ? Math.round(window.innerHeight / 2 - 23) : 300 }));
  const drag = useRef(null);
  const audio = useRef(null);
  const track = config.songs?.[0] || { title: 'My Love', src: config.song };

  const unlock = () => {
    setOpen(true);
    const a = audio.current;
    if (a) { a.volume = 0.25; a.muted = true; a.play().catch(() => {}); }
  };

  const toggleMute = () => {
    const a = audio.current;
    if (!a) return;
    const nextMuted = !muted;
    a.muted = nextMuted;
    setMuted(nextMuted);
    if (!nextMuted) {
      a.volume = 0.25;
      a.play().catch(() => {});
    }
  };

  const onPointerDown = (e) => {
    if (e.target.closest('button')) return;
    drag.current = { sx: e.clientX, sy: e.clientY, ox: pos.x, oy: pos.y };
    e.currentTarget.setPointerCapture(e.pointerId);
  };
  const onPointerMove = (e) => {
    if (!drag.current) return;
    const dx = drag.current.sx - e.clientX;
    const dy = drag.current.sy - e.clientY;
    setPos({ x: Math.max(8, drag.current.ox + dx), y: Math.max(8, drag.current.oy + dy) });
  };
  const onPointerUp = () => { drag.current = null; };

  return (
    <>
      <div className={styles.sky} aria-hidden="true" />
      <audio ref={audio} src={track.src} loop preload="auto" />
      {!open ? (
        <Gate onOpen={unlock} />
      ) : (
        <main className={styles.main}>
          <Hero />
          <Reveal><Halftone /></Reveal>
          <Reveal><Memories /></Reveal>
          <Reveal><OpenWhen /></Reveal>
          <Reveal><ReasonsJar /></Reveal>
          <Reveal><Letter /></Reveal>
          <Reveal><LoveCounter /></Reveal>
          <Reveal><Finale /></Reveal>
          <div
            className={styles.player}
            style={{ right: `${pos.x}px`, bottom: `calc(${pos.y}px + env(safe-area-inset-bottom, 0px))` }}
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={onPointerUp}
            aria-label="Music player"
          >
            <button className={styles.discBtn} onClick={toggleMute} aria-label={muted ? 'Unmute music' : 'Mute music'}>
              {muted ? '🔇' : '🔊'}
            </button>
            <div className={styles.controls}>
              <span className={styles.pTitle}>{track.title}</span>
            </div>
          </div>
        </main>
      )}
    </>
  );
}
