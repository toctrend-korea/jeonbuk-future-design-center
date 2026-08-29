'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { projects as initialProjects } from '@/data/projects';
import {
  Save,
  ArrowLeft,
  Plus,
  Trash2,
  Image as ImageIcon,
  FileText,
  Tag,
  Building2,
  AlertTriangle,
  Lightbulb,
  Gem,
  Calendar,
  Layers,
  FolderKanban,
  CheckCircle2,
  FileDown,
} from 'lucide-react';

export default function ProjectEditorForm({ projectId = null, isNew = false }) {
  const router = useRouter();
  const [projectList, setProjectList] = useState([]);
  const [savedSuccess, setSavedSuccess] = useState(false);

  // Full Project State Schema matching exact user fields
  const [formData, setFormData] = useState({
    id: '',
    title: '',
    subtitle: '',
    quote: '',
    status: '기획중',
    progress: 10,
    summary: '',
    image: '/imgs/default.jpg',
    theme: 'from-[#1F3A63] to-[#0A1F44]',
    overview: {
      location: '',
      period: '',
      structure: '',
      coreAsset: '',
      budget: '',
      method: '',
      goal: '',
    },
    tags: ['도시재생', '공공자산', '법률자문'],
    problems: [''],
    solutions: [''],
    coreValues: [{ title: '', desc: '' }],
    effects: [''],
    timeline: [{ phase: '1단계', period: '', items: [''] }],
    partners: [{ category: '행정', org: '' }],
    gallery: [{ label: '', src: '' }],
    hwp: { name: '', path: '' },
  });

  useEffect(() => {
    let currentList = initialProjects;
    const saved = localStorage.getItem('admin_data_projects');
    if (saved) {
      try {
        currentList = JSON.parse(saved);
      } catch (e) {
        currentList = initialProjects;
      }
    }
    setProjectList(currentList);

    if (isNew) {
      const nextNum = currentList.length + 1;
      const nextId = `P${String(nextNum).padStart(3, '0')}`;
      setFormData((prev) => ({ ...prev, id: nextId }));
    } else if (projectId) {
      const target = currentList.find((p) => p.id === projectId);
      if (target) {
        setFormData({
          id: target.id || projectId,
          title: target.title || '',
          subtitle: target.subtitle || '',
          quote: target.quote || '',
          status: target.status || '기획중',
          progress: target.progress || 0,
          summary: target.summary || '',
          image: target.image || '/imgs/default.jpg',
          theme: target.theme || 'from-[#1F3A63] to-[#0A1F44]',
          overview: {
            location: target.overview?.location || '',
            period: target.overview?.period || '',
            structure: target.overview?.structure || '',
            coreAsset: target.overview?.coreAsset || '',
            budget: target.overview?.budget || '',
            method: target.overview?.method || target.overview?.structure || '',
            goal: target.overview?.goal || '',
          },
          tags: target.tags?.length ? target.tags : ['도시재생', '공공자산'],
          problems: target.problems?.length ? target.problems : [''],
          solutions: target.solutions?.length ? target.solutions : [''],
          coreValues: target.coreValues?.length ? target.coreValues : [{ title: '', desc: '' }],
          effects: target.effects?.length ? target.effects : [''],
          timeline: target.timeline?.length ? target.timeline : [{ phase: '1단계', period: '', items: [''] }],
          partners: target.partners?.length ? target.partners : [{ category: '', org: '' }],
          gallery: target.gallery?.length ? target.gallery : [{ label: '', src: '' }],
          hwp: target.hwp || { name: '', path: '' },
        });
      }
    }
  }, [projectId, isNew]);

  // Array item helper functions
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

  // CoreValues helper
  const handleCoreValueChange = (index, key, value) => {
    const newCV = [...formData.coreValues];
    newCV[index] = { ...newCV[index], [key]: value };
    setFormData({ ...formData, coreValues: newCV });
  };

  // Gallery helper
  const handleGalleryChange = (index, key, value) => {
    const newGal = [...formData.gallery];
    newGal[index] = { ...newGal[index], [key]: value };
    setFormData({ ...formData, gallery: newGal });
  };

  // Save handler
  const handleSave = (e) => {
    e.preventDefault();
    if (!formData.title) {
      alert('프로젝트 제목을 입력해 주세요.');
      return;
    }

    let newList = [...projectList];
    if (isNew) {
      newList = [formData, ...newList];
    } else {
      newList = newList.map((p) => (p.id === formData.id ? formData : p));
    }

    localStorage.setItem('admin_data_projects', JSON.stringify(newList));
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 3000);
    alert('프로젝트의 모든 항목이 성공적으로 저장되었습니다!');
    router.push('/admin/projects');
  };

  return (
    <form onSubmit={handleSave} className="space-y-8 pb-24 max-w-5xl mx-auto">
      {/* Header Control Bar */}
      <div className="flex items-center justify-between gap-4 rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => router.push('/admin/projects')}
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-100 transition"
          >
            <ArrowLeft size={18} />
          </button>
          <div>
            <h2 className="text-base font-bold text-slate-900">
              {isNew ? '신규 프로젝트 등록' : `프로젝트 전체 항목 편집 (${formData.id})`}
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
            onClick={() => router.push('/admin/projects')}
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

      {/* Quick Section Navigation Links */}
      <div className="flex flex-wrap gap-2 p-3 rounded-xl border border-slate-200 bg-white shadow-sm text-xs font-semibold text-slate-600">
        <span className="text-slate-400 font-bold self-center mr-1">빠른 이동:</span>
        <a href="#sec-basic" className="rounded-md bg-slate-100 px-2.5 py-1 hover:bg-navy hover:text-white transition">기본정보</a>
        <a href="#sec-overview" className="rounded-md bg-slate-100 px-2.5 py-1 hover:bg-navy hover:text-white transition">📌 사업개요</a>
        <a href="#sec-hashtags" className="rounded-md bg-slate-100 px-2.5 py-1 hover:bg-navy hover:text-white transition">🏷️ 해시태그</a>
        <a href="#sec-problems" className="rounded-md bg-slate-100 px-2.5 py-1 hover:bg-navy hover:text-white transition">🚨 문제인식</a>
        <a href="#sec-solutions" className="rounded-md bg-slate-100 px-2.5 py-1 hover:bg-navy hover:text-white transition">💡 해결방안</a>
        <a href="#sec-values" className="rounded-md bg-slate-100 px-2.5 py-1 hover:bg-navy hover:text-white transition">💎 핵심가치</a>
        <a href="#sec-gallery" className="rounded-md bg-slate-100 px-2.5 py-1 hover:bg-navy hover:text-white transition">🖼️ 자료이미지</a>
        <a href="#sec-timeline" className="rounded-md bg-slate-100 px-2.5 py-1 hover:bg-navy hover:text-white transition">📅 추진현황</a>
      </div>

      {/* SECTION 1: 기본 정보 */}
      <section id="sec-basic" className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm space-y-4">
        <div className="flex items-center gap-2 border-b border-slate-100 pb-3 text-navy font-bold">
          <FolderKanban size={18} />
          <h3 className="text-sm font-bold text-slate-900">1. 프로젝트 기본 정보</h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">프로젝트 ID *</label>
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
            <label className="block text-xs font-semibold text-slate-600 mb-1">진행 상태</label>
            <select
              value={formData.status}
              onChange={(e) => setFormData({ ...formData, status: e.target.value })}
              className="w-full rounded-lg border border-slate-200 px-3 py-2 text-xs text-slate-800 focus:border-navy focus:outline-none bg-white"
            >
              <option value="기획중">기획중</option>
              <option value="협의중">협의중</option>
              <option value="설계중">설계중</option>
              <option value="진행중">진행중</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">진척률 ({formData.progress}%)</label>
            <div className="flex items-center gap-3">
              <input
                type="range"
                min="0"
                max="100"
                value={formData.progress}
                onChange={(e) => setFormData({ ...formData, progress: Number(e.target.value) })}
                className="w-full accent-navy"
              />
              <span className="text-xs font-bold text-slate-700 w-8">{formData.progress}%</span>
            </div>
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-600 mb-1">프로젝트 제목 *</label>
          <input
            type="text"
            required
            placeholder="예: 자임추모공원 정상화 프로젝트"
            value={formData.title}
            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            className="w-full rounded-lg border border-slate-200 px-3.5 py-2 text-xs font-bold text-slate-900 focus:border-navy focus:outline-none"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-600 mb-1">부제목 / 서브 타이틀</label>
          <input
            type="text"
            placeholder="예: 전북 공공추모 인프라 자산화 프로젝트"
            value={formData.subtitle}
            onChange={(e) => setFormData({ ...formData, subtitle: e.target.value })}
            className="w-full rounded-lg border border-slate-200 px-3.5 py-2 text-xs text-slate-800 focus:border-navy focus:outline-none"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-600 mb-1">대표 슬로건 (Quote)</label>
          <input
            type="text"
            placeholder="예: 전북 도민의 마지막을 존엄하게, 미래를 자산으로 연결합니다."
            value={formData.quote}
            onChange={(e) => setFormData({ ...formData, quote: e.target.value })}
            className="w-full rounded-lg border border-slate-200 px-3.5 py-2 text-xs text-slate-800 focus:border-navy focus:outline-none"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-600 mb-1">핵심 요약 설명</label>
          <textarea
            rows={2}
            placeholder="프로젝트 요약을 입력하세요."
            value={formData.summary}
            onChange={(e) => setFormData({ ...formData, summary: e.target.value })}
            className="w-full rounded-lg border border-slate-200 px-3.5 py-2 text-xs text-slate-800 focus:border-navy focus:outline-none"
          />
        </div>
      </section>

      {/* SECTION 2: 📌 프로젝트 개요 (Overview) */}
      <section id="sec-overview" className="rounded-xl border-2 border-navy/20 bg-white p-6 shadow-sm space-y-4">
        <div className="flex items-center gap-2 border-b border-slate-100 pb-3 text-navy">
          <Building2 size={18} />
          <h3 className="text-sm font-bold text-slate-900">2. 📌 프로젝트 개요 (Overview)</h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">위치 (Location)</label>
            <input
              type="text"
              placeholder="예: 전북특별자치도 전주시 덕진구"
              value={formData.overview.location}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  overview: { ...formData.overview, location: e.target.value },
                })
              }
              className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-xs font-medium text-slate-900 focus:border-navy focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">사업기간 (Period)</label>
            <input
              type="text"
              placeholder="예: 2026년 ~ 2038년 (13년)"
              value={formData.overview.period}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  overview: { ...formData.overview, period: e.target.value },
                })
              }
              className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-xs font-medium text-slate-900 focus:border-navy focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">사업구조 (Structure)</label>
            <input
              type="text"
              placeholder="예: SPC 설립 → 자산취득/정상화 → 운영 → 공공기부채납"
              value={formData.overview.structure}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  overview: { ...formData.overview, structure: e.target.value },
                })
              }
              className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-xs font-medium text-slate-900 focus:border-navy focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">핵심자산 (Core Asset)</label>
            <input
              type="text"
              placeholder="예: 장사시설(승화시설, 자연장지 등) 및 부대시설"
              value={formData.overview.coreAsset}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  overview: { ...formData.overview, coreAsset: e.target.value },
                })
              }
              className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-xs font-medium text-slate-900 focus:border-navy focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">총사업비 (Total Budget)</label>
            <input
              type="text"
              placeholder="예: 약 1,200억 원 (추정)"
              value={formData.overview.budget}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  overview: { ...formData.overview, budget: e.target.value },
                })
              }
              className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-xs font-bold text-navy focus:border-navy focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">사업방식 / 추진방식 (Method)</label>
            <input
              type="text"
              placeholder="예: 민간투자 + STO 유동화 + 공공기부채납"
              value={formData.overview.method}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  overview: { ...formData.overview, method: e.target.value },
                })
              }
              className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-xs font-medium text-slate-900 focus:border-navy focus:outline-none"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-700 mb-1">사업 목표 (Goal)</label>
          <textarea
            rows={2}
            placeholder="예: 전주 공공 승화원 대체, 도민 장사복지 실현 및 공공자산화"
            value={formData.overview.goal}
            onChange={(e) =>
              setFormData({
                ...formData,
                overview: { ...formData.overview, goal: e.target.value },
              })
            }
            className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-xs font-medium text-slate-900 focus:border-navy focus:outline-none"
          />
        </div>
      </section>

      {/* SECTION 3: 🏷️ 해시태그 (Hashtags) */}
      <section id="sec-hashtags" className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm space-y-3">
        <div className="flex items-center gap-2 border-b border-slate-100 pb-3 text-navy">
          <Tag size={18} />
          <h3 className="text-sm font-bold text-slate-900">3. 🏷️ 해시태그 / 키워드 (#도시재생, #공공자산 등)</h3>
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-600 mb-1">
            해시태그 목록 (쉼표 , 로 구분하여 입력)
          </label>
          <input
            type="text"
            placeholder="도시재생, 공공자산, 법률자문, STO"
            value={Array.isArray(formData.tags) ? formData.tags.join(', ') : formData.tags}
            onChange={(e) =>
              setFormData({
                ...formData,
                tags: e.target.value.split(',').map((t) => t.trim().replace(/^#/, '')),
              })
            }
            className="w-full rounded-lg border border-slate-200 px-3.5 py-2 text-xs font-medium text-slate-800 focus:border-navy focus:outline-none"
          />
          <div className="mt-2 flex flex-wrap gap-1.5">
            {(Array.isArray(formData.tags) ? formData.tags : []).map(
              (tag, idx) =>
                tag && (
                  <span
                    key={idx}
                    className="inline-flex items-center rounded-md bg-cyan/15 px-2.5 py-1 text-xs font-bold text-navy"
                  >
                    #{tag}
                  </span>
                )
            )}
          </div>
        </div>
      </section>

      {/* SECTION 4: 🚨 문제 인식 & 💡 해결 방안 */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Problems */}
        <section id="sec-problems" className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <div className="flex items-center gap-2 text-amber-600">
              <AlertTriangle size={18} />
              <h3 className="text-sm font-bold text-slate-900">4. 🚨 문제 인식 (Problems)</h3>
            </div>
            <button
              type="button"
              onClick={() => handleAddArrayItem('problems')}
              className="flex items-center gap-1 text-xs font-bold text-navy hover:text-cyan"
            >
              <Plus size={15} /> 문제 추가
            </button>
          </div>

          <div className="space-y-3">
            {formData.problems.map((prob, idx) => (
              <div key={idx} className="flex items-start gap-2">
                <span className="text-xs font-bold text-slate-400 pt-2 w-5">{idx + 1}.</span>
                <textarea
                  rows={2}
                  placeholder="예: 전주 공공 승화원 포화 임박 (3년 내 만장 예상)"
                  value={prob}
                  onChange={(e) => handleArrayChange('problems', idx, e.target.value)}
                  className="flex-1 rounded-lg border border-slate-200 px-3 py-1.5 text-xs text-slate-800 focus:border-navy focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => handleRemoveArrayItem('problems', idx)}
                  className="pt-2 text-slate-400 hover:text-red-600"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            ))}
          </div>
        </section>

        {/* Solutions */}
        <section id="sec-solutions" className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <div className="flex items-center gap-2 text-emerald-600">
              <Lightbulb size={18} />
              <h3 className="text-sm font-bold text-slate-900">5. 💡 해결 방안 / 해결 방향</h3>
            </div>
            <button
              type="button"
              onClick={() => handleAddArrayItem('solutions')}
              className="flex items-center gap-1 text-xs font-bold text-navy hover:text-cyan"
            >
              <Plus size={15} /> 방안 추가
            </button>
          </div>

          <div className="space-y-3">
            {formData.solutions.map((sol, idx) => (
              <div key={idx} className="flex items-start gap-2">
                <span className="text-xs font-bold text-slate-400 pt-2 w-5">{idx + 1}.</span>
                <textarea
                  rows={2}
                  placeholder="예: 소유분쟁 해결 및 인허가 정상화"
                  value={sol}
                  onChange={(e) => handleArrayChange('solutions', idx, e.target.value)}
                  className="flex-1 rounded-lg border border-slate-200 px-3 py-1.5 text-xs text-slate-800 focus:border-navy focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => handleRemoveArrayItem('solutions', idx)}
                  className="pt-2 text-slate-400 hover:text-red-600"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* SECTION 5: 💎 핵심 가치 */}
      <section id="sec-values" className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm space-y-4">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <div className="flex items-center gap-2 text-indigo-600">
            <Gem size={18} />
            <h3 className="text-sm font-bold text-slate-900">6. 💎 핵심 가치 (Core Values - 제목 + 설명 셋)</h3>
          </div>
          <button
            type="button"
            onClick={() =>
              setFormData({
                ...formData,
                coreValues: [...formData.coreValues, { title: '', desc: '' }],
              })
            }
            className="flex items-center gap-1 text-xs font-bold text-navy hover:text-cyan"
          >
            <Plus size={15} /> 핵심가치 추가
          </button>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {formData.coreValues.map((cv, idx) => (
            <div key={idx} className="rounded-xl border border-slate-200 p-4 bg-slate-50/60 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-navy">핵심 가치 #{idx + 1}</span>
                <button
                  type="button"
                  onClick={() => {
                    if (formData.coreValues.length <= 1) return;
                    setFormData({
                      ...formData,
                      coreValues: formData.coreValues.filter((_, i) => i !== idx),
                    });
                  }}
                  className="text-xs text-slate-400 hover:text-red-600"
                >
                  삭제
                </button>
              </div>
              <input
                type="text"
                placeholder="가치 제목 (예: 도민 장사복지 실현)"
                value={cv.title}
                onChange={(e) => handleCoreValueChange(idx, 'title', e.target.value)}
                className="w-full rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-bold text-slate-900 focus:border-navy focus:outline-none"
              />
              <input
                type="text"
                placeholder="상세 설명 (예: 합리적 비용의 공적 장사서비스 제공)"
                value={cv.desc}
                onChange={(e) => handleCoreValueChange(idx, 'desc', e.target.value)}
                className="w-full rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs text-slate-700 focus:border-navy focus:outline-none"
              />
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 6: 🖼️ 자료 이미지 갤러리 */}
      <section id="sec-gallery" className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm space-y-4">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <div className="flex items-center gap-2 text-cyan">
            <ImageIcon size={18} />
            <h3 className="text-sm font-bold text-slate-900">7. 🖼️ 자료 이미지 갤러리</h3>
          </div>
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
            <Plus size={15} /> 이미지 항목 추가
          </button>
        </div>

        <div className="space-y-3">
          {formData.gallery.map((g, idx) => (
            <div key={idx} className="flex items-center gap-3 bg-slate-50 p-3 rounded-lg border border-slate-200">
              <input
                type="text"
                placeholder="이미지 라벨 (예: 프로젝트 카드, 아키텍처)"
                value={g.label}
                onChange={(e) => handleGalleryChange(idx, 'label', e.target.value)}
                className="w-44 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-bold text-slate-800 focus:border-navy"
              />
              <input
                type="text"
                placeholder="이미지 파일 경로 (예: /datas/P이미지/p1 프로젝트.png)"
                value={g.src}
                onChange={(e) => handleGalleryChange(idx, 'src', e.target.value)}
                className="flex-1 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs text-slate-800 focus:border-navy"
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

      {/* SECTION 7: 📅 추진 현황 (Timeline) */}
      <section id="sec-timeline" className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm space-y-4">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <div className="flex items-center gap-2 text-blue-600">
            <Calendar size={18} />
            <h3 className="text-sm font-bold text-slate-900">8. 📅 추진 현황 / 추진 단계 (Timeline)</h3>
          </div>
          <button
            type="button"
            onClick={() =>
              setFormData({
                ...formData,
                timeline: [
                  ...formData.timeline,
                  { phase: `${formData.timeline.length + 1}단계`, period: '', items: [''] },
                ],
              })
            }
            className="flex items-center gap-1 text-xs font-bold text-navy hover:text-cyan"
          >
            <Plus size={15} /> 추진 단계 추가
          </button>
        </div>

        <div className="space-y-4">
          {formData.timeline.map((tl, idx) => (
            <div key={idx} className="rounded-xl border border-slate-200 p-4 bg-slate-50/50 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-navy">{tl.phase || `단계 #${idx + 1}`}</span>
                <button
                  type="button"
                  onClick={() => {
                    if (formData.timeline.length <= 1) return;
                    setFormData({
                      ...formData,
                      timeline: formData.timeline.filter((_, i) => i !== idx),
                    });
                  }}
                  className="text-xs text-slate-400 hover:text-red-600"
                >
                  단계 삭제
                </button>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-semibold text-slate-500 mb-1">단계 명칭</label>
                  <input
                    type="text"
                    placeholder="예: 1단계"
                    value={tl.phase}
                    onChange={(e) => {
                      const newTL = [...formData.timeline];
                      newTL[idx].phase = e.target.value;
                      setFormData({ ...formData, timeline: newTL });
                    }}
                    className="w-full rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-bold text-slate-800"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-slate-500 mb-1">기간</label>
                  <input
                    type="text"
                    placeholder="예: 2026~2027"
                    value={tl.period}
                    onChange={(e) => {
                      const newTL = [...formData.timeline];
                      newTL[idx].period = e.target.value;
                      setFormData({ ...formData, timeline: newTL });
                    }}
                    className="w-full rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs text-slate-800"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 9: 🌟 추진현황 - 기대 효과 (Expected Effects) */}
      <section id="sec-effects" className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm space-y-4">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <div className="flex items-center gap-2 text-emerald-600">
            <CheckCircle2 size={18} />
            <h3 className="text-sm font-bold text-slate-900">9. 🌟 기대 효과 (추진현황 하단 노출)</h3>
          </div>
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
                placeholder="예: 도민 편의 증대 — 안정적 장사 인프라 확보"
                value={eff}
                onChange={(e) => handleArrayChange('effects', idx, e.target.value)}
                className="flex-1 rounded-lg border border-slate-200 px-3 py-2 text-xs font-medium text-slate-800 focus:border-navy focus:outline-none"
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

      {/* SECTION 10: 🤝 사업 참여 및 협력 (Partners) */}
      <section id="sec-partners" className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm space-y-4">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <div className="flex items-center gap-2 text-indigo-600">
            <Building2 size={18} />
            <h3 className="text-sm font-bold text-slate-900">10. 🤝 사업 참여 및 협력 (행정, 금융, 기술 등)</h3>
          </div>
          <button
            type="button"
            onClick={() =>
              setFormData({
                ...formData,
                partners: [...formData.partners, { category: '', org: '' }],
              })
            }
            className="flex items-center gap-1 text-xs font-bold text-navy hover:text-cyan"
          >
            <Plus size={15} /> 협력구분 추가
          </button>
        </div>

        <div className="space-y-3">
          {formData.partners.map((p, idx) => (
            <div key={idx} className="flex items-center gap-3 bg-slate-50 p-3 rounded-lg border border-slate-200">
              <input
                type="text"
                placeholder="구분 (예: 행정, 금융/투자, 기술/운영)"
                value={p.category}
                onChange={(e) => {
                  const newP = [...formData.partners];
                  newP[idx].category = e.target.value;
                  setFormData({ ...formData, partners: newP });
                }}
                className="w-36 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-bold text-slate-800 focus:border-navy"
              />
              <input
                type="text"
                placeholder="기관/기업명 (예: 전북특별자치도, 전주시)"
                value={p.org}
                onChange={(e) => {
                  const newP = [...formData.partners];
                  newP[idx].org = e.target.value;
                  setFormData({ ...formData, partners: newP });
                }}
                className="flex-1 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs text-slate-800 focus:border-navy"
              />
              <button
                type="button"
                onClick={() => {
                  if (formData.partners.length <= 1) return;
                  setFormData({
                    ...formData,
                    partners: formData.partners.filter((_, i) => i !== idx),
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
          onClick={() => router.push('/admin/projects')}
          className="rounded-lg border border-slate-200 px-5 py-2.5 text-xs font-semibold text-slate-600 hover:bg-slate-50"
        >
          취소
        </button>
        <button
          type="submit"
          className="flex items-center gap-1.5 rounded-lg bg-navy px-6 py-2.5 text-xs font-bold text-white hover:bg-primary transition shadow-md"
        >
          <Save size={16} />
          프로젝트 전체 저장
        </button>
      </div>
    </form>
  );
}
