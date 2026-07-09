import PageHero from '@/components/PageHero';
import VideoCard from '@/components/VideoCard';
import { briefings } from '@/data/updates';

export const metadata = { title: '프로젝트 브리핑 | 전북미래설계센터' };

export default function BriefingsPage() {
  return (
    <>
      <PageHero
        eyebrow="Briefing"
        title="프로젝트 브리핑"
        desc="매월 1회, 진행 중인 프로젝트를 영상으로 공개 브리핑합니다."
      />

      <section className="section-py bg-white">
        <div className="container-page">
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {briefings.map((v) => (
              <VideoCard key={v.id} video={v} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
