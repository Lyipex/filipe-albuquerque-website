import s from './DashboardHero.module.css';
export default function ExploreNavigation() {
  return <details className={s.explore}>
    <summary>Explorar por texto <span aria-hidden="true">+</span></summary>
    <nav aria-label="Explorar o portfólio">{[
      ['#projetos', 'Projetos'], ['#servicos', 'Serviços atuais'], ['#sobre', 'Sobre Filipe'], ['#contato', 'Contato'], ['/privacidade', 'Privacidade'],
    ].map(([href,label]) => <a key={href} href={href}>{label}<span aria-hidden="true">↗</span></a>)}</nav>
  </details>;
}
