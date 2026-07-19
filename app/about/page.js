import { Lightbulb, TrendingUp, Users, RefreshCw } from 'lucide-react';
import PageHero from '@/components/PageHero';

export const metadata = { title: '센터소개 | 전북미래설계센터' };

const MISSION = [
  { icon: Lightbulb, title: '프로젝트 설계', desc: '전북의 핵심 프로젝트를 기획하고 실행 가능한 형태로 설계합니다.' },
  { icon: TrendingUp, title: '연구 & 브리프', desc: '미래산업 브리프를 통해 전북이 선점해야 할 기회를 제시합니다.' },
  { icon: Users, title: '전문가 자문', desc: '금융·법률·행정 전문가의 검토와 자문으로 리스크를 낮춥니다.' },
  { icon: RefreshCw, title: '자산순환 구현', desc: 'STO·PEPC 기반의 자산순환 모델을 구축하고 실행합니다.' },
];

const ORG = {
  head: '센터장',
  divisions: [
    { name: '프로젝트기획실', desc: '프로젝트 발굴·기획·추진현황 관리' },
    { name: '자산금융실', desc: 'STO·PEPC 자산순환 모델 설계' },
    { name: '전문위원회', desc: '금융·법률·행정·산업 전문가 자문단' },
  ],
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About"
        title="센터소개"
        desc="전북미래설계센터는 정책을 넘어 프로젝트로 전북의 미래를 설계하는 실행 조직입니다."
      />

      {/* 비전 및 미션 */}
      <section className="section-py bg-white">
        <div className="container-page">
          <p className="eyebrow mb-2">Vision</p>
          <h2 className="max-w-2xl text-[26px] font-bold leading-snug text-navy md:text-3xl">
            전북의 잠재력을 연결하고, 자산을 가치로 전환하여
            <br className="hidden md:block" />
            지역이 주도하는 지속가능한 미래를 만들어갑니다.
          </h2>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {MISSION.map((m) => (
              <div key={m.title} className="card p-6">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <m.icon size={22} strokeWidth={1.75} />
                </span>
                <h3 className="mt-4 text-[15px] font-bold text-navy">{m.title}</h3>
                <p className="mt-1.5 text-[13px] leading-relaxed text-slate-500">{m.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 대표인사말 */}
      <section className="section-py bg-surface">
        <div className="container-page grid gap-10 md:grid-cols-[280px_1fr] md:items-center">
          <img
            src="/datas/센터장 김성수.jpg"
            alt="전북미래설계센터장 김성수"
            className="mx-auto h-56 w-44 rounded-xl object-cover object-top shadow-card md:mx-0"
          />
          <div>
            <p className="eyebrow mb-2">Greeting</p>
            <h2 className="text-2xl font-bold text-navy">대표인사말</h2>
            <p className="mt-5 max-w-2xl text-[14px] leading-loose text-slate-600">
              전북미래설계센터를 찾아주신 여러분께 감사드립니다. 저희는 정책 제언에 머무르지 않고,
              전북의 유휴자산과 잠재력을 실제 프로젝트로 설계하고 실행하는 것을 목표로 합니다.
              자임추모공원 정상화부터 새만금 자산주권 확보까지, 하나하나의 프로젝트가 지역이
              주도하는 지속가능한 미래의 토대가 되도록 최선을 다하겠습니다.
            </p>
            <p className="mt-6 text-[14px] font-bold text-navy">전북미래설계센터장 김성수</p>
          </div>
        </div>
      </section>

      {/* 조직도 */}
      <section className="section-py bg-white">
        <div className="container-page">
          <p className="eyebrow mb-2">Organization</p>
          <h2 className="text-2xl font-bold text-navy">조직도</h2>

          <div className="mt-10 flex flex-col items-center gap-8">
            <div className="rounded-xl bg-navy px-8 py-3 text-[14px] font-bold text-white">
              {ORG.head}
            </div>
            <div className="h-8 w-px bg-slate-200" />
            <div className="grid w-full gap-6 sm:grid-cols-3">
              {ORG.divisions.map((d) => (
                <div key={d.name} className="card p-6 text-center">
                  <h3 className="text-[15px] font-bold text-navy">{d.name}</h3>
                  <p className="mt-2 text-[13px] leading-relaxed text-slate-500">{d.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
