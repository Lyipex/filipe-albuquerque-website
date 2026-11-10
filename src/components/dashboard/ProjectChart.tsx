'use client';
import { useState } from 'react';
import { previewProjects } from '@/lib/portfolio';
import s from './DashboardHero.module.css';
export default function ProjectChart() {
  const [active, setActive] = useState<number | null>(null);
  return <section className={`${s.card} ${s.projectCard}`} aria-labelledby="projects-chart-title" onMouseLeave={() => setActive(null)}>
    <h2 id="projects-chart-title" className={s.cardLabel}>Projetos em construção</h2>
    <div className={s.bars}>{previewProjects.map((project, i) => <a href="#projetos" key={project.label} className={`${s.barLink} ${s[project.className]}`} onMouseEnter={() => setActive(i)} onFocus={() => setActive(i)} onBlur={() => setActive(null)} aria-label={`${project.label}. ${project.status}. Ver prévia, sem estudo de caso publicado.`} data-active={active === i || undefined}>
      <span className={s.bar} aria-hidden="true"/><span className={s.barName}>{project.label}</span>
    </a>)}</div>
    <p className={s.cardHint}>{active === null ? 'Duas prévias em planejamento · alturas ilustrativas ↗' : `${previewProjects[active].label} · ${previewProjects[active].status}`}</p>
  </section>;
}
