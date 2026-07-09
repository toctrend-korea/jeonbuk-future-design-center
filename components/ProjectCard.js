import Link from 'next/link';
import { ArrowRight, Building2 } from 'lucide-react';
import StatusBadge from './StatusBadge';

export default function ProjectCard({ project }) {
  return (
    <Link href={`/projects/${project.id}`} className="card group flex flex-col overflow-hidden">
      <div
        className={`relative flex h-36 items-center justify-center overflow-hidden bg-gradient-to-br ${project.theme}`}
      >
        {project.image ? (
          <img
            src={project.image}
            alt={project.title}
            className="absolute inset-0 h-full w-full object-cover"
          />
        ) : (
          <Building2 className="text-white/25" size={40} strokeWidth={1.5} />
        )}
        {project.image && <div className="absolute inset-0 bg-navy/20" />}
        <span className="absolute left-3 top-3 rounded-md bg-white/15 px-2 py-1 text-[11px] font-bold text-white backdrop-blur">
          {project.id}
        </span>
      </div>
      <div className="flex flex-1 flex-col gap-2 p-4">
        <h3 className="text-[15px] font-bold leading-snug text-navy group-hover:text-primary">
          {project.title}
        </h3>
        <div>
          <StatusBadge status={project.status} />
        </div>
        <span className="mt-auto inline-flex items-center gap-1 pt-1 text-[13px] font-semibold text-primary">
          자세히 보기 <ArrowRight size={14} />
        </span>
      </div>
    </Link>
  );
}
