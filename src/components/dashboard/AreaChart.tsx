'use client';
import { useState } from 'react';
import { portfolioAreas } from '@/lib/portfolio';
import DashboardIcon from './DashboardIcon';
import s from './DashboardHero.module.css';
const segments = [
  'M 172.9 57 A 76 76 0 0 1 112.8 174.9 L 107.4 143.4 A 44 44 0 0 0 142.2 75.1 Z',
  'M 100 23 A 76 76 0 0 1 168.9 67.9 L 139.9 81 A 44 44 0 0 0 100 55 Z',
  'M 25.2 98.9 A 76 76 0 0 1 96 23.1 L 97.7 55.1 A 44 44 0 0 0 56.7 99 Z',
  'M 108.8 175.5 A 76 76 0 0 1 24.1 102.9 L 56.1 101.7 A 44 44 0 0 0 105.1 143.7 Z',
];
export default function AreaChart() {
  const [active, setActive] = useState<number | null>(null);
  return <section className={`${s.card} ${s.areaCard}`} aria-labelledby="areas-title" onMouseLeave={() => setActive(null)}>
    <h2 id="areas-title" className={s.srOnly}>Áreas de atuação</h2>
    <div className={s.areaBody}>
      <svg className={s.donut} viewBox="0 0 200 200" aria-label="Áreas de atuação; proporções ilustrativas">
        <defs><filter id="clay-shadow" x="-30%" y="-30%" width="170%" height="170%"><feDropShadow dx="2" dy="4" stdDeviation="2" floodColor="#674b35" floodOpacity=".25"/></filter></defs>
        {portfolioAreas.map((area, i) => <a key={area.label} href="#servicos" aria-label={`${area.label}: ${area.note} Ver serviços atuais.`} onMouseEnter={() => setActive(i)} onFocus={() => setActive(i)} onBlur={() => setActive(null)} className={s.segment} data-active={active === i || undefined}>
          <title>{`${area.label} — ver serviços atuais`}</title><path d={segments[i]} fill={area.color} stroke="#f9ebdc" strokeWidth="1"/>
        </a>)}
        <circle cx="100" cy="99" r="43" fill="none" stroke="#a88a72" strokeOpacity=".15" strokeWidth="3"/>
      </svg>
      <ul className={s.legend}>{portfolioAreas.map((area, i) => <li key={area.label}><a href="#servicos" onMouseEnter={() => setActive(i)} onFocus={() => setActive(i)} onBlur={() => setActive(null)} data-active={active === i || undefined} aria-label={`${area.label}: ${area.note} Ver serviços atuais.`}>
        <span className={s.clayDot} style={{ background: area.color }} aria-hidden="true"/><DashboardIcon name={area.icon}/><span>{area.label}</span>
      </a></li>)}</ul>
    </div>
    <p className={s.cardHint}>{active === null ? 'Áreas de exploração · oferta atual focada em web ↗' : portfolioAreas[active].note}</p>
  </section>;
}
