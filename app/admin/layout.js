'use client';

import { useState, useEffect } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import AdminSidebar from '@/components/admin/AdminSidebar';
import AdminHeader from '@/components/admin/AdminHeader';

export default function AdminLayout({ children }) {
  const pathname = usePathname();
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isAuthChecked, setIsAuthChecked] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const authSession = sessionStorage.getItem('admin_authenticated');
      const authLocal = localStorage.getItem('admin_authenticated');
      const authenticated = authSession === 'true' || authLocal === 'true';

      setIsLoggedIn(authenticated);
      setIsAuthChecked(true);

      if (!authenticated && pathname !== '/admin/login') {
        router.replace('/admin/login');
      }
    }
  }, [pathname, router]);

  // If on login page, render login page directly without admin frame
  if (pathname === '/admin/login') {
    return <div className="min-h-screen bg-slate-900">{children}</div>;
  }

  // Show loading spinner until auth check completes
  if (!isAuthChecked) {
    return (
      <div className="flex h-screen w-full items-center justify-center bg-slate-900 text-white">
        <div className="flex flex-col items-center gap-3">
          <div className="h-8 w-8 animate-spin rounded-full border-4 border-cyan border-t-transparent"></div>
          <p className="text-sm font-medium text-slate-400">관리자 시스템 확인 중...</p>
        </div>
      </div>
    );
  }

  if (!isLoggedIn) {
    return null;
  }

  // Determine Title based on current path
  let title = '대시보드';
  if (pathname.includes('/projects')) title = '프로젝트 관리';
  else if (pathname.includes('/briefs')) title = '브리프 관리';
  else if (pathname.includes('/experts')) title = '전문가 자문단 관리';
  else if (pathname.includes('/updates')) title = '센터 소식 관리';

  return (
    <div className="flex h-screen w-full overflow-hidden bg-slate-50">
      <AdminSidebar mobileOpen={mobileOpen} setMobileOpen={setMobileOpen} />

      <div className="flex flex-1 flex-col overflow-hidden">
        <AdminHeader setMobileOpen={setMobileOpen} title={title} />
        <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8">{children}</main>
      </div>
    </div>
  );
}
