import { BrowserRouter, Link, Route, Routes } from "react-router-dom";
import ProjectCard from "./components/ProjectCard";
import ProjectRoute from "./projects/ProjectRoute";
import { projectCatalog } from "./projects/catalog";
import styles from "./App.module.css";

function Header() {
  return (
    <header className={styles.header}>
      <Link aria-label="Creative Development Stand home" className={styles.brand} to="/">
        <span className={styles.brandMark} aria-hidden="true">C<span>·</span>D</span>
        <span className={styles.brandName}>CREATIVE<br />DEVELOPMENT STAND</span>
      </Link>
      <nav aria-label="Main navigation" className={styles.nav}>
        <a className={styles.navLink} href="/#projects">PROJECTS <span>{String(projectCatalog.length).padStart(2, "0")}</span></a>
        <span className={styles.navDivider} aria-hidden="true" />
        <span className={styles.status}><i /> WORKSPACE READY</span>
      </nav>
    </header>
  );
}

function Footer() {
  return (
    <footer className={styles.footer}>
      <span>AN OPEN SPACE FOR IDEAS IN MOTION</span>
      <span>BUILT FOR WHAT’S NEXT <b>↗</b></span>
    </footer>
  );
}

function HomePage() {
  return (
    <>
      <section className={styles.hero} aria-labelledby="page-title">
        <div className={styles.heroCopy}>
          <p className={styles.eyebrow}><span>01</span> DESIGN / MOTION / DEVELOPMENT</p>
          <h1 id="page-title">CREATIVE<br /><span>DEVELOPMENT</span><br />STAND<span className={styles.titleDot}>.</span></h1>
          <div className={styles.heroBottom}>
            <p>A considered space to shape, test<br />and bring digital ideas to life.</p>
            <a className={styles.scrollLink} href="#projects"><span>EXPLORE PROJECTS</span><b>↓</b></a>
          </div>
        </div>
        <div className={styles.heroArt} aria-hidden="true">
          <div className={styles.artHalo} />
          <div className={`${styles.artRing} ${styles.artRingOuter}`} />
          <div className={`${styles.artRing} ${styles.artRingMiddle}`} />
          <div className={`${styles.artRing} ${styles.artRingInner}`} />
          <div className={styles.artCore} />
          <div className={styles.artAxis} />
          <span className={styles.artLabel}>CDS—001<br />DIGITAL ENVIRONMENT</span>
          <span className={styles.artCoordinate}>55°45′ N<br />37°37′ E</span>
        </div>
      </section>

      <section className={styles.projects} id="projects" aria-labelledby="projects-title">
        <div className={styles.sectionHeading}>
          <div>
            <p className={styles.eyebrow}><span>02</span> THE WORKSPACE</p>
            <h2 id="projects-title">Projects<span>.</span></h2>
          </div>
          <p className={styles.sectionNote}>A living index of ideas,<br />experiments and finished work.</p>
        </div>

        {projectCatalog.length > 0 ? (
          <div className={styles.projectGrid}>
            {projectCatalog.map((project) => <ProjectCard key={project.slug} project={project} />)}
          </div>
        ) : (
          <div className={styles.emptyState}>
            <div className={styles.emptyOrbit} aria-hidden="true"><span /><i /></div>
            <p className={styles.emptyTitle}>NO PROJECTS YET</p>
            <p className={styles.emptyCopy}>The first canvas is waiting.<br />Your next idea starts here.</p>
            <span className={styles.emptyIndex}>001 <i /> READY TO BEGIN</span>
          </div>
        )}
      </section>
    </>
  );
}

function StandLayout() {
  return (
    <div className={styles.page}>
      <Header />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/projects/:slug" element={<ProjectRoute />} />
        <Route path="*" element={<main className={styles.notFound}><p className={styles.eyebrow}>404 / NOT FOUND</p><h1>THIS PAGE<br />ISN’T HERE<span>.</span></h1><Link to="/">← BACK TO THE STAND</Link></main>} />
      </Routes>
      <Footer />
    </div>
  );
}

export default function App() {
  return <BrowserRouter><StandLayout /></BrowserRouter>;
}
