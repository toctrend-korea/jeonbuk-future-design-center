'use client';

import { useState } from 'react';
import { notFound, useParams } from 'next/navigation';
import Link from 'next/link';
import { FileDown, CheckCircle2, Circle, Building2 } from 'lucide-react';
import { getProjectById, projects } from '@/data/projects';
import StatusBadge from '@/components/StatusBadge';
import ProgressBar from '@/components/ProgressBar';

const TABS = ['프로젝트 개요', '추진현황', '관련자료', '문의'];

export default function ProjectDetailPage() {
  const params = useParams();
  const project = getProjectById(params.id?.toUpperCase());
  const [tab, setTab] = useState(TABS[0]);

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
              <div className="max-w-2xl">
                <h2 className="text-lg font-bold text-navy">프로젝트 개요</h2>
                <p className="mt-4 text-[14px] leading-loose text-slate-600">{project.overview}</p>
                <div className="mt-6 flex flex-wrap gap-2">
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
                <ul className="mt-8 space-y-5 border-l border-slate-200 pl-5">
                  {project.milestones.map((m) => (
                    <li key={m.label} className="relative">
                      <span className="absolute -left-[26px] top-0.5 text-primary">
                        {m.done ? <CheckCircle2 size={16} /> : <Circle size={16} className="text-slate-300" />}
                      </span>
                      <p
                        className={`text-[14px] font-semibold ${m.done ? 'text-navy' : 'text-slate-400'}`}
                      >
                        {m.label}
                      </p>
                      <p className="text-[12px] text-slate-400">{m.date}</p>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {tab === '관련자료' && (
              <div className="max-w-2xl">
                <h2 className="text-lg font-bold text-navy">관련자료</h2>
                <ul className="mt-4 divide-y divide-slate-100 rounded-xl border border-slate-100">
                  {project.documents.map((d) => (
                    <li key={d.name} className="flex items-center justify-between gap-3 px-4 py-3.5">
                      <span className="text-[13.5px] text-navy">{d.name}</span>
                      <div className="flex shrink-0 items-center gap-3">
                        <span className="text-[12px] text-slate-400">{d.date}</span>
                        <button className="flex h-8 w-8 items-center justify-center rounded-md text-slate-400 hover:bg-surface hover:text-primary">
                          <FileDown size={16} />
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>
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
