import styles from "./Authorial.module.css";

const services = [
  ["Landing pages", "Uma oferta, uma página, um próximo passo claro."],
  ["Sites institucionais", "Seu negócio e seus serviços bem apresentados."],
  ["Redesign e melhorias", "Mais clareza, usabilidade e responsividade para seu site."],
];

export default function Services() {
  return (
    <ul id="servicos" aria-label="Serviços" className="mt-6 border-t border-rule">
      {services.map(([title, description], index) => (
        <li key={title} className={styles.service}>
          <svg className={styles.serviceDrawing} viewBox="0 0 112 88" fill="none" aria-hidden="true">
            <g stroke="currentColor" strokeWidth="1.2">
              <rect x="5" y="8" width="102" height="72" rx="2" />
              <path d="M5 21h102M12 15h3m4 0h3m4 0h3" />
              {index === 0 && <><path d="M15 34h44m-44 7h32m-32 7h38" /><rect x="72" y="32" width="25" height="26" /><rect x="15" y="59" width="31" height="11" fill="currentColor" fillOpacity=".15" /></>}
              {index === 1 && <><path d="M15 32h82M15 39h50" /><rect x="15" y="49" width="22" height="21" /><rect x="45" y="49" width="22" height="21" /><rect x="75" y="49" width="22" height="21" /></>}
              {index === 2 && <><path d="M16 34h43m-43 9h30m-30 9h38M16 66h30m-5-5 5 5-5 5" /><rect x="69" y="31" width="26" height="41" rx="2" /><path d="M75 39h14m-14 7h14m-14 7h9M79 65h6" /></>}
            </g>
          </svg>
          <div>
            <p aria-hidden="true" className="mb-1 text-xs tabular-nums text-moss">0{index + 1}</p>
            <h3 className="text-lg font-medium">{title}</h3>
            <p className="mt-1 text-sm leading-6 text-ink/80">{description}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}
