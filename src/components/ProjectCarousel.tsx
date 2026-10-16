import styles from "./Authorial.module.css";
import ActionLink from "./ActionLink";
import Image from "next/image";

export type Project = {
  code: string;
  area: string;
  type: string;
  phrase: string;
  image?: { src: string; alt: string };
  url?: string;
};

// Keeps the existing data contract; optional assets/links support future expansion.
export default function ProjectGallery({ projects }: { projects: readonly Project[] }) {
  return (
    <div className={styles.projects}>
      {projects.slice(0, 3).map((project, index) => (
        <article key={project.code} data-project-id={project.code} className={styles.project}>
          <div className={styles.projectVisual}>
            {project.image ? (
              <Image src={project.image.src} alt={project.image.alt} fill sizes={index === 0 ? "(min-width: 768px) 55vw, 100vw" : "(min-width: 768px) 35vw, 100vw"} className="object-cover" />
            ) : (
              <div className="px-5 text-center text-moss">
                <span aria-hidden="true" className={styles.projectCode}>{project.code}</span>
                <p className="mt-3 text-xs">Projeto conceito · sem imagem disponível</p>
              </div>
            )}
          </div>
          <div className={styles.projectCopy}>
          <p className="mt-4 text-xs font-medium uppercase tracking-label text-moss">Projeto conceito</p>
          <h3 className={styles.projectTitle}>{project.area}</h3>
          <p className="mt-2 text-sm text-ink/80">{project.type}</p>
          <p className="mt-3 text-sm leading-6 text-ink/80">{project.phrase}</p>
          {project.url && <ActionLink href={project.url} target="_blank" rel="noopener noreferrer" variant="secondary" className="mt-3" aria-label={`Ver projeto ${project.area} (abre em nova aba)`}>Ver projeto <span aria-hidden="true">↗</span></ActionLink>}
          </div>
        </article>
      ))}
    </div>
  );
}
