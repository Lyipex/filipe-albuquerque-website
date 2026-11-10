"use client";

import { useId, useRef, useState } from "react";
import ActionLink from "./ActionLink";
import styles from "./Services.module.css";

const services = [
  {
    title: "Desenvolvimento Web", headline: "Um espaço claro para o seu negócio.",
    explanation: "Sites e páginas que apresentam seu trabalho e facilitam o contato.",
    problem: "Seu cliente precisa entender o que você oferece e encontrar o próximo passo, inclusive no celular.",
    deliveries: ["Sites institucionais e portfólios", "Landing pages para serviços e campanhas", "Redesign e melhorias de navegação"],
    flow: ["Conteúdo", "Navegação", "Contato"],
  },
  {
    title: "Sistemas", headline: "Informação organizada. Trabalho mais simples.",
    explanation: "Ferramentas digitais desenhadas em torno de uma rotina específica.",
    problem: "Quando informações ficam dispersas, acompanhar solicitações e tarefas exige trabalho extra.",
    deliveries: ["Formulários e registros organizados", "Painéis para acompanhar solicitações", "Ferramentas internas conforme análise técnica"],
    flow: ["Registro", "Organização", "Acompanhamento"],
  },
  {
    title: "Automação", headline: "Menos repetição na rotina.",
    explanation: "Fluxos que conectam etapas e reduzem tarefas manuais recorrentes.",
    problem: "Copiar dados entre ferramentas e repetir conferências consome tempo e abre espaço para erros.",
    deliveries: ["Organização e tratamento de planilhas", "Fluxos e integrações entre ferramentas", "Assistentes para o primeiro atendimento"],
    flow: ["Entrada", "Processamento", "Encaminhamento"],
  },
  {
    title: "Dados", headline: "Uma leitura mais clara do que acontece.",
    explanation: "Organização de dados e visualizações para apoiar o acompanhamento do trabalho.",
    problem: "Dados espalhados em arquivos dificultam comparar períodos e identificar o que precisa de atenção.",
    deliveries: ["Consolidação e organização de bases", "Relatórios e dashboards", "Indicadores definidos com o negócio"],
    flow: ["Dados", "Leitura", "Decisão"],
  },
];

export default function Services() {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const id = useId();
  return (
    <section id="servicos" tabIndex={-1} aria-labelledby="servicos-title" className="bg-paper px-gutter py-section text-ink">
      {['landing-pages', 'sites-institucionais', 'redesign', 'chatbots'].map((anchor) => <span key={anchor} id={anchor} aria-hidden="true" className={styles.legacyAnchor} />)}
      <div className="mx-auto max-w-editorial">
        <p data-motion="reveal" className="text-xs font-medium uppercase tracking-eyebrow text-moss">Serviços</p>
        <h2 id="servicos-title" data-motion="reveal" className="mt-5 max-w-2xl text-section-title font-medium leading-display tracking-display">Soluções que partem do problema.</h2>
        <div data-motion="reveal" className={styles.experience}>
          <div className={styles.tabs} role="tablist" aria-label="Áreas de atuação"
            onKeyDown={(event) => {
              const destinations: Record<string, number> = { ArrowRight: (active + 1) % services.length, ArrowLeft: (active - 1 + services.length) % services.length, Home: 0, End: services.length - 1 };
              if (event.altKey || event.ctrlKey || event.metaKey || !(event.key in destinations)) return;
              event.preventDefault();
              const next = destinations[event.key];
              setActive(next);
              tabs.current[next]?.focus();
            }}>
            {services.map((service, index) => <button key={service.title} ref={(element) => { tabs.current[index] = element; }}
              id={`${id}-tab-${index}`} type="button" role="tab" aria-selected={active === index} aria-controls={`${id}-panel-${index}`}
              tabIndex={active === index ? 0 : -1} onClick={() => setActive(index)}>{service.title}<span aria-hidden="true">↗</span></button>)}
          </div>
          <div className={styles.panels}>
            {services.map((service, index) => <div key={service.title} id={`${id}-panel-${index}`} role="tabpanel" aria-labelledby={`${id}-tab-${index}`}
              tabIndex={active === index ? 0 : -1} aria-hidden={active !== index} inert={active !== index} className={styles.panel} data-active={active === index}>
              <div>
                <p className={styles.label}>O que é</p>
                <h3 className={styles.headline}>{service.headline}</h3>
                <p className={styles.copy}>{service.explanation}</p>
                <ol className={styles.flow} aria-label={`Aplicação de ${service.title}`}>{service.flow.map((step) => <li key={step}>{step}</li>)}</ol>
              </div>
              <div className={styles.details}>
                <p className={styles.label}>O problema</p><p className={styles.copy}>{service.problem}</p>
                <p className={`${styles.label} ${styles.deliveriesLabel}`}>Entregas possíveis</p>
                <ul className={styles.deliveries}>{service.deliveries.map((delivery) => <li key={delivery}>{delivery}</li>)}</ul>
              </div>
            </div>)}
          </div>
        </div>
        <div className={styles.contact}><p>O escopo e a viabilidade de cada solução são definidos após uma conversa e análise técnica.</p><ActionLink href="#contato" variant="secondary">Vamos conversar <span aria-hidden="true">↗</span></ActionLink></div>
      </div>
    </section>
  );
}
