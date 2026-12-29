import { ArrowUpRight } from "lucide-react";
import type { Project } from "../types";

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project: p }: ProjectCardProps) {
  return (
    <article className="project-card">
      <div className="project-top"><span>{p.no} / {p.category}</span><a href={p.link} target="_blank" rel="noreferrer" aria-label={`Open ${p.title} repository`}><ArrowUpRight/></a></div>
      <h3>{p.title}</h3><p>{p.description}</p>
      <div className="tags">{p.tags.map(t => <span key={t}>{t}</span>)}</div>
      <div className="outcome">{p.outcome}</div>
      <a className="repo-link" href={p.link} target="_blank" rel="noreferrer">VIEW REPOSITORY <ArrowUpRight size={14}/></a>{p.live && <a className="repo-link" href={p.live} target="_blank" rel="noreferrer">LIVE DEMO <ArrowUpRight size={14}/></a>}
    </article>
  );
}
