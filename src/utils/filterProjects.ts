import type { Filter, Project } from "../types";

/** Filters projects by category and a free-text query (title, description, tags, category, outcome). */
export function filterProjects(projects: Project[], filter: Filter, query: string): Project[] {
  const q = query.trim().toLowerCase();
  return projects.filter(p => {
    const matchesCategory = filter === "ALL" || p.category === filter;
    if (!matchesCategory) return false;
    if (q === "") return true;
    const haystack = [p.title, p.description, p.category, p.outcome, ...p.tags].join(" ").toLowerCase();
    return haystack.includes(q);
  });
}
