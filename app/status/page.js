import Link from 'next/link';
import { CalendarDays } from 'lucide-react';
import PageHero from '@/components/PageHero';
import ProgressBar from '@/components/ProgressBar';
import StatusBadge from '@/components/StatusBadge';
import UpdateList from '@/components/UpdateList';
import { projects } from '@/data/projects';
import { updates, monthlyStatus } from '@/data/updates';

export const metadata = { title: '진행현황 | 전북미래설계센터' };

export default function StatusPage() {
  const avg = Math.round(projects.reduce((s, p) => s + p.progress, 0) / projects.length);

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
              {projects.map((p) => (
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
                <UpdateList items={updates} />
              </div>
            </div>

            <div>
              <h2 className="mb-4 flex items-center gap-2 text-lg font-bold text-navy">
                <CalendarDays size={18} className="text-primary" />
                월간 업데이트 ({monthlyStatus.month})
              </h2>
              <div className="card p-5">
                <p className="mb-4 text-[13px] text-slate-500">
                  이번 달 전체 평균 추진율{' '}
                  <span className="font-bold text-primary">{monthlyStatus.overallProgress}%</span>
                </p>
                <ul className="space-y-3">
                  {monthlyStatus.events.map((e) => (
                    <li key={e.label} className="flex items-center gap-3 text-[13px]">
                      <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                      <span className="shrink-0 text-slate-400">{e.date}</span>
                      <span className="text-navy">{e.label}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
