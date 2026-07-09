import PageHero from '@/components/PageHero';
import BriefCard from '@/components/BriefCard';
import { briefs } from '@/data/briefs';

export const metadata = { title: '브리프(B) | 전북미래설계센터' };

export default function BriefsPage() {
  return (
    <>
      <PageHero
        eyebrow="Briefs"
        title="브리프(B)"
        desc="전북이 선점해야 할 미래산업 기회를 정리한 5개 전략 브리프입니다."
      />

      <section className="section-py bg-white">
        <div className="container-page">
          <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-5">
            {briefs.map((b) => (
              <BriefCard key={b.id} brief={b} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
