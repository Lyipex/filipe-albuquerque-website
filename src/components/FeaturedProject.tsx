import ProjectCarousel, { type Project } from "./ProjectCarousel";
import styles from "./ProjectCarousel.module.css";

const projects: Project[] = [
  {
    code: "FA / 03",
    identification: "CONCEITO · EM PLANEJAMENTO",
    area: "Site de Arquitetura",
    type: "Site institucional e portfólio",
    phrase: "Um conceito para apresentar projetos de arquitetura e interiores, valorizar cada trabalho e facilitar o primeiro contato com futuros clientes.",
    concept: "architecture",
    referenceImage: {
      src: "/images/preview-arquitetura.jpg",
      alt: "Arquitetura residencial branca, fotografia de referência para o conceito do portfólio de arquitetura.",
    },
    credit: {
      name: "Dmitriy Frantsev / Unsplash",
      url: "https://unsplash.com/photos/white-concrete-house-RjchshCSDGU",
    },
  },
  {
    code: "FA / 01",
    identification: "SITE EM DESENVOLVIMENTO",
    area: "Joyce Machado × Efeito Cazu",
    type: "Dualidade Criativa",
    phrase: "Um site em desenvolvimento a partir do conceito de Dualidade Criativa. Duas identidades em diálogo, em uma mesma experiência digital.",
    concept: "duality",
  },
  {
    code: "FA / 02",
    identification: "DEMONSTRATIVO · EM PLANEJAMENTO",
    area: "Loja Virtual Conceito",
    type: "Loja virtual",
    phrase: "Um estudo para explorar a apresentação de produtos, a organização do catálogo e a experiência de compra. Segmento e funcionalidades serão definidos no planejamento.",
    concept: "eyewear",
    referenceImage: {
      src: "/images/preview-oculos-kaboompics.jpg",
      alt: "Óculos sobre uma superfície bege, fotografia de referência para o conceito da loja virtual.",
    },
    credit: {
      name: "Kaboompics / Pexels",
      url: "https://www.pexels.com/photo/stylish-eyeglasses-placed-on-beige-surface-4226877/",
    },
  },
];

export default function FeaturedProject() {
  return (
    <section id="projetos" tabIndex={-1} aria-labelledby="projetos-title" className={`${styles.section} bg-paper px-gutter py-section text-ink`}>
      <div className="mx-auto max-w-editorial">
        <p data-motion="reveal" className="text-xs font-medium uppercase tracking-eyebrow text-moss">Projetos</p>
        <div data-motion="reveal" data-motion-delay="40" className="mt-5 grid gap-5 lg:grid-cols-2 lg:gap-editorial-gap">
          <h2 id="projetos-title" className="max-w-2xl text-section-title font-medium leading-display text-balance tracking-display">Projetos e ideias em desenvolvimento.</h2>
          <p className="max-w-[60ch] text-body leading-copy text-ink/80 lg:justify-self-end">Trabalhos em desenvolvimento e conceitos em planejamento. Explore a galeria para conhecer o momento e a direção de cada projeto.</p>
        </div>
        <ProjectCarousel projects={projects} />
      </div>
    </section>
  );
}
