import AreaChart from './AreaChart';
import JourneyChart from './JourneyChart';
import ProjectChart from './ProjectChart';
import SystemsCard from './SystemsCard';
import SceneDecorations from './SceneDecorations';
import FounderLink from './FounderLink';
import ExploreNavigation from './ExploreNavigation';
import s from './DashboardHero.module.css';
export default function DashboardHero() {
  return <section id="inicio" className={s.hero} aria-labelledby="dashboard-title" tabIndex={-1}>
    <div className={s.stage}>
      <SceneDecorations/>
      <div className={s.dashboard}>
        <div className={s.topbar}><span className={s.windowDots} aria-hidden="true"><i/><i/><i/></span><h1 id="dashboard-title">FILIPE ALBUQUERQUE | ENGENHARIA DIGITAL</h1></div>
        <div className={s.cards}><AreaChart/><JourneyChart/><SystemsCard/><ProjectChart/></div>
      </div>
      <FounderLink/>
    </div>
    <div className={s.guidance}>
      <svg className={s.mouse} width="26" height="37" viewBox="0 0 26 37" fill="none" aria-hidden="true"><rect x="2" y="2" width="22" height="33" rx="11" stroke="currentColor" strokeWidth="1.6"/><path d="M13 2v13" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/></svg>
      <p>Interaja com o gráfico e explore as seções.</p>
      <ExploreNavigation/>
    </div>
  </section>;
}
