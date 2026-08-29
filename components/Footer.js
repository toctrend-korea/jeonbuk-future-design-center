'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  const pathname = usePathname();
  if (pathname?.startsWith('/admin')) return null;
  return (
    <footer className="bg-navy text-white/80">
      <div className="container-page grid gap-10 py-14 md:grid-cols-3">
        <div>
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/10 text-sm font-bold text-white">
              전북
            </span>
            <span className="text-[15px] font-bold text-white">전북미래설계센터</span>
          </div>
          <p className="mt-4 max-w-xs text-[13px] leading-relaxed text-white/60">
            전북미래설계센터는 전북펀드7조포럼과 함께 전북의 미래를 디자인하고 실행합니다.
          </p>
          <a
            href="http://jb7fund.co.kr/"
            target="_blank"
            rel="noreferrer"
            className="mt-5 inline-flex items-center gap-1.5 text-[13px] font-semibold text-cyan hover:underline"
          >
            포럼 소개 보기 →
          </a>
        </div>

        <div>
          <h4 className="text-[14px] font-bold text-white">뉴스레터 구독하기</h4>
          <form className="mt-4 flex max-w-xs gap-2" onSubmit={(e) => e.preventDefault()}>
            <input
              type="email"
              placeholder="이메일을 입력해 주세요"
              className="w-full rounded-lg border border-white/15 bg-white/5 px-3 py-2.5 text-[13px] text-white placeholder:text-white/40 focus:border-cyan focus:outline-none"
            />
            <button className="shrink-0 rounded-lg bg-primary px-4 py-2.5 text-[13px] font-semibold text-white hover:bg-cyan">
              구독하기
            </button>
          </form>
        </div>

        <div>
          <h4 className="text-[14px] font-bold text-white">문의하기</h4>
          <ul className="mt-4 space-y-2.5 text-[13px] text-white/60">
            <li className="flex items-center gap-2">
              <Phone size={14} className="text-cyan" /> 063-XXX-XXXX
            </li>
            <li className="flex items-center gap-2">
              <Mail size={14} className="text-cyan" /> jb7fund@jb7fund.co.kr
            </li>
            <li className="flex items-start gap-2">
              <MapPin size={14} className="mt-0.5 shrink-0 text-cyan" />
              전북특별자치도 전주시 완산구 홍산로 276 (효자동)
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-page flex flex-col gap-3 py-5 text-[12px] text-white/45 md:flex-row md:items-center md:justify-between">
          <p>© 2026 전북미래설계센터. All Rights Reserved.</p>
          <div className="flex gap-4">
            <Link href="/" className="hover:text-white/70">
              개인정보처리방침
            </Link>
            <Link href="/" className="hover:text-white/70">
              이용약관
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
