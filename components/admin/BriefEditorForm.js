'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { briefs as initialBriefs } from '@/data/briefs';
import {
  Save,
  ArrowLeft,
  Plus,
  Trash2,
  Image as ImageIcon,
  FileText,
  Tag,
  CheckCircle2,
  HelpCircle,
  TrendingUp,
} from 'lucide-react';

export default function BriefEditorForm({ briefId = null, isNew = false }) {
  const router = useRouter();
  const [briefList, setBriefList] = useState([]);
  const [savedSuccess, setSavedSuccess] = useState(false);

  const [formData, setFormData] = useState({
    id: '',
    title: '',
    category: '공항·물류·관광',
    date: new Date().toISOString().slice(0, 10).replace(/-/g, '.'),
    summary: '',
    body: '',
    vision: '',
    theme: 'from-[#0A1F44] to-[#1F3A63]',
    image: '/imgs/default_brief.jpg',
    keywords: ['글로벌 허브', '항공산업', '경제성'],
    background: [''],
    keyQuestions: [''],
    effects: [''],
    gallery: [{ label: '', src: '' }],
    hwp: { name: '', path: '' },
  });

  useEffect(() => {
    let currentList = initialBriefs;
    const saved = localStorage.getItem('admin_data_briefs');
    if (saved) {
      try {
        currentList = JSON.parse(saved);
      } catch (e) {
        currentList = initialBriefs;
      }
    }
    setBriefList(currentList);

    if (isNew) {
      const nextNum = currentList.length + 1;
      const nextId = `B${String(nextNum).padStart(3, '0')}`;
      setFormData((prev) => ({ ...prev, id: nextId }));
    } else if (briefId) {
      const target = currentList.find((b) => b.id === briefId);
      if (target) {
        setFormData({
          id: target.id || briefId,
          title: target.title || '',
          category: target.category || '공항·물류·관광',
          date: target.date || '',
          summary: target.summary || '',
          body: target.body || '',
          vision: target.vision || '',
          theme: target.theme || 'from-[#0A1F44] to-[#1F3A63]',
          image: target.image || '/imgs/default_brief.jpg',
          keywords: target.keywords?.length ? target.keywords : ['글로벌 허브'],
          background: target.background?.length ? target.background : [''],
          keyQuestions: target.keyQuestions?.length ? target.keyQuestions : [''],
          effects: target.effects?.length ? target.effects : [''],
          gallery: target.gallery?.length ? target.gallery : [{ label: '', src: '' }],
          hwp: target.hwp || { name: '', path: '' },
        });
      }
    }
  }, [briefId, isNew]);

  const handleArrayChange = (field, index, value) => {
    const newArr = [...formData[field]];
    newArr[index] = value;
    setFormData({ ...formData, [field]: newArr });
  };

  const handleAddArrayItem = (field, defaultValue = '') => {
    setFormData({ ...formData, [field]: [...formData[field], defaultValue] });
  };

  const handleRemoveArrayItem = (field, index) => {
    if (formData[field].length <= 1) return;
    const newArr = formData[field].filter((_, i) => i !== index);
    setFormData({ ...formData, [field]: newArr });
  };

  const handleGalleryChange = (index, key, value) => {
    const newGal = [...formData.gallery];
    newGal[index] = { ...newGal[index], [key]: value };
    setFormData({ ...formData, gallery: newGal });
  };

  const handleSave = (e) => {
    e.preventDefault();
    if (!formData.title) return alert('브리프 제목을 입력해 주세요.');

    let newList = [...briefList];
    if (isNew) {
      newList = [formData, ...newList];
    } else {
      newList = newList.map((b) => (b.id === formData.id ? formData : b));
    }

    localStorage.setItem('admin_data_briefs', JSON.stringify(newList));
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 3000);
    alert('브리프 보고서 항목이 저장되었습니다.');
    router.push('/admin/briefs');
  };

  return (
    <form onSubmit={handleSave} className="space-y-8 pb-24 max-w-5xl mx-auto">
      {/* Header Control Bar (Non-floating) */}
      <div className="flex items-center justify-between gap-4 rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => router.push('/admin/briefs')}
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-100 transition"
          >
            <ArrowLeft size={18} />
          </button>
          <div>
            <h2 className="text-base font-bold text-slate-900">
              {isNew ? '신규 브리프 발간' : `브리프 전체 항목 편집 (${formData.id})`}
            </h2>
            <p className="text-xs text-slate-500">{formData.title || '제목 미입력'}</p>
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
            onClick={() => router.push('/admin/briefs')}
            className="rounded-lg border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-50"
          >
            취소
          </button>
          <button
            type="submit"
            className="flex items-center gap-1.5 rounded-lg bg-navy px-5 py-2 text-xs font-bold text-white hover:bg-primary transition shadow-md"
          >
            <Save size={16} />
            전체 항목 저장하기
          </button>
        </div>
      </div>

      {/* SECTION 1: 기본 정보 */}
      <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm space-y-4">
        <div className="flex items-center gap-2 border-b border-slate-100 pb-3 text-navy font-bold">
          <FileText size={18} />
          <h3 className="text-sm font-bold text-slate-900">1. 브리프 기본 정보</h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">브리프 ID *</label>
            <input
              type="text"
              required
              readOnly={!isNew}
              value={formData.id}
              onChange={(e) => setFormData({ ...formData, id: e.target.value })}
              className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-bold text-slate-700"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">카테고리</label>
            <input
              type="text"
              placeholder="예: 공항·물류·관광, 의료·바이오"
              value={formData.category}
              onChange={(e) => setFormData({ ...formData, category: e.target.value })}
              className="w-full rounded-lg border border-slate-200 px-3 py-2 text-xs text-slate-800 focus:border-navy focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">발간일</label>
            <input
              type="text"
              value={formData.date}
              onChange={(e) => setFormData({ ...formData, date: e.target.value })}
              className="w-full rounded-lg border border-slate-200 px-3 py-2 text-xs text-slate-800 focus:border-navy focus:outline-none"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-600 mb-1">브리프 제목 *</label>
          <input
            type="text"
            required
            placeholder="예: 새만금 국제공항 브리프"
            value={formData.title}
            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            className="w-full rounded-lg border border-slate-200 px-3.5 py-2 text-xs font-bold text-slate-900 focus:border-navy focus:outline-none"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-600 mb-1">대표 이미지 경로</label>
          <input
            type="text"
            placeholder="/imgs/새만금 국제공항브리프.jpg"
            value={formData.image}
            onChange={(e) => setFormData({ ...formData, image: e.target.value })}
            className="w-full rounded-lg border border-slate-200 px-3 py-2 text-xs text-slate-800 focus:border-navy focus:outline-none"
          />
        </div>
      </section>

      {/* SECTION 2: 요약 & 본문 & 핵심 비전 */}
      <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm space-y-4">
        <div className="flex items-center gap-2 border-b border-slate-100 pb-3 text-navy font-bold">
          <TrendingUp size={18} />
          <h3 className="text-sm font-bold text-slate-900">2. 요약 설명 & 본문 & 비전</h3>
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-600 mb-1">핵심 요약 설명</label>
          <textarea
            rows={2}
            placeholder="새만금 신공항 개항에 따른 물류·관광 산업 기회를 분석합니다."
            value={formData.summary}
            onChange={(e) => setFormData({ ...formData, summary: e.target.value })}
            className="w-full rounded-lg border border-slate-200 px-3.5 py-2 text-xs text-slate-800 focus:border-navy focus:outline-none"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-600 mb-1">본문 상세 내용</label>
          <textarea
            rows={4}
            placeholder="브리프 상세 설명 및 배경 서술"
            value={formData.body}
            onChange={(e) => setFormData({ ...formData, body: e.target.value })}
            className="w-full rounded-lg border border-slate-200 px-3.5 py-2 text-xs text-slate-800 focus:border-navy focus:outline-none"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-600 mb-1">추진 비전</label>
          <textarea
            rows={2}
            placeholder="예: 새만금 국제공항을 중심으로 항공산업 클러스터를 구축하여 전북의 새로운 성장엔진을 만든다."
            value={formData.vision}
            onChange={(e) => setFormData({ ...formData, vision: e.target.value })}
            className="w-full rounded-lg border border-slate-200 px-3.5 py-2 text-xs font-medium text-navy focus:border-navy focus:outline-none"
          />
        </div>
      </section>

      {/* SECTION 3: 키워드 / 해시태그 */}
      <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm space-y-3">
        <div className="flex items-center gap-2 border-b border-slate-100 pb-3 text-navy font-bold">
          <Tag size={18} />
          <h3 className="text-sm font-bold text-slate-900">3. 키워드 / 해시태그</h3>
        </div>

        <div>
          <input
            type="text"
            placeholder="글로벌 허브, 항공산업, 경제성, 지속가능성 (쉼표로 구분)"
            value={Array.isArray(formData.keywords) ? formData.keywords.join(', ') : formData.keywords}
            onChange={(e) =>
              setFormData({
                ...formData,
                keywords: e.target.value.split(',').map((k) => k.trim()),
              })
            }
            className="w-full rounded-lg border border-slate-200 px-3.5 py-2 text-xs font-medium text-slate-800 focus:border-navy focus:outline-none"
          />
        </div>
      </section>

      {/* SECTION 4: 배경 & 한계 & 쟁점질문 */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Background */}
        <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h3 className="text-sm font-bold text-slate-900">4. 정책 배경 및 현황 한계</h3>
            <button
              type="button"
              onClick={() => handleAddArrayItem('background')}
              className="flex items-center gap-1 text-xs font-bold text-navy hover:text-cyan"
            >
              <Plus size={15} /> 항목 추가
            </button>
          </div>

          <div className="space-y-3">
            {formData.background.map((bg, idx) => (
              <div key={idx} className="flex items-center gap-2">
                <span className="text-xs font-bold text-slate-400 w-5">{idx + 1}.</span>
                <input
                  type="text"
                  placeholder="예: 위치·규모: 새만금 내부, 활주로 2본 예정"
                  value={bg}
                  onChange={(e) => handleArrayChange('background', idx, e.target.value)}
                  className="flex-1 rounded-lg border border-slate-200 px-3 py-1.5 text-xs text-slate-800 focus:border-navy focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => handleRemoveArrayItem('background', idx)}
                  className="p-1 text-slate-400 hover:text-red-600"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            ))}
          </div>
        </section>

        {/* Key Questions */}
        <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h3 className="text-sm font-bold text-slate-900">5. 핵심 질문 및 쟁점</h3>
            <button
              type="button"
              onClick={() => handleAddArrayItem('keyQuestions')}
              className="flex items-center gap-1 text-xs font-bold text-navy hover:text-cyan"
            >
              <Plus size={15} /> 질문 추가
            </button>
          </div>

          <div className="space-y-3">
            {formData.keyQuestions.map((kq, idx) => (
              <div key={idx} className="flex items-center gap-2">
                <span className="text-xs font-bold text-slate-400 w-5">{idx + 1}.</span>
                <input
                  type="text"
                  placeholder="예: 새만금 공항의 최적 기능과 역할은 무엇인가?"
                  value={kq}
                  onChange={(e) => handleArrayChange('keyQuestions', idx, e.target.value)}
                  className="flex-1 rounded-lg border border-slate-200 px-3 py-1.5 text-xs text-slate-800 focus:border-navy focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => handleRemoveArrayItem('keyQuestions', idx)}
                  className="p-1 text-slate-400 hover:text-red-600"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* SECTION 6: 기대 효과 */}
      <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm space-y-4">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <h3 className="text-sm font-bold text-slate-900">6. 기대 효과</h3>
          <button
            type="button"
            onClick={() => handleAddArrayItem('effects')}
            className="flex items-center gap-1 text-xs font-bold text-navy hover:text-cyan"
          >
            <Plus size={15} /> 기대효과 추가
          </button>
        </div>

        <div className="space-y-3">
          {formData.effects.map((eff, idx) => (
            <div key={idx} className="flex items-center gap-2">
              <span className="text-xs font-bold text-slate-400 w-5">{idx + 1}.</span>
              <input
                type="text"
                placeholder="예: 항공산업 클러스터 구축으로 지역경제 활성화"
                value={eff}
                onChange={(e) => handleArrayChange('effects', idx, e.target.value)}
                className="flex-1 rounded-lg border border-slate-200 px-3 py-2 text-xs text-slate-800 focus:border-navy focus:outline-none"
              />
              <button
                type="button"
                onClick={() => handleRemoveArrayItem('effects', idx)}
                className="p-1.5 text-slate-400 hover:text-red-600"
              >
                <Trash2 size={16} />
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 7: 갤러리 */}
      <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm space-y-4">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <h3 className="text-sm font-bold text-slate-900">7. 자료 이미지 갤러리</h3>
          <button
            type="button"
            onClick={() =>
              setFormData({
                ...formData,
                gallery: [...formData.gallery, { label: '', src: '' }],
              })
            }
            className="flex items-center gap-1 text-xs font-bold text-navy hover:text-cyan"
          >
            <Plus size={15} /> 이미지 추가
          </button>
        </div>

        <div className="space-y-3">
          {formData.gallery.map((g, idx) => (
            <div key={idx} className="flex items-center gap-3 bg-slate-50 p-3 rounded-lg border border-slate-200">
              <input
                type="text"
                placeholder="라벨 (예: 로드맵, 리서치)"
                value={g.label}
                onChange={(e) => handleGalleryChange(idx, 'label', e.target.value)}
                className="w-44 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-bold text-slate-800"
              />
              <input
                type="text"
                placeholder="이미지 경로 (예: /datas/b이미지/b1 로드맵.png)"
                value={g.src}
                onChange={(e) => handleGalleryChange(idx, 'src', e.target.value)}
                className="flex-1 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs text-slate-800"
              />
              <button
                type="button"
                onClick={() => {
                  if (formData.gallery.length <= 1) return;
                  setFormData({
                    ...formData,
                    gallery: formData.gallery.filter((_, i) => i !== idx),
                  });
                }}
                className="p-1.5 text-slate-400 hover:text-red-600"
              >
                <Trash2 size={16} />
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Bottom Save Bar */}
      <div className="flex items-center justify-end gap-3 rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
        <button
          type="button"
          onClick={() => router.push('/admin/briefs')}
          className="rounded-lg border border-slate-200 px-5 py-2.5 text-xs font-semibold text-slate-600 hover:bg-slate-50"
        >
          취소
        </button>
        <button
          type="submit"
          className="flex items-center gap-1.5 rounded-lg bg-navy px-6 py-2.5 text-xs font-bold text-white hover:bg-primary transition shadow-md"
        >
          <Save size={16} />
          브리프 전체 저장
        </button>
      </div>
    </form>
  );
}
