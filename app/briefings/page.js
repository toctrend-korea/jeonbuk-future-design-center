'use client';

import { useState, useEffect } from 'react';
import PageHero from '@/components/PageHero';
import VideoCard from '@/components/VideoCard';
import { briefings as initialBriefings } from '@/data/updates';

export default function BriefingsPage() {
  const [briefingList, setBriefingList] = useState(initialBriefings);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('admin_data_briefings');
      if (saved) {
        try {
          setBriefingList(JSON.parse(saved));
        } catch (e) {}
      }
    }
  }, []);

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
            {briefingList.map((v) => (
              <VideoCard key={v.id} video={v} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
