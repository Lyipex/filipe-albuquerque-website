'use client';
import { useState } from 'react';
import { journeyMilestones } from '@/lib/portfolio';
import s from './DashboardHero.module.css';
export default function JourneyChart() {
  const [active, setActive] = useState<number | null>(null);
  return <section className={`${s.card} ${s.journeyCard}`} aria-labelledby="journey-title" onMouseLeave={() => setActive(null)}>
    <h2 id="journey-title" className={s.cardLabel}>Uma trajetória, várias conexões</h2>
    <svg viewBox="0 0 300 200" className={s.lineChart} aria-label="Engenharia, planejamento, processos e tecnologia. Percurso temático, sem escala temporal.">
      <defs><linearGradient id="line-fill" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#ba9980" stopOpacity=".08"/><stop offset="1" stopColor="#ba9980" stopOpacity=".2"/></linearGradient><filter id="point-shadow"><feDropShadow dx="1" dy="2" stdDeviation="2" floodOpacity=".22"/></filter></defs>
      <path d="M10 159 36 138 C65 170 77 100 112 91 S161 125 187 108 S235 57 264 34 L264 190 10 190Z" fill="url(#line-fill)"/>
      {journeyMilestones.map(p => <path key={p.label} d={`M${p.x} ${p.y + 12}V190`} stroke="#ad8b73" strokeWidth=".7" strokeDasharray="6 6"/>)}
      <path className={s.chartLine} d="M10 159 36 138 C65 170 77 100 112 91 S161 125 187 108 S235 57 264 34" fill="none" stroke="#4c4033" strokeWidth="5" strokeLinecap="round"/>
      <path d="M187 108Q225 85 264 34" fill="none" stroke="#a9876e" strokeWidth="4"/>
      {journeyMilestones.map((p, i) => <a key={p.label} href="#sobre" aria-label={`${p.label}: ${p.description} Conhecer Filipe.`} onMouseEnter={() => setActive(i)} onFocus={() => setActive(i)} onBlur={() => setActive(null)} className={s.linePoint} data-active={active === i || undefined}>
        <title>{p.description}</title><circle cx={p.x} cy={p.y} r="32" fill="transparent"/><circle className={s.point} cx={p.x} cy={p.y} r="11" fill={i === 3 ? '#f58a20' : i === 2 ? '#d9bda7' : '#514334'} stroke={i === 3 ? '#ffb45e' : '#8e7561'} strokeWidth="1.5"/>
      </a>)}
    </svg>
    <p className={s.cardHint}>{active === null ? 'Percurso temático · conheça minha história ↗' : journeyMilestones[active].description}</p>
  </section>;
}
