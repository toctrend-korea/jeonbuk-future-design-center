'use client';

import { Menu, User, Bell, ExternalLink, Download, Upload } from 'lucide-react';
import Link from 'next/link';

export default function AdminHeader({ setMobileOpen, title = '대시보드' }) {
  const handleExportData = () => {
    try {
      const dataObj = {};
      for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i);
        if (key.startsWith('admin_data_')) {
          dataObj[key] = JSON.parse(localStorage.getItem(key));
        }
      }
      const dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(dataObj, null, 2));
      const downloadAnchor = document.createElement('a');
      downloadAnchor.setAttribute('href', dataStr);
      downloadAnchor.setAttribute('download', `jeonbuk_admin_backup_${new Date().toISOString().slice(0, 10)}.json`);
      document.body.appendChild(downloadAnchor);
      downloadAnchor.click();
      downloadAnchor.remove();
    } catch (e) {
      alert('백업 파일 다운로드 중 오류가 발생했습니다.');
    }
  };

  return (
    <header className="sticky top-0 z-30 flex h-16 w-full items-center justify-between border-b border-slate-200 bg-white/95 px-4 backdrop-blur lg:px-8">
      <div className="flex items-center gap-3">
        <button
          onClick={() => setMobileOpen(true)}
          className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50 lg:hidden"
          aria-label="메뉴 열기"
        >
          <Menu size={20} />
        </button>
        <div>
          <h1 className="text-lg font-bold text-slate-800">{title}</h1>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <button
          onClick={handleExportData}
          title="백업 데이터 다운로드 (JSON)"
          className="hidden sm:flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100 transition"
        >
          <Download size={14} className="text-slate-500" />
          데이터 백업
        </button>

        <div className="h-4 w-px bg-slate-200 hidden sm:block" />

        <div className="flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 py-1 px-3">
          <div className="flex h-6 w-6 items-center justify-center rounded-full bg-navy text-white text-xs font-bold">
            A
          </div>
          <span className="text-xs font-semibold text-slate-700">최고 관리자</span>
        </div>
      </div>
    </header>
  );
}
