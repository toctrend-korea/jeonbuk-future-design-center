'use client';

import { useState } from 'react';
import { FileDown, Newspaper } from 'lucide-react';
import PageHero from '@/components/PageHero';
import { projects } from '@/data/projects';
import { briefs } from '@/data/briefs';

const REPORTS = [
  ...projects.filter((p) => p.hwp).map((p) => ({ ...p.hwp, code: p.id })),
  ...briefs.filter((b) => b.hwp).map((b) => ({ ...b.hwp, code: b.id })),
];

const PRESS = [];

const PHOTOS = [
  ...projects.flatMap((p) => (p.gallery || []).map((g) => ({ ...g, code: p.id }))),
  ...briefs.flatMap((b) => (b.gallery || []).map((g) => ({ ...g, code: b.id }))),
];

const TABS = ['보고서', '보도자료', '사진자료'];

export default function ResourcesPage() {
  const [tab, setTab] = useState(TABS[0]);

  return (
    <>
      <PageHero
        eyebrow="Resources"
        title="자료실"
        desc="프로젝트 보고서, 보도자료, 사진자료를 한 곳에서 확인할 수 있습니다."
      />

      <section className="section-py bg-white">
        <div className="container-page">
          <div className="mb-8 flex gap-1 border-b border-slate-100">
            {TABS.map((t) => (
              <button
                key={t}
                onClick={() => setTab(t)}
                className={`border-b-2 px-4 py-3 text-[14px] font-semibold transition ${
                  tab === t
                    ? 'border-primary text-primary'
                    : 'border-transparent text-slate-400 hover:text-navy'
                }`}
              >
                {t}
              </button>
            ))}
          </div>

          {tab === '보고서' && (
            <ul className="divide-y divide-slate-100 rounded-xl border border-slate-100">
              {REPORTS.map((d, i) => (
                <li key={i} className="flex items-center justify-between gap-3 px-5 py-4">
                  <div className="flex items-center gap-3 overflow-hidden">
                    <span className="shrink-0 rounded-md bg-primary/10 px-2 py-1 text-[11px] font-bold text-primary">
                      {d.code}
                    </span>
                    <span className="truncate text-[13.5px] text-navy">{d.name}</span>
                  </div>
                  <a
                    href={d.path}
                    download
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md text-slate-400 hover:bg-surface hover:text-primary"
                  >
                    <FileDown size={16} />
                  </a>
                </li>
              ))}
            </ul>
          )}

          {tab === '보도자료' && PRESS.length === 0 && (
            <p className="rounded-xl border border-slate-100 px-5 py-10 text-center text-[13.5px] text-slate-400">
              등록된 보도자료가 없습니다.
            </p>
          )}

          {tab === '보도자료' && PRESS.length > 0 && (
            <ul className="divide-y divide-slate-100 rounded-xl border border-slate-100">
              {PRESS.map((p, i) => (
                <li key={i} className="flex items-start gap-3 px-5 py-4">
                  <Newspaper size={16} className="mt-0.5 shrink-0 text-primary" />
                  <div>
                    <p className="text-[13.5px] font-semibold text-navy">{p.title}</p>
                    <p className="mt-1 text-[12px] text-slate-400">
                      {p.outlet} · {p.date}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          )}

          {tab === '사진자료' && (
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
              {PHOTOS.map((p, i) => (
                <a
                  key={i}
                  href={p.src}
                  target="_blank"
                  rel="noreferrer"
                  className="card block overflow-hidden"
                >
                  <div className="h-32 overflow-hidden bg-surface">
                    <img src={p.src} alt={p.label} className="h-full w-full object-cover object-top" />
                  </div>
                  <div className="p-3.5">
                    <p className="text-[13px] font-semibold text-navy">
                      <span className="mr-1 text-primary">{p.code}</span>
                      {p.label}
                    </p>
                  </div>
                </a>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
