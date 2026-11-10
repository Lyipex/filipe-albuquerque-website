import Image from 'next/image';
import s from './DashboardHero.module.css';
export default function SceneDecorations() {
  return <div aria-hidden="true" className={s.decorations}>
    <span className={s.plant}><Image src="/images/dashboard/decorations.webp" alt="" width={1774} height={887} sizes="95vw" priority/></span>
    <div className={s.floorPie}><span/><span/><span/><span/></div>
    <div className={s.pillars}><i/><i/><i/></div>
    <span className={s.smallSphere}/><span className={s.largeSphere}/>
  </div>;
}
