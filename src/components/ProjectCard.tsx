import { ArrowUpRight } from "lucide-react";
import type { Project } from "../types";

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project: p }: ProjectCardProps) {
  return (
    <article className="project-card" data-no={p.no}>
      <div className="project-top"><span>{p.no} / {p.category}</span></div>
      <h3>{p.title}</h3><p>{p.description}</p>
      <div className="tags">{p.tags.map(t => <span key={t}>{t}</span>)}</div>
      <div className="outcome">{p.outcome}</div>
      <div className="repo-actions"><a className="repo-btn" href={p.link} target="_blank" rel="noreferrer">View repository <ArrowUpRight size={14}/></a>{p.live && <a className="repo-btn" href={p.live} target="_blank" rel="noreferrer">Live demo <ArrowUpRight size={14}/></a>}</div>
    </article>
  );
}
