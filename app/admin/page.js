'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { projects } from '@/data/projects';
import { briefs } from '@/data/briefs';
import { expertFields, advisoryResults } from '@/data/experts';
import { updates, briefings } from '@/data/updates';
import {
  FolderKanban,
  FileText,
  Users,
  Bell,
  ArrowRight,
  Plus,
  CheckCircle2,
  Clock,
  HelpCircle,
  TrendingUp,
} from 'lucide-react';

export default function AdminDashboardPage() {
  const [projectList, setProjectList] = useState([]);
  const [briefList, setBriefList] = useState([]);
  const [updateList, setUpdateList] = useState([]);

  useEffect(() => {
    // Load persisted local data or default static data
    const savedProjects = localStorage.getItem('admin_data_projects');
    const savedBriefs = localStorage.getItem('admin_data_briefs');
    const savedUpdates = localStorage.getItem('admin_data_updates');

    setProjectList(savedProjects ? JSON.parse(savedProjects) : projects);
    setBriefList(savedBriefs ? JSON.parse(savedBriefs) : briefs);
    setUpdateList(savedUpdates ? JSON.parse(savedUpdates) : updates);
  }, []);

  const statusCounts = projectList.reduce((acc, curr) => {
    acc[curr.status] = (acc[curr.status] || 0) + 1;
    return acc;
  }, {});

  return (
    <div className="space-y-8">
      {/* Welcome Banner */}
      <div className="rounded-2xl bg-gradient-to-r from-[#0A1F44] to-[#1F3A63] p-6 sm:p-8 text-white shadow-lg">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <span className="inline-block rounded-full bg-cyan/20 px-3 py-1 text-xs font-semibold text-cyan mb-3">
              시스템 활성화됨
            </span>
            <h2 className="text-2xl font-bold">전북미래설계센터 대시보드</h2>
            <p className="mt-1 text-sm text-slate-300">
              센터 프로젝트, 정책 브리프, 전문가 자문 데이터 및 업데이트 현황을 한눈에 관리하세요.
            </p>
          </div>
          <div className="flex gap-2">
            <Link
              href="/admin/projects"
              className="inline-flex items-center gap-2 rounded-xl bg-cyan px-4 py-2.5 text-xs font-bold text-slate-900 hover:bg-cyan/90 transition shadow"
            >
              <Plus size={16} />
              프로젝트 관리
            </Link>
          </div>
        </div>
      </div>

      {/* Summary KPI Cards */}
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:shadow-md">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">전체 프로젝트</span>
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
              <FolderKanban size={20} />
            </div>
          </div>
          <div className="mt-4 flex items-baseline gap-2">
            <span className="text-3xl font-extrabold text-slate-900">{projectList.length}</span>
            <span className="text-xs font-medium text-slate-500">개 등록됨</span>
          </div>
          <div className="mt-3 flex items-center justify-between text-xs text-slate-500 border-t border-slate-100 pt-3">
            <span>진행중: {statusCounts['진행중'] || 0}개</span>
            <span>협의중: {statusCounts['협의중'] || 0}개</span>
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:shadow-md">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">정책 브리프</span>
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-50 text-emerald-600">
              <FileText size={20} />
            </div>
          </div>
          <div className="mt-4 flex items-baseline gap-2">
            <span className="text-3xl font-extrabold text-slate-900">{briefList.length}</span>
            <span className="text-xs font-medium text-slate-500">건 발간</span>
          </div>
          <div className="mt-3 text-xs text-slate-500 border-t border-slate-100 pt-3 flex justify-between">
            <span>공항·물류, 에너지 등</span>
            <Link href="/admin/briefs" className="text-cyan font-semibold hover:underline">
              자세히 →
            </Link>
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:shadow-md">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">전문가 자문단</span>
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600">
              <Users size={20} />
            </div>
          </div>
          <div className="mt-4 flex items-baseline gap-2">
            <span className="text-3xl font-extrabold text-slate-900">{expertFields.length}</span>
            <span className="text-xs font-medium text-slate-500">개 주요 분야</span>
          </div>
          <div className="mt-3 text-xs text-slate-500 border-t border-slate-100 pt-3">
            <span>자문결과 {advisoryResults.length}건 기록 완료</span>
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:shadow-md">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">최근 소식 & 브리핑</span>
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-amber-50 text-amber-600">
              <Bell size={20} />
            </div>
          </div>
          <div className="mt-4 flex items-baseline gap-2">
            <span className="text-3xl font-extrabold text-slate-900">{updateList.length}</span>
            <span className="text-xs font-medium text-slate-500">건 등록</span>
          </div>
          <div className="mt-3 text-xs text-slate-500 border-t border-slate-100 pt-3">
            <span>영상 브리핑: {briefings.length}개</span>
          </div>
        </div>
      </div>

      {/* Main Management Sections Grid */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Recent Projects List */}
        <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <FolderKanban size={18} className="text-navy" />
              최근 주요 프로젝트
            </h3>
            <Link
              href="/admin/projects"
              className="text-xs font-semibold text-navy hover:text-cyan flex items-center gap-1"
            >
              전체 보기 <ArrowRight size={14} />
            </Link>
          </div>

          <div className="divide-y divide-slate-100">
            {projectList.slice(0, 4).map((project) => (
              <div key={project.id} className="py-3.5 flex items-center justify-between gap-3">
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-slate-400">{project.id}</span>
                    <h4 className="text-sm font-semibold text-slate-800 truncate">{project.title}</h4>
                  </div>
                  <p className="text-xs text-slate-500 truncate mt-0.5">{project.subtitle}</p>
                </div>
                <div className="flex items-center gap-3 shrink-0">
                  <span
                    className={`rounded-full px-2.5 py-1 text-[11px] font-semibold ${
                      project.status === '진행중'
                        ? 'bg-emerald-50 text-emerald-600'
                        : project.status === '협의중'
                        ? 'bg-indigo-50 text-indigo-600'
                        : 'bg-blue-50 text-blue-600'
                    }`}
                  >
                    {project.status}
                  </span>
                  <span className="text-xs font-bold text-slate-600 w-10 text-right">{project.progress}%</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Center Updates */}
        <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <Bell size={18} className="text-navy" />
              최근 센터 소식
            </h3>
            <Link
              href="/admin/updates"
              className="text-xs font-semibold text-navy hover:text-cyan flex items-center gap-1"
            >
              소식 관리 <ArrowRight size={14} />
            </Link>
          </div>

          <div className="divide-y divide-slate-100">
            {updateList.slice(0, 5).map((item, idx) => (
              <div key={idx} className="py-3 flex items-center justify-between gap-3">
                <div className="min-w-0 flex-1 flex items-center gap-3">
                  <span className="text-xs font-medium text-slate-400 shrink-0">{item.date}</span>
                  <p className="text-xs font-medium text-slate-700 truncate">{item.text}</p>
                </div>
                <span
                  className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                    item.status === '완료'
                      ? 'bg-emerald-50 text-emerald-600'
                      : item.status === '진행중'
                      ? 'bg-amber-50 text-amber-600'
                      : 'bg-slate-100 text-slate-500'
                  }`}
                >
                  {item.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
