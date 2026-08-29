'use client';

import { useState, useEffect } from 'react';
import { updates as initialUpdates, briefings as initialBriefings } from '@/data/updates';
import { Bell, Video, Plus, Edit2, Trash2, X, Save, CheckCircle2, Clock, PlayCircle } from 'lucide-react';

export default function AdminUpdatesPage() {
  const [updateList, setUpdateList] = useState([]);
  const [briefingList, setBriefingList] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingIndex, setEditingIndex] = useState(null);

  const [formData, setFormData] = useState({
    date: new Date().toISOString().slice(0, 10).replace(/-/g, '.'),
    text: '',
    status: '진행중',
  });

  useEffect(() => {
    const savedUpdates = localStorage.getItem('admin_data_updates');
    const savedBriefings = localStorage.getItem('admin_data_briefings');

    setUpdateList(savedUpdates ? JSON.parse(savedUpdates) : initialUpdates);
    setBriefingList(savedBriefings ? JSON.parse(savedBriefings) : initialBriefings);
  }, []);

  const saveUpdatesToLocal = (newList) => {
    setUpdateList(newList);
    localStorage.setItem('admin_data_updates', JSON.stringify(newList));
  };

  const handleOpenAdd = () => {
    setEditingIndex(null);
    setFormData({
      date: new Date().toISOString().slice(0, 10).replace(/-/g, '.'),
      text: '',
      status: '진행중',
    });
    setIsModalOpen(true);
  };

  const handleOpenEdit = (item, idx) => {
    setEditingIndex(idx);
    setFormData({
      date: item.date || '',
      text: item.text || '',
      status: item.status || '진행중',
    });
    setIsModalOpen(true);
  };

  const handleDelete = (idx) => {
    if (confirm('해당 소식을 삭제하시겠습니까?')) {
      const filtered = updateList.filter((_, i) => i !== idx);
      saveUpdatesToLocal(filtered);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.text) return alert('소식 내용을 입력해 주세요.');

    if (editingIndex !== null) {
      const updated = [...updateList];
      updated[editingIndex] = { ...formData };
      saveUpdatesToLocal(updated);
    } else {
      saveUpdatesToLocal([formData, ...updateList]);
    }
    setIsModalOpen(false);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
        <div>
          <h2 className="text-lg font-bold text-slate-800 flex items-center gap-2">
            <Bell size={20} className="text-navy" />
            센터 소식 및 브리핑 관리
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            메인 페이지 및 현황 페이지에 노출되는 센터 업데이트 소식 및 영상 브리핑을 관리합니다.
          </p>
        </div>

        <button
          onClick={handleOpenAdd}
          className="flex items-center gap-1.5 rounded-lg bg-navy px-4 py-2 text-xs font-bold text-white hover:bg-primary transition shadow"
        >
          <Plus size={16} />
          새 소식 등록
        </button>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Updates List Table */}
        <div className="lg:col-span-2 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
          <div className="border-b border-slate-200 bg-slate-50 px-5 py-3.5 flex items-center justify-between">
            <h3 className="text-sm font-bold text-slate-800">최근 업데이트 소식 목록</h3>
            <span className="text-xs text-slate-500 font-semibold">총 {updateList.length}건</span>
          </div>

          <table className="w-full text-left text-xs text-slate-600">
            <thead className="border-b border-slate-200 bg-slate-50 text-[11px] font-bold uppercase tracking-wider text-slate-500">
              <tr>
                <th className="px-4 py-3.5 w-28">날짜</th>
                <th className="px-4 py-3.5">업데이트 소식 내용</th>
                <th className="px-4 py-3.5 w-24">상태</th>
                <th className="px-4 py-3.5 text-right w-20">관리</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {updateList.length === 0 ? (
                <tr>
                  <td colSpan={4} className="py-8 text-center text-slate-400 font-medium">
                    등록된 소식이 없습니다.
                  </td>
                </tr>
              ) : (
                updateList.map((item, idx) => (
                  <tr key={idx} className="hover:bg-slate-50/80 transition">
                    <td className="px-4 py-3.5 font-medium text-slate-500">{item.date}</td>
                    <td className="px-4 py-3.5 font-semibold text-slate-800">{item.text}</td>
                    <td className="px-4 py-3.5">
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold ${
                          item.status === '완료'
                            ? 'bg-emerald-50 text-emerald-600'
                            : item.status === '진행중'
                            ? 'bg-amber-50 text-amber-600'
                            : 'bg-slate-100 text-slate-500'
                        }`}
                      >
                        {item.status}
                      </span>
                    </td>
                    <td className="px-4 py-3.5 text-right">
                      <div className="flex items-center justify-end gap-1">
                        <button
                          onClick={() => handleOpenEdit(item, idx)}
                          className="rounded p-1.5 text-slate-400 hover:bg-slate-100 hover:text-navy transition"
                          title="수정"
                        >
                          <Edit2 size={15} />
                        </button>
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

        {/* Video Briefings Preview Panel */}
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
              <Video size={18} className="text-navy" />
              영상 브리핑 현황
            </h3>
            <span className="text-xs text-slate-400">{briefingList.length}개</span>
          </div>

          <div className="space-y-3">
            {briefingList.map((video) => (
              <div
                key={video.id}
                className="flex items-center justify-between p-3 rounded-lg border border-slate-100 bg-slate-50 hover:bg-slate-100/80 transition"
              >
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-1.5">
                    <span className="text-[10px] font-bold text-slate-400">{video.id}</span>
                    <h4 className="text-xs font-bold text-slate-800 truncate">{video.title}</h4>
                  </div>
                  <div className="mt-1 flex items-center gap-2 text-[11px] text-slate-500">
                    <span>{video.date}</span>
                    <span>•</span>
                    <span className="flex items-center gap-1 text-cyan font-semibold">
                      <PlayCircle size={12} /> {video.duration}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl space-y-5">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-base font-bold text-slate-900">
                {editingIndex !== null ? '센터 소식 수정' : '새 센터 소식 등록'}
              </h3>
              <button
                onClick={() => setIsModalOpen(false)}
                className="rounded-lg p-1 text-slate-400 hover:bg-slate-100"
              >
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">날짜</label>
                  <input
                    type="text"
                    required
                    value={formData.date}
                    onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                    className="w-full rounded-lg border border-slate-200 px-3 py-2 text-xs text-slate-800 focus:border-navy focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">상태</label>
                  <select
                    value={formData.status}
                    onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                    className="w-full rounded-lg border border-slate-200 px-3 py-2 text-xs text-slate-800 focus:border-navy focus:outline-none bg-white"
                  >
                    <option value="완료">완료</option>
                    <option value="진행중">진행중</option>
                    <option value="예정">예정</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">소식 내용 *</label>
                <textarea
                  rows={3}
                  required
                  placeholder="예: P001 자임추모공원 법률자문 완료"
                  value={formData.text}
                  onChange={(e) => setFormData({ ...formData, text: e.target.value })}
                  className="w-full rounded-lg border border-slate-200 px-3 py-2 text-xs text-slate-800 focus:border-navy focus:outline-none"
                />
              </div>

              <div className="flex items-center justify-end gap-2 border-t border-slate-100 pt-4">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="rounded-lg border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-50"
                >
                  취소
                </button>
                <button
                  type="submit"
                  className="flex items-center gap-1 rounded-lg bg-navy px-4 py-2 text-xs font-bold text-white hover:bg-primary"
                >
                  <Save size={14} />
                  저장하기
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
