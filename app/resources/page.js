'use client';

import { useState, useEffect } from 'react';
import { FileDown, Newspaper } from 'lucide-react';
import PageHero from '@/components/PageHero';
import { projects as initialProjects } from '@/data/projects';
import { briefs as initialBriefs } from '@/data/briefs';

const TABS = ['보고서', '보도자료', '사진자료'];

export default function ResourcesPage() {
  const [tab, setTab] = useState(TABS[0]);
  const [projectList, setProjectList] = useState(initialProjects);
  const [briefList, setBriefList] = useState(initialBriefs);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const savedProj = localStorage.getItem('admin_data_projects');
      const savedBriefs = localStorage.getItem('admin_data_briefs');
      if (savedProj) {
        try {
          setProjectList(JSON.parse(savedProj));
        } catch (e) {}
      }
      if (savedBriefs) {
        try {
          setBriefList(JSON.parse(savedBriefs));
        } catch (e) {}
      }
    }
  }, []);

  const reports = [
    ...projectList.filter((p) => p.hwp).map((p) => ({ ...p.hwp, code: p.id })),
    ...briefList.filter((b) => b.hwp).map((b) => ({ ...b.hwp, code: b.id })),
  ];

  const photos = [
    ...projectList.flatMap((p) => (p.gallery || []).map((g) => ({ ...g, code: p.id }))),
    ...briefList.flatMap((b) => (b.gallery || []).map((g) => ({ ...g, code: b.id }))),
  ];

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
              {reports.length === 0 ? (
                <li className="px-5 py-10 text-center text-slate-400 text-xs">
                  등록된 보고서가 없습니다.
                </li>
              ) : (
                reports.map((d, i) => (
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
                ))
              )}
            </ul>
          )}

          {tab === '보도자료' && (
            <p className="rounded-xl border border-slate-100 px-5 py-10 text-center text-[13.5px] text-slate-400">
              등록된 보도자료가 없습니다.
            </p>
          )}

          {tab === '사진자료' && (
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
              {photos.length === 0 ? (
                <p className="col-span-full py-10 text-center text-slate-400 text-xs">
                  등록된 사진자료가 없습니다.
                </p>
              ) : (
                photos.map((p, i) => (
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
                ))
              )}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
