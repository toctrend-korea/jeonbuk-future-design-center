'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Landmark, Scale, Building2, Factory } from 'lucide-react';
import PageHero from '@/components/PageHero';
import { expertFields, advisoryProcess, advisoryResults as initialAdvisoryResults } from '@/data/experts';

const ICONS = { Landmark, Scale, Building2, Factory };

export default function ExpertsPage() {
  const [results, setResults] = useState(initialAdvisoryResults);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('admin_data_advisory_results');
      if (saved) {
        try {
          setResults(JSON.parse(saved));
        } catch (e) {}
      }
    }
  }, []);

  return (
    <>
      <PageHero
        eyebrow="Advisory"
        title="전문가 자문"
        desc="금융·법률·행정·산업 분야 전문가 풀을 통해 프로젝트의 리스크를 사전에 검토합니다."
      />

      {/* 전문가 소개 */}
      <section className="section-py bg-white">
        <div className="container-page">
          <h2 className="mb-6 text-lg font-bold text-navy">전문가 소개</h2>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {expertFields.map((f) => {
              const Icon = ICONS[f.icon] || Landmark;
              return (
                <div key={f.field} className="card p-6">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <Icon size={22} strokeWidth={1.75} />
                  </span>
                  <h3 className="mt-4 text-[15px] font-bold text-navy">{f.field} 자문위원</h3>
                  <p className="mt-1.5 text-[13px] leading-relaxed text-slate-500">{f.desc}</p>
                  <p className="mt-3 text-[12px] font-bold text-primary">{f.count}인 위촉</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 자문 프로세스 */}
      <section className="section-py bg-surface">
        <div className="container-page">
          <h2 className="mb-8 text-lg font-bold text-navy">자문 프로세스</h2>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {advisoryProcess.map((s, i) => (
              <div key={s.step} className="relative card p-6">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-navy text-[13px] font-bold text-white">
                  {s.step}
                </span>
                <h3 className="mt-4 text-[14.5px] font-bold text-navy">{s.title}</h3>
                <p className="mt-1.5 text-[13px] leading-relaxed text-slate-500">{s.desc}</p>
                {i < advisoryProcess.length - 1 && (
                  <span className="absolute -right-3 top-1/2 hidden -translate-y-1/2 text-slate-300 lg:block">
                    →
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 자문결과 */}
      <section className="section-py bg-white">
        <div className="container-page">
          <h2 className="mb-6 text-lg font-bold text-navy">자문결과</h2>
          <ul className="divide-y divide-slate-100 rounded-xl border border-slate-100">
            {results.map((r, idx) => (
              <li key={idx} className="flex flex-col gap-1 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <Link
                    href={`/projects/${r.project}`}
                    className="text-[14px] font-bold text-navy hover:text-primary"
                  >
                    <span className="mr-2 text-primary">{r.project}</span>
                    {r.title}
                  </Link>
                  <p className="mt-1 text-[13px] text-slate-500">{r.summary}</p>
                </div>
                <span className="shrink-0 text-[12px] text-slate-400">{r.date}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
