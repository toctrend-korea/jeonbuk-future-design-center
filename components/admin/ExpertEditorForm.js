'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { advisoryResults as initialAdvisoryResults } from '@/data/experts';
import { Save, ArrowLeft, Users, CheckCircle2 } from 'lucide-react';

export default function ExpertEditorForm({ expertIdx = null, isNew = false }) {
  const router = useRouter();
  const [resultsList, setResultsList] = useState([]);
  const [savedSuccess, setSavedSuccess] = useState(false);

  const [formData, setFormData] = useState({
    project: 'P001',
    title: '',
    date: new Date().toISOString().slice(0, 10).replace(/-/g, '.'),
    summary: '',
    field: '법률',
    details: '',
  });

  useEffect(() => {
    let currentList = initialAdvisoryResults;
    const saved = localStorage.getItem('admin_data_advisory_results');
    if (saved) {
      try {
        currentList = JSON.parse(saved);
      } catch (e) {
        currentList = initialAdvisoryResults;
      }
    }
    setResultsList(currentList);

    if (expertIdx !== null && expertIdx !== undefined && !isNew) {
      const idx = Number(expertIdx);
      const target = currentList[idx];
      if (target) {
        setFormData({
          project: target.project || 'P001',
          title: target.title || '',
          date: target.date || '',
          summary: target.summary || '',
          field: target.field || '법률',
          details: target.details || target.summary || '',
        });
      }
    }
  }, [expertIdx, isNew]);

  const handleSave = (e) => {
    e.preventDefault();
    if (!formData.title) return alert('자문 안건 제목을 입력해 주세요.');

    let newList = [...resultsList];
    if (isNew) {
      newList = [formData, ...newList];
    } else if (expertIdx !== null && expertIdx !== undefined) {
      const idx = Number(expertIdx);
      newList[idx] = formData;
    }

    localStorage.setItem('admin_data_advisory_results', JSON.stringify(newList));
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 3000);
    alert('전문가 자문 결과가 저장되었습니다.');
    router.push('/admin/experts');
  };

  return (
    <form onSubmit={handleSave} className="space-y-8 pb-24 max-w-4xl mx-auto">
      {/* Header Control Bar (Non-floating) */}
      <div className="flex items-center justify-between gap-4 rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => router.push('/admin/experts')}
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-100 transition"
          >
            <ArrowLeft size={18} />
          </button>
          <div>
            <h2 className="text-base font-bold text-slate-900">
              {isNew ? '신규 자문 결과 등록' : '전문가 자문 결과 상세 편집'}
            </h2>
            <p className="text-xs text-slate-500">{formData.title || '안건 제목 미입력'}</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {savedSuccess && (
            <span className="text-xs font-bold text-emerald-600 flex items-center gap-1">
              <CheckCircle2 size={16} /> 저장완료!
            </span>
          )}
          <button
            type="button"
            onClick={() => router.push('/admin/experts')}
            className="rounded-lg border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-50"
          >
            취소
          </button>
          <button
            type="submit"
            className="flex items-center gap-1.5 rounded-lg bg-navy px-5 py-2 text-xs font-bold text-white hover:bg-primary transition shadow-md"
          >
            <Save size={16} />
            자문 결과 저장
          </button>
        </div>
      </div>

      {/* Form Content */}
      <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm space-y-5">
        <div className="flex items-center gap-2 border-b border-slate-100 pb-3 text-navy font-bold">
          <Users size={18} />
          <h3 className="text-sm font-bold text-slate-900">자문 결과 세부 사항</h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">관련 프로젝트 ID *</label>
            <input
              type="text"
              required
              placeholder="예: P001"
              value={formData.project}
              onChange={(e) => setFormData({ ...formData, project: e.target.value })}
              className="w-full rounded-lg border border-slate-200 px-3 py-2 text-xs font-bold text-slate-800 focus:border-navy focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">자문 분야</label>
            <select
              value={formData.field}
              onChange={(e) => setFormData({ ...formData, field: e.target.value })}
              className="w-full rounded-lg border border-slate-200 px-3 py-2 text-xs text-slate-800 focus:border-navy focus:outline-none bg-white"
            >
              <option value="금융">금융</option>
              <option value="법률">법률</option>
              <option value="행정">행정</option>
              <option value="산업">산업</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">자문 완료일</label>
            <input
              type="text"
              value={formData.date}
              onChange={(e) => setFormData({ ...formData, date: e.target.value })}
              className="w-full rounded-lg border border-slate-200 px-3 py-2 text-xs text-slate-800 focus:border-navy focus:outline-none"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-600 mb-1">자문 안건 제목 *</label>
          <input
            type="text"
            required
            placeholder="예: 자임추모공원 법률자문 결과"
            value={formData.title}
            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            className="w-full rounded-lg border border-slate-200 px-3.5 py-2.5 text-xs font-bold text-slate-900 focus:border-navy focus:outline-none"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-600 mb-1">자문 결과 요약</label>
          <textarea
            rows={3}
            placeholder="토지 소유관계 정리 방안 및 인허가 절차에 대한 법률 검토 의견을 제시."
            value={formData.summary}
            onChange={(e) => setFormData({ ...formData, summary: e.target.value })}
            className="w-full rounded-lg border border-slate-200 px-3.5 py-2.5 text-xs text-slate-800 focus:border-navy focus:outline-none"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-600 mb-1">자문위원 검토 의견 및 반영 결과</label>
          <textarea
            rows={5}
            placeholder="상세 자문 내용 및 사업계획 반영 검토 의견을 입력하세요."
            value={formData.details}
            onChange={(e) => setFormData({ ...formData, details: e.target.value })}
            className="w-full rounded-lg border border-slate-200 px-3.5 py-2.5 text-xs text-slate-800 focus:border-navy focus:outline-none"
          />
        </div>
      </section>

      {/* Bottom Save Bar */}
      <div className="flex items-center justify-end gap-3 rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
        <button
          type="button"
          onClick={() => router.push('/admin/experts')}
          className="rounded-lg border border-slate-200 px-5 py-2.5 text-xs font-semibold text-slate-600 hover:bg-slate-50"
        >
          취소
        </button>
        <button
          type="submit"
          className="flex items-center gap-1.5 rounded-lg bg-navy px-6 py-2.5 text-xs font-bold text-white hover:bg-primary transition shadow-md"
        >
          <Save size={16} />
          자문 결과 저장
        </button>
      </div>
    </form>
  );
}
