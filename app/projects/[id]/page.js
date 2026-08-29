'use client';

import { useState, useEffect } from 'react';
import { notFound, useParams } from 'next/navigation';
import Link from 'next/link';
import { FileDown, AlertTriangle, CheckCircle2, Building2 } from 'lucide-react';
import { getProjectById, projects } from '@/data/projects';
import StatusBadge from '@/components/StatusBadge';
import ProgressBar from '@/components/ProgressBar';

const TABS = ['프로젝트 개요', '추진현황', '관련자료', '문의'];

const OVERVIEW_LABELS = {
  location: '위치',
  period: '사업기간',
  structure: '사업구조',
  coreAsset: '핵심자산',
  budget: '총사업비',
  method: '사업방식',
  goal: '목표',
};

export default function ProjectDetailPage() {
  const params = useParams();
  const initialData = getProjectById(params.id?.toUpperCase());
  const [project, setProject] = useState(initialData);
  const [tab, setTab] = useState(TABS[0]);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('admin_data_projects');
      if (saved) {
        try {
          const list = JSON.parse(saved);
          const found = list.find((p) => p.id?.toUpperCase() === params.id?.toUpperCase());
          if (found) setProject(found);
        } catch (e) {}
      }
    }
  }, [params.id]);

  if (!project) return notFound();

  return (
    <>
      <div className={`relative overflow-hidden bg-gradient-to-br ${project.theme} text-white`}>
        {project.image && (
          <>
            <img
              src={project.image}
              alt={project.title}
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-navy/70" />
          </>
        )}
        <div className="container-page relative py-12 md:py-16">
          <div className="flex items-center gap-2 text-[13px] font-bold text-cyan">
            <Link href="/projects" className="hover:underline">
              프로젝트(P)
            </Link>
            <span>/</span>
            <span>{project.id}</span>
          </div>
          <h1 className="mt-3 flex flex-wrap items-center gap-3 text-3xl font-bold md:text-4xl">
            <Building2 className="text-white/40" size={32} />
            {project.title}
          </h1>
          {project.subtitle && (
            <p className="mt-2 text-[15px] font-semibold text-white/80">{project.subtitle}</p>
          )}
          {project.quote && (
            <p className="mt-3 max-w-2xl text-[13.5px] italic leading-relaxed text-cyan/90">
              “{project.quote}”
            </p>
          )}
          <div className="mt-4 flex items-center gap-3">
            <StatusBadge status={project.status} />
            <span className="text-[13px] text-white/70">추진율 {project.progress}%</span>
          </div>
          <div className="mt-4 max-w-md">
            <ProgressBar value={project.progress} status={project.status} />
          </div>
        </div>
      </div>

      <section className="bg-white">
        <div className="container-page">
          <div className="flex gap-1 overflow-x-auto border-b border-slate-100">
            {TABS.map((t) => (
              <button
                key={t}
                onClick={() => setTab(t)}
                className={`shrink-0 border-b-2 px-4 py-4 text-[14px] font-semibold transition ${
                  tab === t
                    ? 'border-primary text-primary'
                    : 'border-transparent text-slate-400 hover:text-navy'
                }`}
              >
                {t}
              </button>
            ))}
          </div>

          <div className="py-10">
            {tab === '프로젝트 개요' && (
              <div className="max-w-3xl space-y-10">
                <div>
                  <h2 className="text-lg font-bold text-navy">프로젝트 개요</h2>
                  <dl className="mt-4 divide-y divide-slate-100 rounded-xl border border-slate-100">
                    {Object.entries(OVERVIEW_LABELS).map(([key, label]) => (
                      <div key={key} className="flex flex-col gap-1 px-4 py-3 sm:flex-row sm:gap-6">
                        <dt className="shrink-0 text-[12.5px] font-bold text-slate-400 sm:w-24">
                          {label}
                        </dt>
                        <dd className="text-[13.5px] text-navy">{project.overview?.[key]}</dd>
                      </div>
                    ))}
                  </dl>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.tags.map((t) => (
                      <span
                        key={t}
                        className="rounded-full bg-surface px-3 py-1.5 text-[12px] font-semibold text-slate-500"
                      >
                        #{t}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="grid gap-8 sm:grid-cols-2">
                  <div>
                    <h3 className="flex items-center gap-1.5 text-[15px] font-bold text-navy">
                      <AlertTriangle size={16} className="text-orange" />
                      문제 인식
                    </h3>
                    <ul className="mt-3 space-y-2">
                      {project.problems?.map((p, i) => (
                        <li key={i} className="text-[13px] leading-relaxed text-slate-600">
                          · {p}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h3 className="flex items-center gap-1.5 text-[15px] font-bold text-navy">
                      <CheckCircle2 size={16} className="text-green" />
                      해결 방향
                    </h3>
                    <ul className="mt-3 space-y-2">
                      {project.solutions?.map((s, i) => (
                        <li key={i} className="text-[13px] leading-relaxed text-slate-600">
                          · {s}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {project.coreValues?.length > 0 && (
                  <div>
                    <h3 className="text-[15px] font-bold text-navy">핵심 가치</h3>
                    <div className="mt-4 grid gap-4 sm:grid-cols-2">
                      {project.coreValues.map((v) => (
                        <div key={v.title} className="card p-4">
                          <p className="text-[13.5px] font-bold text-navy">{v.title}</p>
                          <p className="mt-1 text-[12.5px] leading-relaxed text-slate-500">{v.desc}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {project.gallery?.length > 0 && (
                  <div>
                    <h3 className="text-[15px] font-bold text-navy">자료 이미지</h3>
                    <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                      {project.gallery.map((g) => (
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
            )}

            {tab === '추진현황' && (
              <div className="max-w-2xl">
                <h2 className="text-lg font-bold text-navy">추진현황</h2>
                <div className="mt-4 flex items-center gap-3">
                  <span className="text-2xl font-bold text-navy">{project.progress}%</span>
                  <div className="flex-1">
                    <ProgressBar value={project.progress} status={project.status} />
                  </div>
                </div>

                {project.timeline?.length > 0 && (
                  <ul className="mt-8 space-y-6 border-l border-slate-200 pl-5">
                    {project.timeline.map((t) => (
                      <li key={t.phase} className="relative">
                        <span className="absolute -left-[27px] top-0.5 flex h-3.5 w-3.5 items-center justify-center rounded-full bg-primary" />
                        <p className="text-[14px] font-bold text-navy">
                          {t.phase} <span className="font-medium text-slate-400">({t.period})</span>
                        </p>
                        <ul className="mt-1.5 space-y-1">
                          {t.items.map((it, i) => (
                            <li key={i} className="text-[13px] text-slate-600">
                              · {it}
                            </li>
                          ))}
                        </ul>
                      </li>
                    ))}
                  </ul>
                )}

                {project.effects?.length > 0 && (
                  <div className="mt-10">
                    <h3 className="text-[15px] font-bold text-navy">기대 효과</h3>
                    <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                      {project.effects.map((e, i) => (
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

                {project.partners?.length > 0 && (
                  <div className="mt-10">
                    <h3 className="text-[15px] font-bold text-navy">사업 참여 및 협력</h3>
                    <dl className="mt-3 divide-y divide-slate-100 rounded-xl border border-slate-100">
                      {project.partners.map((p) => (
                        <div key={p.category} className="flex flex-col gap-1 px-4 py-3 sm:flex-row sm:gap-6">
                          <dt className="shrink-0 text-[12.5px] font-bold text-slate-400 sm:w-20">
                            {p.category}
                          </dt>
                          <dd className="text-[13px] text-navy">{p.org}</dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                )}
              </div>
            )}

            {tab === '관련자료' && (
              <div className="max-w-2xl">
                <h2 className="text-lg font-bold text-navy">관련자료</h2>
                {project.hwp ? (
                  <ul className="mt-4 divide-y divide-slate-100 rounded-xl border border-slate-100">
                    <li className="flex items-center justify-between gap-3 px-4 py-3.5">
                      <span className="text-[13.5px] text-navy">{project.hwp.name}</span>
                      <a
                        href={project.hwp.path}
                        download
                        className="flex h-8 w-8 items-center justify-center rounded-md text-slate-400 hover:bg-surface hover:text-primary"
                      >
                        <FileDown size={16} />
                      </a>
                    </li>
                  </ul>
                ) : (
                  <p className="mt-4 text-[13.5px] text-slate-400">등록된 자료가 없습니다.</p>
                )}
              </div>
            )}

            {tab === '문의' && (
              <div className="max-w-md">
                <h2 className="text-lg font-bold text-navy">이 프로젝트에 대해 문의하기</h2>
                <p className="mt-2 text-[13.5px] text-slate-500">
                  {project.id} {project.title}에 대한 문의는 아래 문의하기 페이지를 이용해 주세요.
                </p>
                <Link href="/contact" className="btn-primary mt-5 !bg-navy hover:!bg-primary">
                  문의하기 페이지로 이동
                </Link>
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="border-t border-slate-100 bg-surface py-10">
        <div className="container-page">
          <h3 className="mb-5 text-[15px] font-bold text-navy">다른 프로젝트 보기</h3>
          <div className="flex gap-3 overflow-x-auto pb-1">
            {projects
              .filter((p) => p.id !== project.id)
              .slice(0, 4)
              .map((p) => (
                <Link
                  key={p.id}
                  href={`/projects/${p.id}`}
                  className="shrink-0 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-[13px] font-semibold text-navy hover:border-primary hover:text-primary"
                >
                  {p.id} {p.title}
                </Link>
              ))}
          </div>
        </div>
      </section>
    </>
  );
}
