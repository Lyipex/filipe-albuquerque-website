import styles from "./Authorial.module.css";

const steps = [
  {
    number: "01",
    title: "Conversa",
    description:
      "Entendo seu negócio, seus objetivos e o que você precisa.",
    delivery: "direcionamento inicial do projeto",
  },
  {
    number: "02",
    title: "Planejamento",
    description:
      "Organizo a estrutura do site, os conteúdos necessários e as prioridades do projeto.",
    delivery: "estrutura e escopo definidos",
  },
  {
    number: "03",
    title: "Design",
    description:
      "Defino a direção visual e organizo as informações para que o site seja claro e fácil de navegar.",
    delivery: "direção visual para aprovação",
  },
  {
    number: "04",
    title: "Desenvolvimento",
    description:
      "Transformo o planejamento em um site responsivo, funcional e preparado para diferentes dispositivos.",
    delivery: "site desenvolvido para revisão",
  },
  {
    number: "05",
    title: "Publicação",
    description:
      "Faço os ajustes finais e preparo o projeto para entrar no ar.",
    delivery: "site publicado",
  },
];

export default function Process() {
  const groups = [steps.slice(0, 1), steps.slice(1, 2), steps.slice(2, 3), steps.slice(3)];

  return (
    <section id="processo" tabIndex={-1} aria-labelledby="processo-title" className="bg-paper px-gutter py-section text-ink">
      <div className="mx-auto max-w-editorial border-t border-rule pt-6">
        <p data-motion="reveal" className="text-sm font-medium text-moss">Nº 04 — Processo</p>
        <div data-motion="reveal" className={styles.processIntro}>
          <h2 id="processo-title" className="text-section-title font-medium leading-display tracking-display text-balance">
            Do primeiro contato ao <span className="font-editorial font-normal">site publicado.</span>
          </h2>
          <p className="max-w-[60ch] text-body leading-copy text-ink/80">
            Um processo claro para você saber o que estamos fazendo, o que acontece em seguida e o que precisa ser aprovado em cada etapa.
          </p>
        </div>
        <ol className={styles.steps}>
          {groups.map((group, index) => (
            <li key={group[0].number} data-motion="reveal" className={styles.step}>
              <span aria-hidden="true" className={styles.stepNumber}>0{index + 1}</span>
              <div className={styles.stepBody}>
                {group.map((step) => (
                  <div key={step.number}>
                    <h3 className="text-xl font-medium tracking-title">{step.title}</h3>
                    <p className="mt-3 max-w-[48ch] text-body leading-7 text-ink/80">{step.description}</p>
                    <p className="mt-4 text-sm leading-6"><span className="text-moss">Você recebe</span><br />{step.delivery}</p>
                  </div>
                ))}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
