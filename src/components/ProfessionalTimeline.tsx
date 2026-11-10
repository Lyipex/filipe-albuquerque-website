"use client";

import { useId, useRef, useState } from "react";
import styles from "./About.module.css";

const milestones = [
  { title: "Engenharia de Produção", text: "A formação em engenharia está na base do meu olhar para processos, planejamento e resolução de problemas." },
  { title: "Planejamento e operações", text: "A experiência com planejamento e gestão de projetos trouxe atenção às pessoas, às rotinas e à organização das informações." },
  { title: "Automações e dashboards", text: "Ferramentas digitais, automações e dashboards aproximam os dados do acompanhamento do trabalho e ajudam a organizar tarefas recorrentes." },
  { title: "Engenharia digital", text: "Hoje, aplico essa forma de pensar ao desenvolvimento de soluções digitais, começando pela compreensão do negócio e de quem vai usar cada ferramenta." },
];

export default function ProfessionalTimeline() {
  const [active, setActive] = useState(0);
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);
  const id = useId();
  return (
    <ol className={styles.timeline} aria-label="Marcos da trajetória profissional"
      onKeyDown={(event) => {
        if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
        const destinations: Record<string, number> = { ArrowDown: Math.min(active + 1, milestones.length - 1), ArrowUp: Math.max(active - 1, 0), Home: 0, End: milestones.length - 1 };
        if (!(event.key in destinations)) return;
        event.preventDefault();
        const next = destinations[event.key];
        setActive(next);
        buttons.current[next]?.focus({ preventScroll: true });
      }}>
      {milestones.map((milestone, index) => <li key={milestone.title} data-motion="reveal" className={styles.milestone} data-active={active === index}>
        <h3><button ref={(element) => { buttons.current[index] = element; }} id={`${id}-button-${index}`} type="button"
          aria-expanded={active === index} aria-controls={`${id}-detail-${index}`} onClick={() => setActive(index)}>
          {milestone.title}<span aria-hidden="true">{active === index ? "−" : "+"}</span>
        </button></h3>
        <div id={`${id}-detail-${index}`} className={styles.detail} data-active={active === index} aria-hidden={active !== index} inert={active !== index}>
          <p>{milestone.text}</p>
        </div>
      </li>)}
    </ol>
  );
}
