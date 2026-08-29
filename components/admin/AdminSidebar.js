'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  FolderKanban,
  FileText,
  Users,
  Bell,
  ExternalLink,
  LogOut,
  ShieldCheck,
} from 'lucide-react';

const MENU_ITEMS = [
  { href: '/admin', label: '대시보드', icon: LayoutDashboard },
  { href: '/admin/projects', label: '프로젝트 관리', icon: FolderKanban },
  { href: '/admin/briefs', label: '브리프 관리', icon: FileText },
  { href: '/admin/experts', label: '전문가 자문단', icon: Users },
  { href: '/admin/updates', label: '센터 소식 관리', icon: Bell },
];

export default function AdminSidebar({ mobileOpen, setMobileOpen }) {
  const pathname = usePathname();

  const handleLogout = () => {
    if (confirm('관리자 로그아웃 하시겠습니까?')) {
      if (typeof window !== 'undefined') {
        sessionStorage.removeItem('admin_authenticated');
        localStorage.removeItem('admin_authenticated');
      }
      window.location.href = '/admin/login';
    }
  };

  return (
    <>
      {/* Mobile Backdrop */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-slate-900/50 backdrop-blur-sm lg:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}

      <aside
        className={`fixed bottom-0 top-0 z-50 flex w-64 flex-col border-r border-slate-800 bg-[#0A1F44] text-slate-300 transition-transform duration-200 lg:static lg:translate-x-0 ${
          mobileOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Logo Section */}
        <div className="flex h-16 items-center justify-between border-b border-slate-800/80 px-5">
          <Link href="/admin" className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-cyan/20 text-cyan">
              <ShieldCheck size={20} />
            </div>
            <div>
              <span className="block text-[14px] font-bold text-white leading-tight">관리자 시스템</span>
              <span className="block text-[10px] text-cyan font-medium">전북미래설계센터</span>
            </div>
          </Link>
        </div>

        {/* Navigation Items */}
        <div className="flex-1 overflow-y-auto px-3 py-4">
          <div className="mb-2 px-3 text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
            메뉴
          </div>
          <nav className="space-y-1">
            {MENU_ITEMS.map((item) => {
              const Icon = item.icon;
              const isActive =
                item.href === '/admin'
                  ? pathname === '/admin'
                  : pathname.startsWith(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-[13px] font-medium transition ${
                    isActive
                      ? 'bg-cyan/15 text-cyan font-semibold border-l-4 border-cyan pl-2'
                      : 'text-slate-400 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  <Icon size={18} className={isActive ? 'text-cyan' : 'text-slate-400'} />
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Footer Actions */}
        <div className="border-t border-slate-800/80 p-3 space-y-1">
          <Link
            href="/"
            target="_blank"
            className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-[12px] font-medium text-slate-400 hover:bg-white/5 hover:text-white transition"
          >
            <ExternalLink size={15} />
            홈페이지 메인 바로가기
          </Link>

          <button
            onClick={handleLogout}
            className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-[12px] font-medium text-red-400 hover:bg-red-500/10 hover:text-red-300 transition"
          >
            <LogOut size={15} />
            로그아웃
          </button>
        </div>
      </aside>
    </>
  );
}
