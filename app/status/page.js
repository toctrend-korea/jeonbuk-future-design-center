'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { CalendarDays } from 'lucide-react';
import PageHero from '@/components/PageHero';
import ProgressBar from '@/components/ProgressBar';
import StatusBadge from '@/components/StatusBadge';
import UpdateList from '@/components/UpdateList';
import { projects as initialProjects } from '@/data/projects';
import { updates as initialUpdates } from '@/data/updates';

export default function StatusPage() {
  const [projectList, setProjectList] = useState(initialProjects);
  const [updateList, setUpdateList] = useState(initialUpdates);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const savedProj = localStorage.getItem('admin_data_projects');
      const savedUpd = localStorage.getItem('admin_data_updates');
      if (savedProj) {
        try {
          setProjectList(JSON.parse(savedProj));
        } catch (e) {}
      }
      if (savedUpd) {
        try {
          setUpdateList(JSON.parse(savedUpd));
        } catch (e) {}
      }
    }
  }, []);

  const avg = Math.round(
    projectList.reduce((s, p) => s + (p.progress || 0), 0) / (projectList.length || 1)
  );

  return (
    <>
      <PageHero
        eyebrow="Status"
        title="진행현황"
        desc="전체 프로젝트의 추진 현황과 최근 활동을 실시간으로 업데이트합니다."
      />

      <section className="section-py bg-white">
        <div className="container-page grid gap-10 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <div className="mb-6 flex items-center justify-between">
              <h2 className="text-lg font-bold text-navy">전체 진행현황</h2>
              <span className="text-[13px] font-semibold text-slate-500">
                평균 추진율 <span className="text-primary">{avg}%</span>
              </span>
            </div>

            <ul className="space-y-5">
              {projectList.map((p) => (
                <li key={p.id} className="card p-4">
                  <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                    <Link
                      href={`/projects/${p.id}`}
                      className="text-[14px] font-bold text-navy hover:text-primary"
                    >
                      <span className="mr-2 text-primary">{p.id}</span>
                      {p.title}
                    </Link>
                    <div className="flex items-center gap-2">
                      <StatusBadge status={p.status} />
                      <span className="text-[13px] font-bold text-slate-500">{p.progress}%</span>
                    </div>
                  </div>
                  <ProgressBar value={p.progress} status={p.status} />
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col gap-8">
            <div>
              <h2 className="mb-4 text-lg font-bold text-navy">최근 활동</h2>
              <div className="card p-5">
                <UpdateList items={updateList} />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
