'use client';

import { useState, useEffect } from 'react';
import PageHero from '@/components/PageHero';
import BriefCard from '@/components/BriefCard';
import { briefs as initialBriefs } from '@/data/briefs';

export default function BriefsPage() {
  const [briefList, setBriefList] = useState(initialBriefs);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('admin_data_briefs');
      if (saved) {
        try {
          setBriefList(JSON.parse(saved));
        } catch (e) {}
      }
    }
  }, []);

  return (
    <>
      <PageHero
        eyebrow="Briefs"
        title="브리프(B)"
        desc="전북이 선점해야 할 미래산업 기회를 정리한 전략 브리프입니다."
      />

      <section className="section-py bg-white">
        <div className="container-page">
          <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-5">
            {briefList.map((b) => (
              <BriefCard key={b.id} brief={b} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
