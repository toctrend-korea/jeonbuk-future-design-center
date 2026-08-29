'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { expertFields, advisoryResults as initialAdvisoryResults } from '@/data/experts';
import { Users, Landmark, Scale, Building2, Factory, Plus, Edit2, Trash2 } from 'lucide-react';

const ICON_MAP = {
  Landmark,
  Scale,
  Building2,
  Factory,
};

export default function AdminExpertsPage() {
  const [results, setResults] = useState([]);

  useEffect(() => {
    const saved = localStorage.getItem('admin_data_advisory_results');
    if (saved) {
      try {
        setResults(JSON.parse(saved));
      } catch (e) {
        setResults(initialAdvisoryResults);
      }
    } else {
      setResults(initialAdvisoryResults);
    }
  }, []);

  const saveToLocal = (newList) => {
    setResults(newList);
    localStorage.setItem('admin_data_advisory_results', JSON.stringify(newList));
  };

  const handleDelete = (idx) => {
    if (confirm('해당 자문 결과를 삭제하시겠습니까?')) {
      const filtered = results.filter((_, i) => i !== idx);
      saveToLocal(filtered);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
        <div>
          <h2 className="text-lg font-bold text-slate-800 flex items-center gap-2">
            <Users size={20} className="text-navy" />
            전문가 자문단 관리
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            금융, 법률, 행정, 산업 분야 자문위원 풀 및 자문 수행 결과를 상세 편집합니다.
          </p>
        </div>

        <Link
          href="/admin/experts/new"
          className="flex items-center gap-1.5 rounded-lg bg-navy px-4 py-2 text-xs font-bold text-white hover:bg-primary transition shadow"
        >
          <Plus size={16} />
          자문 결과 추가
        </Link>
      </div>

      {/* Advisory Fields Summary Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {expertFields.map((f, i) => {
          const IconComponent = ICON_MAP[f.icon] || Users;
          return (
            <div key={i} className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan/15 text-navy">
                  <IconComponent size={20} />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-slate-900">{f.field} 분야</h3>
                  <span className="text-xs text-slate-500">{f.count}명 참여 자문위원</span>
                </div>
              </div>
              <p className="mt-3 text-xs text-slate-600 line-clamp-2">{f.desc}</p>
            </div>
          );
        })}
      </div>

      {/* Advisory Results Table */}
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
        <div className="border-b border-slate-200 bg-slate-50 px-5 py-3.5 flex items-center justify-between">
          <h3 className="text-sm font-bold text-slate-800">최근 전문가 자문 결과 목록</h3>
          <span className="text-xs text-slate-500 font-semibold">총 {results.length}건</span>
        </div>

        <table className="w-full text-left text-xs text-slate-600">
          <thead className="border-b border-slate-200 bg-slate-50 text-[11px] font-bold uppercase tracking-wider text-slate-500">
            <tr>
              <th className="px-4 py-3.5 w-24">관련 프로젝트</th>
              <th className="px-4 py-3.5">자문 안건 제목</th>
              <th className="px-4 py-3.5 w-28">자문 완료일</th>
              <th className="px-4 py-3.5">자문 주요 결과 요약</th>
              <th className="px-4 py-3.5 text-right w-24">관리</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {results.length === 0 ? (
              <tr>
                <td colSpan={5} className="py-8 text-center text-slate-400 font-medium">
                  등록된 자문 결과가 없습니다.
                </td>
              </tr>
            ) : (
              results.map((res, idx) => (
                <tr key={idx} className="hover:bg-slate-50/80 transition">
                  <td className="px-4 py-3.5 font-bold text-slate-700">{res.project}</td>
                  <td className="px-4 py-3.5 font-bold text-slate-900">{res.title}</td>
                  <td className="px-4 py-3.5 text-slate-500">{res.date}</td>
                  <td className="px-4 py-3.5">
                    <p className="line-clamp-1 max-w-md text-slate-600">{res.summary}</p>
                  </td>
                  <td className="px-4 py-3.5 text-right">
                    <div className="flex items-center justify-end gap-1">
                      <Link
                        href={`/admin/experts/${idx}/edit`}
                        className="rounded p-1.5 text-slate-400 hover:bg-slate-100 hover:text-navy transition"
                        title="상세 수정"
                      >
                        <Edit2 size={16} />
                      </Link>
                      <button
                        onClick={() => handleDelete(idx)}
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
