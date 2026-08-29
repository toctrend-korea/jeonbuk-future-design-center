'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { briefs as initialBriefs } from '@/data/briefs';
import { Plus, Search, Edit2, Trash2, FileText, ExternalLink } from 'lucide-react';

export default function AdminBriefsPage() {
  const [briefList, setBriefList] = useState([]);
  const [search, setSearch] = useState('');

  useEffect(() => {
    const saved = localStorage.getItem('admin_data_briefs');
    if (saved) {
      try {
        setBriefList(JSON.parse(saved));
      } catch (e) {
        setBriefList(initialBriefs);
      }
    } else {
      setBriefList(initialBriefs);
    }
  }, []);

  const saveToLocal = (newList) => {
    setBriefList(newList);
    localStorage.setItem('admin_data_briefs', JSON.stringify(newList));
  };

  const handleDelete = (id) => {
    if (confirm(`브리프 [${id}] 보고서를 삭제하시겠습니까?`)) {
      const filtered = briefList.filter((b) => b.id !== id);
      saveToLocal(filtered);
    }
  };

  const filteredList = briefList.filter(
    (b) =>
      b.title.toLowerCase().includes(search.toLowerCase()) ||
      b.id.toLowerCase().includes(search.toLowerCase()) ||
      b.category.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
        <div>
          <h2 className="text-lg font-bold text-slate-800 flex items-center gap-2">
            <FileText size={20} className="text-navy" />
            브리프 보고서 관리 ({briefList.length})
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            센터에서 발간하는 정책 브리프(B) 보고서의 모든 세부 항목을 상세 편집합니다.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Link
            href="/admin/briefs/new"
            className="flex items-center gap-1.5 rounded-lg bg-navy px-4 py-2 text-xs font-bold text-white hover:bg-primary transition shadow"
          >
            <Plus size={16} />
            새 브리프 발간
          </Link>
        </div>
      </div>

      {/* Search */}
      <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex justify-between items-center">
        <div className="relative w-full sm:w-72">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="브리프 제목, 카테고리, ID 검색..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-lg border border-slate-200 bg-slate-50 py-1.5 pl-9 pr-3 text-xs text-slate-800 placeholder-slate-400 focus:border-navy focus:bg-white focus:outline-none"
          />
        </div>
      </div>

      {/* Table */}
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
        <table className="w-full text-left text-xs text-slate-600">
          <thead className="border-b border-slate-200 bg-slate-50 text-[11px] font-bold uppercase tracking-wider text-slate-500">
            <tr>
              <th className="px-4 py-3.5 w-16">ID</th>
              <th className="px-4 py-3.5">브리프 제목</th>
              <th className="px-4 py-3.5 w-32">카테고리</th>
              <th className="px-4 py-3.5 w-28">발간일</th>
              <th className="px-4 py-3.5">핵심 비전 / 요약</th>
              <th className="px-4 py-3.5 text-right w-24">관리</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {filteredList.length === 0 ? (
              <tr>
                <td colSpan={6} className="py-8 text-center text-slate-400 font-medium">
                  등록된 브리프 보고서가 없거나 검색 결과가 없습니다.
                </td>
              </tr>
            ) : (
              filteredList.map((brief) => (
                <tr key={brief.id} className="hover:bg-slate-50/80 transition">
                  <td className="px-4 py-3.5 font-bold text-slate-400">{brief.id}</td>
                  <td className="px-4 py-3.5 font-bold text-slate-900">{brief.title}</td>
                  <td className="px-4 py-3.5">
                    <span className="rounded-md bg-slate-100 px-2 py-1 text-[11px] font-semibold text-slate-600">
                      {brief.category}
                    </span>
                  </td>
                  <td className="px-4 py-3.5 text-slate-500 font-medium">{brief.date}</td>
                  <td className="px-4 py-3.5">
                    <p className="line-clamp-1 max-w-sm text-slate-600">{brief.summary || brief.vision || '-'}</p>
                  </td>
                  <td className="px-4 py-3.5 text-right">
                    <div className="flex items-center justify-end gap-1">
                      <Link
                        href={`/briefs/${brief.id}`}
                        target="_blank"
                        className="rounded p-1.5 text-slate-400 hover:bg-slate-100 hover:text-navy transition"
                        title="미리보기"
                      >
                        <ExternalLink size={15} />
                      </Link>
                      <Link
                        href={`/admin/briefs/${brief.id}/edit`}
                        className="rounded p-1.5 text-slate-400 hover:bg-slate-100 hover:text-navy transition"
                        title="상세 수정"
                      >
                        <Edit2 size={16} />
                      </Link>
                      <button
                        onClick={() => handleDelete(brief.id)}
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
  );
}
