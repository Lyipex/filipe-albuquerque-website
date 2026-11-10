"use client";

import { useId, useRef, useState } from "react";
import Image from "next/image";
import styles from "./ProjectCarousel.module.css";

type Capture = { src: string; alt: string; width?: number; height?: number };
export type Project = {
  code: string;
  identification: string;
  area: string;
  type: string;
  phrase: string;
  concept: "duality" | "eyewear" | "architecture";
  referenceImage?: Capture;
  image?: Capture;
  credit?: { name: string; url: string };
};

export default function ProjectCarousel({ projects }: { projects: readonly Project[] }) {
  const [active, setActive] = useState(0);
  const cardRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const touchStart = useRef<{ x: number; y: number } | null>(null);
  const suppressClickUntil = useRef(0);
  const id = useId();
  if (!projects.length) return null;

  function selectProject(index: number, focus = false) {
    const next = (index + projects.length) % projects.length;
    setActive(next);
    if (focus) cardRefs.current[next]?.focus({ preventScroll: true });
  }

  const selected = projects[active];

  return (
    <div data-motion="reveal" className={styles.carousel} role="region" aria-roledescription="carrossel" aria-label="Galeria de projetos"
      onKeyDown={(event) => {
        if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
        const destination: Record<string, number> = {
          ArrowLeft: active - 1, ArrowRight: active + 1, Home: 0, End: projects.length - 1,
        };
        if (event.key in destination) {
          event.preventDefault();
          selectProject(destination[event.key], true);
        }
      }}>
      <p id={`${id}-instructions`} className="sr-only">Selecione um cartão para destacá-lo. Use as setas esquerda e direita, Home e End, ou deslize horizontalmente. A rolagem vertical permanece livre.</p>
      <div className={styles.viewport} aria-describedby={`${id}-instructions`}
        onTouchStart={(event) => {
          suppressClickUntil.current = 0;
          const touch = event.touches[0];
          touchStart.current = event.touches.length === 1 ? { x: touch.clientX, y: touch.clientY } : null;
        }}
        onTouchMove={(event) => { if (event.touches.length !== 1) touchStart.current = null; }}
        onTouchCancel={() => { touchStart.current = null; }}
        onTouchEnd={(event) => {
          const start = touchStart.current;
          touchStart.current = null;
          if (!start || !event.changedTouches.length) return;
          const touch = event.changedTouches[0];
          const dx = touch.clientX - start.x;
          if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(touch.clientY - start.y) * 1.5) {
            suppressClickUntil.current = event.timeStamp + 450;
            selectProject(active + (dx < 0 ? 1 : -1));
          }
        }}
        onClickCapture={(event) => {
          // A swipe must not also select the card beneath the released finger.
          if (event.timeStamp < suppressClickUntil.current) {
            suppressClickUntil.current = 0;
            event.preventDefault();
            event.stopPropagation();
          }
        }}>
        <div id={`${id}-cards`} className={styles.cards} data-count={projects.length}>
          {projects.map((project, index) => {
            const rank = (index - active + projects.length) % projects.length;
            const image = project.image ?? project.referenceImage;
            return (
              <article key={project.code} className={styles.slide} data-rank={rank} data-theme={project.concept}>
                <button ref={(element) => { cardRefs.current[index] = element; }} type="button" className={styles.card}
                  aria-pressed={index === active} aria-labelledby={`${id}-title-${index}`} aria-describedby={`${id}-material-${index} ${id}-instructions`}
                  onFocus={() => selectProject(index)} onClick={() => selectProject(index)}>
                  {image ? <Image src={image.src} alt={image.alt} fill sizes="(max-width: 767px) 86vw, (min-width: 1440px) 660px, 54vw" className={styles.background} />
                    : <span className={styles.duality} aria-hidden="true">
                      <span className={styles.joyce} />
                      <span className={styles.cazu} />
                    </span>}
                  <span className={styles.shade} aria-hidden="true" />
                  <span className={styles.badge}>{project.concept === "duality" ? "Em desenvolvimento" : "Em planejamento"}</span>
                  <span className={styles.materialLabel}>{project.image ? "Captura do projeto" : project.referenceImage ? "Imagem de referência" : "Dualidade Criativa · conceito"}</span>
                </button>
                <h3 id={`${id}-title-${index}`} className={styles.cardTitle}>{project.area}</h3>
                <p id={`${id}-material-${index}`} className="sr-only">{project.identification}. {project.image ? "Captura do projeto em desenvolvimento." : project.referenceImage ? "Fotografia de referência, não é uma captura de site concluído." : "Composição tipográfica conceitual, não é uma captura do site."}</p>
              </article>
            );
          })}
        </div>
      </div>
      <div className={styles.navigation}>
        <p className={styles.credit}>{selected.credit ? <>Foto de referência: <a href={selected.credit.url} target="_blank" rel="noopener noreferrer">{selected.credit.name}<span className="sr-only"> (abre em nova aba)</span></a></> : "Composição tipográfica conceitual."}</p>
        <div className={styles.indicators} role="group" aria-label="Escolher projeto">
          {projects.map((project, index) => <button key={project.code} type="button" aria-label={`Destacar ${project.area}`} aria-pressed={index === active} aria-controls={`${id}-cards`} onClick={() => selectProject(index)}><span aria-hidden="true" /></button>)}
        </div>
        <p className="sr-only" role="status" aria-atomic="true">{active + 1} de {projects.length}: {selected.area}. {selected.identification}.</p>
      </div>
    </div>
  );
}
