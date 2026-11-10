import Portrait from "./Portrait";
import ProfessionalTimeline from "./ProfessionalTimeline";
import styles from "./About.module.css";

export default function About() {
  return (
    <section id="sobre" tabIndex={-1} aria-labelledby="sobre-title" className="bg-paper px-gutter py-section text-ink">
      <div className="mx-auto max-w-editorial">
        <p data-motion="reveal" className="text-xs font-medium uppercase tracking-eyebrow text-moss">Sobre</p>
        <div className={styles.layout}>
          <div data-motion="reveal" className={styles.portrait}><Portrait /></div>
          <div className={styles.narrative}>
            <h2 id="sobre-title" data-motion="reveal" className={styles.heading}>Da engenharia<br/>à tecnologia.</h2>
            <p data-motion="reveal" className={styles.intro}>Sou Filipe Albuquerque, engenheiro de produção e gestor de projetos. Levo o pensamento analítico e a experiência com processos para a criação de soluções digitais.</p>
            <ProfessionalTimeline />
          </div>
        </div>
      </div>
    </section>
  );
}
