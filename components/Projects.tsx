'use client';
import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { useLang } from './LanguageProvider';
import ProjectCard from './ProjectCard';
import { RoundArrow } from './Ui';

export default function Projects() {
  const { t } = useLang();
  const items = t.projects.items;
  const n = items.length;
  const reduce = useReducedMotion();
  const [pos, setPos] = useState(1);
  const [animate, setAnimate] = useState(true);
  const [paused, setPaused] = useState(false);

  const track = n > 1 ? [items[n - 1], ...items, items[0]] : items;
  const step = 100;
  const go = (dir: number) => setPos((p) => p + dir);

  useEffect(() => {
    if (animate) return;
    const id = requestAnimationFrame(() => setAnimate(true));
    return () => cancelAnimationFrame(id);
  }, [animate]);

  useEffect(() => {
    if (reduce || paused || n <= 1) return;
    const id = window.setInterval(() => setPos((p) => p + 1), 4000);
    return () => window.clearInterval(id);
  }, [reduce, paused, n]);

  const settle = () => {
    if (n <= 1) return;
    if (pos === 0) {
      setAnimate(false);
      setPos(n);
    } else if (pos === n + 1) {
      setAnimate(false);
      setPos(1);
    }
  };

  return (
    <section id="projects" aria-labelledby="proj-h" className="mt-20 md:mt-28">
      <div className="inner">
        <h2 id="proj-h" className="label">... {t.projects.label} ...</h2>

        <div className="md:hidden">
          <div className="overflow-hidden">
            <motion.div
              className="flex w-full cursor-grab touch-pan-y active:cursor-grabbing"
              initial={{ x: `-${step}%` }}
              animate={{ x: `-${pos * step}%` }}
              transition={animate && !reduce ? { type: 'tween', duration: 0.4, ease: 'easeOut' } : { duration: 0 }}
              drag={n > 1 ? 'x' : false}
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.15}
              onMouseEnter={() => setPaused(true)}
              onMouseLeave={() => setPaused(false)}
              onDragStart={() => setPaused(true)}
              onDragEnd={(_, info) => {
                if (info.offset.x < -50) go(1);
                else if (info.offset.x > 50) go(-1);
                setPaused(false);
              }}
              onAnimationComplete={settle}
            >
              {track.map((p, i) => (
                <div key={`${p.id}-${i}`} className="w-full shrink-0">
                  <ProjectCard p={p} flip={false} />
                </div>
              ))}
            </motion.div>
          </div>
          <div className="mt-2 flex items-center justify-between">
            <RoundArrow outlined dir="left" size={48} label={t.projects.prev} onClick={() => go(-1)} />
            <div className="flex">
              {items.map((p, d) => (
                <button
                  key={p.id}
                  type="button"
                  aria-label={`${t.projects.goto} ${d + 1}`}
                  onClick={() => setPos(d + 1)}
                  className="flex h-11 w-6 items-center justify-center"
                >
                  <span className={`h-2 w-2 rounded-full border border-white/60 ${((pos - 1 + n) % n) === d ? 'bg-white' : ''}`} />
                </button>
              ))}
            </div>
            <RoundArrow outlined dir="right" size={48} label={t.projects.next} onClick={() => go(1)} />
          </div>
        </div>

        <div className="hidden md:block">
          {items.map((p) => <ProjectCard key={p.id} p={p} flip={p.layout === 'media-right'} />)}
        </div>
      </div>
    </section>
  );
}
