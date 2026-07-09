'use client';

import { useState } from 'react';
import { FileDown, Newspaper, Image as ImageIcon } from 'lucide-react';
import PageHero from '@/components/PageHero';
import { projects } from '@/data/projects';

const REPORTS = projects.flatMap((p) =>
  p.documents.map((d) => ({ ...d, project: p.id }))
);

const PRESS = [
  { title: '전북미래설계센터, 새만금 자산주권 프로젝트 착수', date: '2026.06.05', outlet: '전북일보' },
  { title: '전북펀드7조포럼, STO 기반 자산순환 모델 공개', date: '2026.05.20', outlet: '연합뉴스 전북' },
  { title: '자임추모공원 정상화 사업, 법률자문 완료', date: '2026.07.10', outlet: '전북도민일보' },
  { title: '왕궁생태아레나13 프로젝트 기획안 발표', date: '2026.06.22', outlet: '전북일보' },
];

const PHOTOS = [
  { title: '새만금 자산주권 전문가 간담회', date: '2026.07.05', theme: 'from-[#0A1F44] to-[#00AEEF]' },
  { title: 'P001 자임추모공원 현장', date: '2026.07.10', theme: 'from-[#1F3A63] to-[#0A1F44]' },
  { title: '왕궁생태아레나13 현장답사', date: '2026.06.28', theme: 'from-[#0d5f8f] to-[#0A1F44]' },
  { title: 'KB은행 STO 구조 검토 미팅', date: '2026.07.15', theme: 'from-[#0d7d8f] to-[#0A1F44]' },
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
                      {d.project}
                    </span>
                    <span className="truncate text-[13.5px] text-navy">{d.name}</span>
                  </div>
                  <div className="flex shrink-0 items-center gap-3">
                    <span className="text-[12px] text-slate-400">{d.date}</span>
                    <button className="flex h-8 w-8 items-center justify-center rounded-md text-slate-400 hover:bg-surface hover:text-primary">
                      <FileDown size={16} />
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}

          {tab === '보도자료' && (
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
                <div key={i} className="card overflow-hidden">
                  <div
                    className={`flex h-32 items-center justify-center bg-gradient-to-br ${p.theme}`}
                  >
                    <ImageIcon className="text-white/30" size={28} strokeWidth={1.5} />
                  </div>
                  <div className="p-3.5">
                    <p className="text-[13px] font-semibold text-navy">{p.title}</p>
                    <p className="mt-1 text-[11px] text-slate-400">{p.date}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
