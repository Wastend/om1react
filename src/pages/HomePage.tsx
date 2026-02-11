import { useEffect } from 'react';
import { CompanyNewsSection } from '../components/CompanyNewsSection';
import { HeroNews } from '../components/HeroNews';
import { NewsGrid } from '../components/NewsGrid';
import { SocialBar } from '../components/SocialBar';
import { SplitSection } from '../components/SplitSection';
import { TopTopics } from '../components/TopTopics';

export function HomePage() {
  useEffect(() => {
    document.title = 'om1 - Главный новостной портал Омска';
  }, []);

  return (
    <>
      <TopTopics />
      <HeroNews />
      <SocialBar />
      <NewsGrid />
      <SplitSection />
      <div className="mx-3 mt-1 h-20 rounded-md bg-[#F2C10D] md:mx-4" />
      <CompanyNewsSection />
    </>
  );
}
