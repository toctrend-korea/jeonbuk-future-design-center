'use client';

import Link from 'next/link';
import { useState } from 'react';
import { usePathname } from 'next/navigation';
import { Menu, X } from 'lucide-react';

const NAV = [
  { href: '/about', label: '센터소개' },
  { href: '/projects', label: '프로젝트(P)' },
  { href: '/briefs', label: '브리프(B)' },
  { href: '/briefings', label: '프로젝트 브리핑' },
  { href: '/status', label: '진행현황' },
  { href: '/resources', label: '자료실' },
];

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  if (pathname?.startsWith('/admin')) return null;

  return (
    <header className="sticky top-0 z-50 border-b border-slate-100 bg-white/95 backdrop-blur">
      <div className="container-page flex h-16 items-center justify-between">
        <Link href="/" className="flex items-center gap-2.5">
          <img src="/imgs/logo.png" alt="전북미래설계센터 로고" className="h-9 w-9 rounded-lg object-contain" />
          <span className="leading-tight">
            <span className="block text-[15px] font-bold text-navy">전북미래설계센터</span>
            <span className="block text-[11px] font-medium text-slate-400">
              Center for Future Design of Jeonbuk
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-7 lg:flex">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-[14px] font-medium text-slate-600 transition hover:text-primary"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <Link
            href="/contact"
            className="rounded-lg bg-navy px-4 py-2 text-[13px] font-semibold text-white transition hover:bg-primary"
          >
            문의하기
          </Link>
        </div>

        <button
          className="flex h-9 w-9 items-center justify-center rounded-md text-navy lg:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label="메뉴 열기"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {open && (
        <div className="border-t border-slate-100 bg-white lg:hidden">
          <nav className="container-page flex flex-col gap-1 py-3">
            {NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="rounded-md px-2 py-2.5 text-[15px] font-medium text-slate-700 hover:bg-surface"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
