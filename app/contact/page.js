'use client';

import { Mail, Phone, MapPin, Send } from 'lucide-react';
import PageHero from '@/components/PageHero';

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="문의하기"
        desc="프로젝트 제안, 자문 문의, 협력 제안 등 궁금하신 사항을 남겨주세요."
      />

      <section className="section-py bg-white">
        <div className="container-page grid gap-12 lg:grid-cols-2">
          <div>
            <h2 className="mb-6 text-lg font-bold text-navy">문의 남기기</h2>
            <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-[13px] font-semibold text-slate-600">이름</label>
                  <input
                    type="text"
                    className="w-full rounded-lg border border-slate-200 px-3.5 py-2.5 text-[14px] focus:border-primary focus:outline-none"
                    placeholder="이름을 입력해 주세요"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-[13px] font-semibold text-slate-600">연락처</label>
                  <input
                    type="text"
                    className="w-full rounded-lg border border-slate-200 px-3.5 py-2.5 text-[14px] focus:border-primary focus:outline-none"
                    placeholder="010-0000-0000"
                  />
                </div>
              </div>
              <div>
                <label className="mb-1.5 block text-[13px] font-semibold text-slate-600">이메일</label>
                <input
                  type="email"
                  className="w-full rounded-lg border border-slate-200 px-3.5 py-2.5 text-[14px] focus:border-primary focus:outline-none"
                  placeholder="example@email.com"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-[13px] font-semibold text-slate-600">문의 유형</label>
                <select className="w-full rounded-lg border border-slate-200 px-3.5 py-2.5 text-[14px] focus:border-primary focus:outline-none">
                  <option>프로젝트 제안</option>
                  <option>전문가 자문 신청</option>
                  <option>협력·투자 문의</option>
                  <option>기타</option>
                </select>
              </div>
              <div>
                <label className="mb-1.5 block text-[13px] font-semibold text-slate-600">문의 내용</label>
                <textarea
                  rows={5}
                  className="w-full rounded-lg border border-slate-200 px-3.5 py-2.5 text-[14px] focus:border-primary focus:outline-none"
                  placeholder="문의하실 내용을 입력해 주세요"
                />
              </div>
              <button type="submit" className="btn-primary !bg-navy hover:!bg-primary">
                문의 보내기 <Send size={15} />
              </button>
            </form>
          </div>

          <div>
            <h2 className="mb-6 text-lg font-bold text-navy">오시는 길</h2>
            <div className="flex h-52 items-center justify-center rounded-xl bg-surface text-slate-400">
              <MapPin size={28} />
              <span className="ml-2 text-[13px]">지도 영역</span>
            </div>
            <ul className="mt-6 space-y-4">
              <li className="flex items-start gap-3 text-[14px] text-slate-600">
                <MapPin size={17} className="mt-0.5 shrink-0 text-primary" />
                전북특별자치도 전주시 완산구 홍산로 276 (효자동)
              </li>
              <li className="flex items-center gap-3 text-[14px] text-slate-600">
                <Phone size={17} className="shrink-0 text-primary" />
                063-XXX-XXXX
              </li>
              <li className="flex items-center gap-3 text-[14px] text-slate-600">
                <Mail size={17} className="shrink-0 text-primary" />
                jb7fund@jb7fund.co.kr
              </li>
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
