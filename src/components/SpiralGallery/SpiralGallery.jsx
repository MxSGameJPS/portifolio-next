"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import styles from "./spiralGallery.module.css";

function wrap(value, length) {
  return ((value % length) + length) % length;
}

function offsetFrom(index, active, length) {
  const half = Math.floor(length / 2);
  return wrap(index - active + half, length) - half;
}

function getTimeline(trackElement, galleryElement, count) {
  if (!trackElement || !galleryElement) return null;

  const room = trackElement.offsetHeight - galleryElement.offsetHeight;
  if (room <= 0) return null;

  const top = Number.parseFloat(getComputedStyle(galleryElement).top);
  if (!Number.isFinite(top)) return null;

  return {
    progress: top - trackElement.getBoundingClientRect().top,
    room,
    interval: room / count,
  };
}

export default function SpiralGallery({ items, title, action, external = false }) {
  const headingId = useId();
  const track = useRef(null);
  const gallery = useRef(null);
  const drag = useRef(null);
  const [index, setIndex] = useState(0);
  const item = items[index];
  const count = items.length;

  useEffect(() => {
    if (count < 2) return;

    function onScroll() {
      const timeline = getTimeline(track.current, gallery.current, count);
      if (!timeline) return;

      const { progress, interval } = timeline;
      setIndex(Math.min(count - 1, Math.max(0, Math.floor(progress / interval))));
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    onScroll();
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [count]);

  function advance(direction) {
    const next = Math.min(count - 1, Math.max(0, index + direction));
    if (next === index) return;

    const timeline = getTimeline(track.current, gallery.current, count);
    if (timeline && timeline.progress >= -1 && timeline.progress < timeline.room) {
      const position = (next + 0.5) * timeline.interval;
      window.scrollBy({ top: position - timeline.progress, behavior: "instant" });
    }
    setIndex(next);
  }

  function onKeyDown(event) {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    event.preventDefault();
    advance(event.key === "ArrowLeft" ? -1 : 1);
  }

  function onPointerDown(event) {
    if (!event.isPrimary || event.button !== 0) return;
    drag.current = { pointer: event.pointerId, x: event.clientX, y: event.clientY };
    event.currentTarget.setPointerCapture(event.pointerId);
  }

  function onPointerUp(event) {
    const start = drag.current;
    if (!start || start.pointer !== event.pointerId) return;
    drag.current = null;
    const x = event.clientX - start.x;
    const y = event.clientY - start.y;
    if (Math.abs(x) >= 26 && Math.abs(x) > Math.abs(y)) advance(x < 0 ? 1 : -1);
  }

  return (
    <div ref={track} className={styles.track} data-pinned={count > 1 || undefined} style={{ "--slides": count }}>
      <section ref={gallery} className={styles.gallery} aria-labelledby={headingId} aria-roledescription="carrossel">
        <div
          className={styles.stage}
          onPointerDown={items.length > 1 ? onPointerDown : undefined}
          onPointerUp={onPointerUp}
          onLostPointerCapture={() => { drag.current = null; }}
          aria-hidden="true"
        >
          <div className={styles.scene}>
            {items.map((project, position) => {
              const offset = offsetFrom(position, index, items.length);
              if (Math.abs(offset) > 2) return null;
              return (
                <div key={project.id} className={styles.panel} data-offset={offset} data-tint={project.tint}>
                  {project.cover ? (
                    <Image
                      src={project.cover}
                      alt=""
                      fill
                      draggable={false}
                      sizes="(max-width: 760px) 84vw, (max-width: 1350px) 72vw, 960px"
                    />
                  ) : (
                    <div className={styles.concept}>
                    <span>{external ? "Prévia demonstrativa" : "Estudo de caso"}</span>
                      <strong>{project.name}</strong>
                      <span>{project.category}</span>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
          {count > 1 && (
            <p className={styles.gesture}>
              <span className={styles.scrollHint}>Role para percorrer · </span>Arraste para explorar
            </p>
          )}
        </div>

        <div className={styles.details}>
          <h3 id={headingId} className={styles.heading}>{title}</h3>
          <div className={styles.current} aria-live="polite" aria-atomic="true">
            <p className={styles.category}>{item.category}</p>
            <p className={styles.name}>{item.name}</p>
            {item.summary && <p className={styles.summary}>{item.summary}</p>}
            {item.tech?.length > 0 && (
              <ul className={styles.tech} aria-label="Tecnologias">
                {item.tech.map((tech) => <li key={tech}>{tech}</li>)}
              </ul>
            )}
            {items.length > 1 && <span className={styles.srOnly}>Item {index + 1} de {items.length}</span>}
          </div>
          <div className={styles.actions}>
            {external ? (
              <a className={styles.action} href={item.href} target="_blank" rel="noopener noreferrer" aria-label={`${action}: ${item.name} (nova aba)`}>
                {action} <span aria-hidden="true">↗</span>
              </a>
            ) : (
              <Link className={styles.action} href={item.href} prefetch={false} aria-label={`${action}: ${item.name}`}>
                {action} <span aria-hidden="true">↗</span>
              </Link>
            )}
            {items.length > 1 && (
              <div className={styles.controls} role="group" aria-label="Navegação da galeria" onKeyDown={onKeyDown}>
                <button type="button" onClick={() => advance(-1)} aria-label="Item anterior" aria-disabled={index === 0}>←</button>
                <span aria-hidden="true">{index + 1} / {items.length}</span>
                <button type="button" onClick={() => advance(1)} aria-label="Próximo item" aria-disabled={index === count - 1}>→</button>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
