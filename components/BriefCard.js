import Link from 'next/link';
import { FileText } from 'lucide-react';

export default function BriefCard({ brief }) {
  return (
    <Link href={`/briefs/${brief.id}`} className="card group flex flex-col overflow-hidden">
      <div
        className={`relative flex h-32 items-center justify-center overflow-hidden bg-gradient-to-br ${brief.theme}`}
      >
        {brief.image ? (
          <img
            src={brief.image}
            alt={brief.title}
            className="absolute inset-0 h-full w-full object-cover"
          />
        ) : (
          <FileText className="text-white/25" size={34} strokeWidth={1.5} />
        )}
        {brief.image && <div className="absolute inset-0 bg-navy/20" />}
        <span className="absolute left-3 top-3 rounded-md bg-white/15 px-2 py-1 text-[11px] font-bold text-white backdrop-blur">
          {brief.id}
        </span>
      </div>
      <div className="flex flex-1 flex-col gap-1.5 p-4">
        <span className="text-[11px] font-bold text-primary">{brief.category}</span>
        <h3 className="text-[14px] font-bold leading-snug text-navy group-hover:text-primary">
          {brief.title}
        </h3>
        <span className="mt-auto pt-1 text-[12px] text-slate-400">{brief.date}</span>
      </div>
    </Link>
  );
}
