import DashboardIcon from './DashboardIcon';
import s from './DashboardHero.module.css';
const systems = [
  { icon: 'web', title: 'Interfaces para a web', subtitle: 'Conheça os serviços atuais', href: '#servicos' },
  { icon: 'app', title: 'Ferramentas digitais', subtitle: 'Minha experiência com processos', href: '#sobre' },
  { icon: 'bars', title: 'Ideias em desenvolvimento', subtitle: 'Explore as prévias de projetos', href: '#projetos' },
];
export default function SystemsCard() {
  return <section className={`${s.card} ${s.systemsCard}`} aria-labelledby="systems-title">
    <h2 id="systems-title" className={s.srOnly}>Sistemas e interfaces</h2>
    <ul>{systems.map(row => <li key={row.title}><a href={row.href} className={s.systemRow}>
      <span className={s.systemIcon}><DashboardIcon name={row.icon}/></span><span className={s.systemDot} aria-hidden="true"/><span className={s.systemText}><span>{row.title}</span><small>{row.subtitle}</small></span><span className={s.rowArrow} aria-hidden="true">↗</span>
    </a></li>)}</ul>
  </section>;
}
