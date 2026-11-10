import DashboardHero from '@/components/dashboard/DashboardHero';
import MotionLayer from '@/components/MotionLayer';
import FeaturedProject from '@/components/FeaturedProject';
import About from '@/components/About';
import Services from '@/components/Services';
import ServiceMotion from '@/components/ServiceMotion';
import ContactCTA from '@/components/ContactCTA';

export default function Home() {
  return (
    <>
      <a
        href="#conteudo"
        className="sr-only focus:not-sr-only focus:fixed focus:left-6 focus:top-4 focus:z-[60] focus:bg-paper focus:px-4 focus:py-3 focus:text-ink"
      >
        Pular para o conteúdo
      </a>

      <main id="conteudo" tabIndex={-1}>
        <DashboardHero />
        <FeaturedProject />
        <Services />
        <About />
      </main>
      <ContactCTA />
      <MotionLayer />
      <ServiceMotion />
    </>
  );
}