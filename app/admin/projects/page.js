'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { projects as initialProjects } from '@/data/projects';
import {
  Plus,
  Search,
  Edit2,
  Trash2,
  FolderKanban,
  RotateCcw,
  ExternalLink,
} from 'lucide-react';

export default function AdminProjectsPage() {
  const [projectList, setProjectList] = useState([]);
  const [search, setSearch] = useState('');
  const [filterStatus, setFilterStatus] = useState('전체');

  useEffect(() => {
    const saved = localStorage.getItem('admin_data_projects');
    if (saved) {
      try {
        setProjectList(JSON.parse(saved));
      } catch (e) {
        setProjectList(initialProjects);
      }
    } else {
      setProjectList(initialProjects);
    }
  }, []);

  const saveToLocal = (newList) => {
    setProjectList(newList);
    localStorage.setItem('admin_data_projects', JSON.stringify(newList));
  };

  const handleDelete = (id) => {
    if (confirm(`정말로 프로젝트 [${id}]를 삭제하시겠습니까?`)) {
      const filtered = projectList.filter((p) => p.id !== id);
      saveToLocal(filtered);
    }
  };

  const handleResetData = () => {
    if (confirm('기본 프로젝트 데이터로 초기화하시겠습니까? (커스텀 변경사항 삭제됨)')) {
      localStorage.removeItem('admin_data_projects');
      setProjectList(initialProjects);
    }
  };

  const filteredList = projectList.filter((p) => {
    const matchStatus = filterStatus === '전체' || p.status === filterStatus;
    const matchSearch =
      p.title.toLowerCase().includes(search.toLowerCase()) ||
      p.id.toLowerCase().includes(search.toLowerCase()) ||
      (p.subtitle && p.subtitle.toLowerCase().includes(search.toLowerCase()));
    return matchStatus && matchSearch;
  });

  return (
    <div className="space-y-6">
      {/* Header Actions */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
        <div>
          <h2 className="text-lg font-bold text-slate-800 flex items-center gap-2">
            <FolderKanban size={20} className="text-navy" />
            프로젝트 관리 ({projectList.length})
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            위치, 사업기간, 총사업비, 문제인식, 해결방안, 핵심가치, 추진현황 등 전체 항목을 상세 편집합니다.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleResetData}
            title="초기 데이터로 복원"
            className="flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 transition"
          >
            <RotateCcw size={14} />
            데이터 초기화
          </button>
          <Link
            href="/admin/projects/new"
            className="flex items-center gap-1.5 rounded-lg bg-navy px-4 py-2 text-xs font-bold text-white hover:bg-primary transition shadow"
          >
            <Plus size={16} />
            새 프로젝트 등록
          </Link>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
        {/* Status Filter */}
        <div className="flex flex-wrap gap-1.5 w-full sm:w-auto">
          {['전체', '진행중', '협의중', '기획중', '설계중'].map((status) => (
            <button
              key={status}
              onClick={() => setFilterStatus(status)}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                filterStatus === status
                  ? 'bg-navy text-white'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {status}
            </button>
          ))}
        </div>

        {/* Search input */}
        <div className="relative w-full sm:w-64">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="프로젝트 검색 (제목, ID)..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-lg border border-slate-200 bg-slate-50 py-1.5 pl-9 pr-3 text-xs text-slate-800 placeholder-slate-400 focus:border-navy focus:bg-white focus:outline-none"
          />
        </div>
      </div>

      {/* Project Table */}
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-600">
            <thead className="border-b border-slate-200 bg-slate-50 text-[11px] font-bold uppercase tracking-wider text-slate-500">
              <tr>
                <th className="px-4 py-3.5 w-16">ID</th>
                <th className="px-4 py-3.5">프로젝트명</th>
                <th className="px-4 py-3.5 w-24">상태</th>
                <th className="px-4 py-3.5 w-32">진척도</th>
                <th className="px-4 py-3.5">위치 / 총사업비</th>
                <th className="px-4 py-3.5 text-right w-32">관리</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredList.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-8 text-center text-slate-400 font-medium">
                    등록된 프로젝트가 없거나 검색 결과가 없습니다.
                  </td>
                </tr>
              ) : (
                filteredList.map((project) => (
                  <tr key={project.id} className="hover:bg-slate-50/80 transition">
                    <td className="px-4 py-3.5 font-bold text-slate-400">{project.id}</td>
                    <td className="px-4 py-3.5">
                      <div className="font-bold text-slate-900">{project.title}</div>
                      {project.subtitle && (
                        <div className="text-[11px] text-slate-400 truncate max-w-xs">{project.subtitle}</div>
                      )}
                    </td>
                    <td className="px-4 py-3.5">
                      <span
                        className={`rounded-full px-2.5 py-1 text-[10px] font-bold ${
                          project.status === '진행중'
                            ? 'bg-emerald-50 text-emerald-600'
                            : project.status === '협의중'
                            ? 'bg-indigo-50 text-indigo-600'
                            : 'bg-blue-50 text-blue-600'
                        }`}
                      >
                        {project.status}
                      </span>
                    </td>
                    <td className="px-4 py-3.5">
                      <div className="flex items-center gap-2">
                        <div className="h-1.5 flex-1 rounded-full bg-slate-100 overflow-hidden">
                          <div
                            className="h-full bg-cyan rounded-full"
                            style={{ width: `${project.progress}%` }}
                          />
                        </div>
                        <span className="font-bold text-slate-700 w-8 text-right">{project.progress}%</span>
                      </div>
                    </td>
                    <td className="px-4 py-3.5">
                      <div className="text-slate-800 font-medium truncate max-w-xs">
                        {project.overview?.location || '-'}
                      </div>
                      <div className="text-[11px] text-cyan font-bold">{project.overview?.budget || ''}</div>
                    </td>
                    <td className="px-4 py-3.5 text-right">
                      <div className="flex items-center justify-end gap-1">
                        <Link
                          href={`/projects/${project.id}`}
                          target="_blank"
                          className="rounded p-1.5 text-slate-400 hover:bg-slate-100 hover:text-navy transition"
                          title="미리보기"
                        >
                          <ExternalLink size={15} />
                        </Link>
                        <Link
                          href={`/admin/projects/${project.id}/edit`}
                          className="rounded p-1.5 text-slate-400 hover:bg-slate-100 hover:text-navy transition"
                          title="상세 수정"
                        >
                          <Edit2 size={16} />
                        </Link>
                        <button
                          onClick={() => handleDelete(project.id)}
                          className="rounded p-1.5 text-slate-400 hover:bg-red-50 hover:text-red-600 transition"
                          title="삭제"
                        >
                          <Trash2 size={15} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
