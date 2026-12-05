import { lazy, Suspense, type LazyExoticComponent, type ComponentType } from "react";
import { Link, useParams } from "react-router-dom";
import { getProject } from "./catalog";
import styles from "./ProjectRoute.module.css";

const lazyPages = new Map<string, LazyExoticComponent<ComponentType>>();

function getLazyPage(slug: string, loadPage: () => Promise<{ default: ComponentType }>) {
  let page = lazyPages.get(slug);
  if (!page) {
    page = lazy(loadPage);
    lazyPages.set(slug, page);
  }
  return page;
}

function MissingProject() {
  return (
    <main className={styles.route}>
      <p className={styles.eyebrow}>PROJECT / NOT REGISTERED</p>
      <h1>THE NEXT<br />IDEA GOES HERE<span>.</span></h1>
      <p className={styles.copy}>This route is ready. Register a project in the catalog to add its page.</p>
      <Link to="/#projects">← BACK TO PROJECTS</Link>
    </main>
  );
}

export default function ProjectRoute() {
  const { slug } = useParams();
  const project = getProject(slug);

  if (!project) return <MissingProject />;

  const ProjectPage = getLazyPage(project.slug, project.loadPage);
  return (
    <main className={styles.projectPage}>
      <div className={styles.projectTop}><Link to="/#projects">← PROJECTS</Link><span>{project.status}</span></div>
      <Suspense fallback={<div className={styles.loading}>LOADING PROJECT…</div>}>
        <ProjectPage />
      </Suspense>
    </main>
  );
}
