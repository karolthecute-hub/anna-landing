import { Link } from "react-router-dom";
import type { ProjectDefinition } from "../projects/catalog";
import styles from "./ProjectCard.module.css";

export default function ProjectCard({ project }: { project: ProjectDefinition }) {
  return (
    <article className={styles.card}>
      <Link className={styles.link} to={`/projects/${project.slug}`} aria-label={`Open ${project.title}`}>
        <div className={styles.preview}>
          {project.preview ? <img src={project.preview} alt="" loading="lazy" /> : <span className={styles.previewMark}>CD<span>·</span>S</span>}
          <span className={styles.open}>↗</span>
        </div>
        <div className={styles.details}>
          <div><h3>{project.title}</h3><p>{project.description}</p></div>
          <div className={styles.meta}><span className={styles.status}><i />{project.status}</span><time>{project.lastUpdated}</time></div>
        </div>
      </Link>
    </article>
  );
}
