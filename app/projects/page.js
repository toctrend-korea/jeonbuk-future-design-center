'use client';

import { useState } from 'react';
import PageHero from '@/components/PageHero';
import ProjectCard from '@/components/ProjectCard';
import { projects } from '@/data/projects';

const FILTERS = ['전체', '진행중', '기획중', '설계중', '협의중'];

export default function ProjectsPage() {
  const [filter, setFilter] = useState('전체');
  const list = filter === '전체' ? projects : projects.filter((p) => p.status === filter);

  return (
    <>
      <PageHero
        eyebrow="Projects"
        title="프로젝트(P)"
        desc="전북미래설계센터가 기획하고 추진하는 8개 핵심 프로젝트입니다."
      />

      <section className="section-py bg-white">
        <div className="container-page">
          <div className="mb-8 flex flex-wrap gap-2">
            {FILTERS.map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`rounded-full border px-4 py-2 text-[13px] font-semibold transition ${
                  filter === f
                    ? 'border-navy bg-navy text-white'
                    : 'border-slate-200 text-slate-500 hover:border-navy hover:text-navy'
                }`}
              >
                {f}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4">
            {list.map((p) => (
              <ProjectCard key={p.id} project={p} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
