import type { ComponentType } from "react";

export type ProjectStatus = "In Development" | "Review" | "Approved" | "Published";

export interface ProjectDefinition {
  slug: string;
  title: string;
  description: string;
  status: ProjectStatus;
  lastUpdated: string;
  preview?: string;
}

export interface RegisteredProject extends ProjectDefinition {
  loadPage: () => Promise<{ default: ComponentType }>;
}

// Add project metadata here and its page at src/projects/<slug>/ProjectPage.tsx.
// import.meta.glob keeps each project's code in its own lazy-loaded bundle.
const pages = import.meta.glob<{ default: ComponentType }>("./*/ProjectPage.tsx");

const definitions: ProjectDefinition[] = [];

export const projectCatalog: RegisteredProject[] = definitions.flatMap((project) => {
  const modulePath = `./${project.slug}/ProjectPage.tsx`;
  if (!Object.hasOwn(pages, modulePath)) return [];
  return [{ ...project, loadPage: pages[modulePath] }];
});

export function getProject(slug: string | undefined) {
  return projectCatalog.find((project) => project.slug === slug);
}
