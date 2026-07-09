import Link from 'next/link';
import {
  ArrowRight,
  Lightbulb,
  TrendingUp,
  Users,
  RefreshCw,
  Info,
  FolderKanban,
  FileText,
  PlayCircle,
  BarChart3,
  UsersRound,
  Archive,
  MessageCircle,
} from 'lucide-react';
import { projects, statusStyles } from '@/data/projects';
import { briefs } from '@/data/briefs';
import { updates, briefings } from '@/data/updates';
import ProjectCard from '@/components/ProjectCard';
import BriefCard from '@/components/BriefCard';
import VideoCard from '@/components/VideoCard';
import ProgressBar from '@/components/ProgressBar';
import UpdateList from '@/components/UpdateList';
import SectionHeading from '@/components/SectionHeading';

const MISSION = [
  {
    icon: Lightbulb,
    title: '프로젝트 설계',
    desc: '전북의 핵심 프로젝트 기획 및 설계',
    href: '/projects',
  },
  {
    icon: TrendingUp,
    title: '연구 & 브리프',
    desc: '미래산업 브리프 통해 전북의 기회 제시',
    href: '/briefs',
  },
  {
    icon: Users,
    title: '전문가 자문',
    desc: '금융·법률·행정 전문가 검토 및 자문',
    href: '/experts',
  },
  {
    icon: RefreshCw,
    title: '자산순환 구현',
    desc: 'STO · PEPC 기반 자산순환 모델 구축',
    href: '/about',
  },
];

const QUICK_LINKS = [
  { href: '/about', icon: Info, title: '센터소개', desc: '비전과 미션' },
  { href: '/projects', icon: FolderKanban, title: '프로젝트(P)', desc: '8개 핵심 프로젝트' },
  { href: '/briefs', icon: FileText, title: '브리프(B)', desc: '5개 미래산업 브리프' },
  { href: '/briefings', icon: PlayCircle, title: '프로젝트 브리핑', desc: '영상으로 보는 프로젝트' },
  { href: '/status', icon: BarChart3, title: '진행현황', desc: '프로젝트 진행 상황' },
  { href: '/experts', icon: UsersRound, title: '전문가 자문', desc: '금융·법률·행정 전문가' },
  { href: '/resources', icon: Archive, title: '자료실', desc: '보고서·보도자료' },
  { href: '/contact', icon: MessageCircle, title: '문의하기', desc: '연락 및 안내' },
];

const featuredProjects = projects.filter((p) =>
  ['P001', 'P002', 'P003', 'P006', 'P007', 'P008'].includes(p.id)
);

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-navy text-white">
        <video
          className="absolute inset-0 h-full w-full object-cover"
          src="/imgs/hero1.mp4"
          autoPlay
          muted
          loop
          playsInline
        />
        {/* Dark overlay for readability */}
        <div className="absolute inset-0 bg-navy/75" />
        <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/50 to-navy/20" />

        <div className="container-page relative py-16 md:py-24">
          <p className="mb-3 text-[13px] font-bold tracking-wide text-cyan">
            정책을 넘어, 프로젝트로
          </p>
          <h1 className="max-w-2xl text-[32px] font-bold leading-[1.3] md:text-[44px]">
            전북의 미래를 설계합니다
          </h1>
          <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-white/70">
            전북의 잠재력을 연결하고, 자산을 가치로 전환하여 지역이 주도하는
            지속가능한 미래를 만들어갑니다.
          </p>

          <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
            {MISSION.map((m) => (
              <Link
                key={m.title}
                href={m.href}
                className="group flex flex-col gap-3 rounded-xl border border-white/15 bg-white/10 p-4 backdrop-blur-sm transition hover:-translate-y-0.5 hover:border-cyan/60 hover:bg-white/15"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/10 text-cyan">
                  <m.icon size={20} strokeWidth={1.75} />
                </span>
                <div>
                  <h3 className="text-[14px] font-bold text-white">{m.title}</h3>
                  <p className="mt-1 text-[12px] leading-relaxed text-white/60">{m.desc}</p>
                </div>
                <span className="mt-auto flex items-center gap-1 text-[12px] font-semibold text-cyan opacity-0 transition group-hover:opacity-100">
                  바로가기 <ArrowRight size={12} />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured projects + status */}
      <section className="section-py bg-surface">
        <div className="container-page grid gap-10 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <SectionHeading eyebrow="Projects" title="진행중인 주요 프로젝트 (P)" href="/projects" />
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
              {featuredProjects.map((p) => (
                <ProjectCard key={p.id} project={p} />
              ))}
            </div>
          </div>

          <div>
            <SectionHeading eyebrow="Status" title="프로젝트 진행현황" href="/status" />
            <div className="card p-5">
              <ul className="space-y-4">
                {projects.map((p) => (
                  <li key={p.id}>
                    <div className="mb-1.5 flex items-center justify-between gap-2">
                      <Link
                        href={`/projects/${p.id}`}
                        className="truncate text-[13px] font-semibold text-navy hover:text-primary"
                      >
                        <span className="mr-1.5 font-bold text-primary">{p.id}</span>
                        {p.title}
                      </Link>
                      <span className="shrink-0 text-[12px] font-bold text-slate-400">
                        {p.progress}%
                      </span>
                    </div>
                    <ProgressBar value={p.progress} status={p.status} size="sm" />
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Latest briefs */}
      <section className="section-py bg-white">
        <div className="container-page">
          <SectionHeading eyebrow="Briefs" title="최신 브리프 (B)" href="/briefs" />
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
            {briefs.map((b) => (
              <BriefCard key={b.id} brief={b} />
            ))}
          </div>
        </div>
      </section>

      {/* Briefing videos + recent updates */}
      <section className="section-py bg-surface">
        <div className="container-page grid gap-10 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <SectionHeading eyebrow="Briefing" title="프로젝트 브리핑 영상" href="/briefings" />
            <div className="grid gap-4 sm:grid-cols-3">
              {briefings.slice(0, 3).map((v) => (
                <VideoCard key={v.id} video={v} />
              ))}
            </div>
          </div>

          <div>
            <SectionHeading eyebrow="Updates" title="최근 업데이트" href="/status" />
            <div className="card p-5">
              <UpdateList items={updates} />
            </div>
          </div>
        </div>
      </section>

      {/* Quick links */}
      <section className="border-t border-slate-100 bg-white py-10">
        <div className="container-page grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-8">
          {QUICK_LINKS.map((q) => (
            <Link
              key={q.href}
              href={q.href}
              className="flex flex-col items-center gap-2 rounded-xl px-3 py-5 text-center transition hover:bg-surface"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-navy/5 text-navy">
                <q.icon size={20} strokeWidth={1.75} />
              </span>
              <span className="text-[13px] font-bold text-navy">{q.title}</span>
              <span className="text-[11px] text-slate-400">{q.desc}</span>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
