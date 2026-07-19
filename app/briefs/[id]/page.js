import Link from 'next/link';
import { notFound } from 'next/navigation';
import { FileText, FileDown } from 'lucide-react';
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

          {brief.vision && (
            <div className="mt-8 rounded-xl border border-slate-100 bg-surface px-5 py-4">
              <p className="text-[11px] font-bold text-primary">연구 비전</p>
              <p className="mt-1.5 text-[13.5px] font-semibold leading-relaxed text-navy">
                “{brief.vision}”
              </p>
              {brief.keywords?.length > 0 && (
                <div className="mt-3 flex flex-wrap gap-2">
                  {brief.keywords.map((k) => (
                    <span
                      key={k}
                      className="rounded-full bg-white px-3 py-1 text-[11.5px] font-semibold text-slate-500"
                    >
                      #{k}
                    </span>
                  ))}
                </div>
              )}
            </div>
          )}

          {brief.background?.length > 0 && (
            <div className="mt-8">
              <h3 className="text-[15px] font-bold text-navy">현재 상황 및 배경</h3>
              <ul className="mt-3 space-y-1.5">
                {brief.background.map((b, i) => (
                  <li key={i} className="text-[13px] leading-relaxed text-slate-600">
                    · {b}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {brief.keyQuestions?.length > 0 && (
            <div className="mt-8">
              <h3 className="text-[15px] font-bold text-navy">핵심 연구 질문</h3>
              <ul className="mt-3 space-y-1.5">
                {brief.keyQuestions.map((q, i) => (
                  <li key={i} className="text-[13px] leading-relaxed text-slate-600">
                    Q{i + 1}. {q}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {brief.effects?.length > 0 && (
            <div className="mt-8">
              <h3 className="text-[15px] font-bold text-navy">기대 효과</h3>
              <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                {brief.effects.map((e, i) => (
                  <li
                    key={i}
                    className="rounded-lg bg-surface px-3 py-2.5 text-[13px] text-slate-600"
                  >
                    {e}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {brief.gallery?.length > 0 && (
            <div className="mt-10">
              <h3 className="text-[15px] font-bold text-navy">자료 이미지</h3>
              <div className="mt-4 grid gap-4 sm:grid-cols-3">
                {brief.gallery.map((g) => (
                  <a
                    key={g.label}
                    href={g.src}
                    target="_blank"
                    rel="noreferrer"
                    className="card block overflow-hidden"
                  >
                    <img src={g.src} alt={g.label} className="h-36 w-full object-cover object-top" />
                    <p className="px-3 py-2 text-[12.5px] font-semibold text-slate-500">{g.label}</p>
                  </a>
                ))}
              </div>
            </div>
          )}

          {brief.hwp && (
            <div className="mt-10">
              <h3 className="text-[15px] font-bold text-navy">관련자료</h3>
              <ul className="mt-4 divide-y divide-slate-100 rounded-xl border border-slate-100">
                <li className="flex items-center justify-between gap-3 px-4 py-3.5">
                  <span className="text-[13.5px] text-navy">{brief.hwp.name}</span>
                  <a
                    href={brief.hwp.path}
                    download
                    className="flex h-8 w-8 items-center justify-center rounded-md text-slate-400 hover:bg-surface hover:text-primary"
                  >
                    <FileDown size={16} />
                  </a>
                </li>
              </ul>
            </div>
          )}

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
