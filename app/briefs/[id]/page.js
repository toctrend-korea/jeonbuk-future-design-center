'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { notFound, useParams } from 'next/navigation';
import { FileText, FileDown } from 'lucide-react';
import { getBriefById, briefs as initialBriefs } from '@/data/briefs';

export default function BriefDetailPage() {
  const params = useParams();
  const initialData = getBriefById(params.id?.toUpperCase());
  const [brief, setBrief] = useState(initialData);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('admin_data_briefs');
      if (saved) {
        try {
          const list = JSON.parse(saved);
          const found = list.find((b) => b.id?.toUpperCase() === params.id?.toUpperCase());
          if (found) setBrief(found);
        } catch (e) {}
      }
    }
  }, [params.id]);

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
        <div className="container-page max-w-3xl space-y-10">
          <div>
            <h2 className="text-lg font-bold text-navy">개요</h2>
            <p className="mt-3 text-[14px] leading-relaxed text-slate-600">{brief.summary}</p>
            {brief.body && (
              <p className="mt-4 text-[13.5px] leading-relaxed text-slate-500">{brief.body}</p>
            )}
            {brief.keywords?.length > 0 && (
              <div className="mt-5 flex flex-wrap gap-2">
                {brief.keywords.map((k) => (
                  <span
                    key={k}
                    className="rounded-full bg-surface px-3 py-1 text-[12px] font-semibold text-slate-500"
                  >
                    #{k}
                  </span>
                ))}
              </div>
            )}
          </div>

          {brief.vision && (
            <div className="rounded-xl border border-primary/20 bg-primary/5 p-6">
              <h3 className="text-[13px] font-bold uppercase tracking-wider text-primary">
                추진 비전
              </h3>
              <p className="mt-2 text-[15px] font-bold text-navy">{brief.vision}</p>
            </div>
          )}

          {brief.background?.length > 0 && (
            <div>
              <h3 className="text-[15px] font-bold text-navy">정책 배경 및 현황 한계</h3>
              <ul className="mt-3 space-y-2">
                {brief.background.map((bg, i) => (
                  <li key={i} className="text-[13px] leading-relaxed text-slate-600">
                    · {bg}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {brief.keyQuestions?.length > 0 && (
            <div>
              <h3 className="text-[15px] font-bold text-navy">핵심 질문 및 쟁점</h3>
              <ol className="mt-3 space-y-2.5">
                {brief.keyQuestions.map((q, i) => (
                  <li key={i} className="flex gap-2.5 text-[13px] leading-relaxed text-slate-600">
                    <span className="shrink-0 font-bold text-primary">{i + 1}.</span>
                    <span>{q}</span>
                  </li>
                ))}
              </ol>
            </div>
          )}

          {brief.effects?.length > 0 && (
            <div>
              <h3 className="text-[15px] font-bold text-navy">기대 효과</h3>
              <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                {brief.effects.map((ef, i) => (
                  <li
                    key={i}
                    className="rounded-lg bg-surface px-3 py-2.5 text-[13px] text-slate-600"
                  >
                    · {ef}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {brief.gallery?.length > 0 && (
            <div>
              <h3 className="text-[15px] font-bold text-navy">자료 이미지</h3>
              <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {brief.gallery.map((g) => (
                  <a
                    key={g.label}
                    href={g.src}
                    target="_blank"
                    rel="noreferrer"
                    className="card block overflow-hidden"
                  >
                    <img src={g.src} alt={g.label} className="h-44 w-full object-cover object-top" />
                    <p className="px-3 py-2 text-[12.5px] font-semibold text-slate-500">
                      {g.label}
                    </p>
                  </a>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
