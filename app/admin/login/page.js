'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Lock, ShieldCheck, Eye, EyeOff, KeyRound } from 'lucide-react';
import Link from 'next/link';

export default function AdminLoginPage() {
  const router = useRouter();
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    setTimeout(() => {
      // Default Admin Password: admin1234
      if (password === 'admin1234' || password === 'admin') {
        if (rememberMe) {
          localStorage.setItem('admin_authenticated', 'true');
        } else {
          sessionStorage.setItem('admin_authenticated', 'true');
        }
        router.replace('/admin');
      } else {
        setError('비밀번호가 올바르지 않습니다.');
        setLoading(false);
      }
    }, 400);
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#0A1F44] px-4 py-12">
      <div className="w-full max-w-md space-y-8 rounded-2xl border border-slate-800 bg-slate-900/90 p-8 shadow-2xl backdrop-blur-xl">
        <div className="text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-cyan/20 text-cyan ring-8 ring-cyan/10">
            <ShieldCheck size={32} />
          </div>
          <h2 className="mt-6 text-2xl font-bold tracking-tight text-white">
            전북미래설계센터
          </h2>
          <p className="mt-1 text-sm font-medium text-cyan">관리자 시스템 로그인</p>
        </div>

        {error && (
          <div className="rounded-lg border border-red-500/30 bg-red-500/10 p-3.5 text-xs text-red-400 font-medium text-center">
            {error}
          </div>
        )}

        <form className="mt-8 space-y-6" onSubmit={handleLogin}>
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
                관리자 비밀번호
              </label>
              <div className="relative">
                <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3 text-slate-500">
                  <KeyRound size={18} />
                </div>
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="비밀번호를 입력하세요"
                  className="block w-full rounded-xl border border-slate-700 bg-slate-800/80 py-3 pl-10 pr-10 text-sm text-white placeholder-slate-500 focus:border-cyan focus:outline-none focus:ring-1 focus:ring-cyan"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 flex items-center pr-3 text-slate-500 hover:text-slate-300"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 text-xs font-medium text-slate-400 cursor-pointer">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="h-4 w-4 rounded border-slate-700 bg-slate-800 text-cyan focus:ring-cyan"
                />
                로그인 상태 유지
              </label>
            </div>
          </div>

          <div>
            <button
              type="submit"
              disabled={loading}
              className="flex w-full justify-center rounded-xl bg-cyan py-3 text-sm font-bold text-slate-900 hover:bg-cyan/90 focus:outline-none focus:ring-2 focus:ring-cyan focus:ring-offset-2 focus:ring-offset-slate-900 transition disabled:opacity-50"
            >
              {loading ? '인증 중...' : '관리자 로그인'}
            </button>
          </div>
        </form>

        <div className="pt-4 text-center border-t border-slate-800">
          <Link href="/" className="text-xs text-slate-400 hover:text-white transition">
            ← 메인 홈페이지로 돌아가기
          </Link>
        </div>
      </div>
    </div>
  );
}
