import Image from 'next/image';
import s from './DashboardHero.module.css';
export default function FounderLink() {
  return <a className={s.founder} href="#sobre" aria-label="Sobre Filipe Albuquerque">
    <span className={s.founderImage}><Image src="/images/dashboard/decorations.webp" alt="" width={1774} height={887} sizes="(max-width: 700px) 560px, 90vw" priority/></span>
    <span className={s.founderLabel}>Prazer, Filipe. <span aria-hidden="true">↗</span></span>
  </a>;
}
