import Link from 'next/link';
import { notFound } from 'next/navigation';
import { FileText } from 'lucide-react';
import { getBriefById, briefs } from '@/data/briefs';

export function generateStaticParams() {
  return briefs.map((b) => ({ id: b.id }));
}

export function generateMetadata({ params }) {
  const brief = getBriefById(params.id?.toUpperCase());
  return { title: brief ? `${brief.title} | 전북미래설계센터` : '브리프' };
}

export default function BriefDetailPage({ params }) {
  const brief = getBriefById(params.id?.toUpperCase());
  if (!brief) return notFound();

  return (
    <>
      <div className={`relative overflow-hidden bg-gradient-to-br ${brief.theme} text-white`}>
        {brief.image && (
          <>
            <img
              src={brief.image}
              alt={brief.title}
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-navy/70" />
          </>
        )}
        <div className="container-page relative py-12 md:py-16">
          <div className="flex items-center gap-2 text-[13px] font-bold text-cyan">
            <Link href="/briefs" className="hover:underline">
              브리프(B)
            </Link>
            <span>/</span>
            <span>{brief.id}</span>
          </div>
          <h1 className="mt-3 flex flex-wrap items-center gap-3 text-3xl font-bold md:text-4xl">
            <FileText className="text-white/40" size={30} />
            {brief.title}
          </h1>
          <div className="mt-4 flex items-center gap-3 text-[13px] text-white/70">
            <span className="rounded-full bg-white/15 px-3 py-1 font-semibold">{brief.category}</span>
            <span>{brief.date}</span>
          </div>
        </div>
      </div>

      <section className="section-py bg-white">
        <div className="container-page max-w-2xl">
          <p className="text-[15px] font-semibold text-navy">{brief.summary}</p>
          <p className="mt-5 text-[14px] leading-loose text-slate-600">{brief.body}</p>

          <div className="mt-10 flex flex-wrap gap-3">
            {briefs
              .filter((b) => b.id !== brief.id)
              .slice(0, 3)
              .map((b) => (
                <Link
                  key={b.id}
                  href={`/briefs/${b.id}`}
                  className="rounded-lg border border-slate-200 px-4 py-2.5 text-[13px] font-semibold text-navy hover:border-primary hover:text-primary"
                >
                  {b.id} {b.title}
                </Link>
              ))}
          </div>
        </div>
      </section>
    </>
  );
}
