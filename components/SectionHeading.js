import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export default function SectionHeading({ eyebrow, title, href, hrefLabel = '전체보기' }) {
  return (
    <div className="mb-7 flex items-end justify-between">
      <div>
        {eyebrow && <p className="eyebrow mb-1.5">{eyebrow}</p>}
        <h2 className="text-2xl font-bold text-navy md:text-[26px]">{title}</h2>
      </div>
      {href && (
        <Link
          href={href}
          className="hidden shrink-0 items-center gap-1 text-[13px] font-semibold text-slate-500 hover:text-primary sm:flex"
        >
          {hrefLabel} <ArrowRight size={14} />
        </Link>
      )}
    </div>
  );
}
