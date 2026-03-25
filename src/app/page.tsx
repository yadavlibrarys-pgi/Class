'use client';
import dynamic from 'next/dynamic';

const Navbar = dynamic(() => import('@/components/Navbar'), { ssr: false });
const HeroSlider = dynamic(() => import('@/components/HeroSlider'), { ssr: false });
const NoticeTicker = dynamic(() => import('@/components/NoticeTicker'), { ssr: false });
const NotificationPopup = dynamic(() => import('@/components/NotificationPopup'), { ssr: false });
const ClassesSection = dynamic(() => import('@/components/ClassesSection'), { ssr: false });
const FeaturesSection = dynamic(() => import('@/components/FeaturesSection'), { ssr: false });
const StatsSection = dynamic(() => import('@/components/StatsSection'), { ssr: false });
const BannerSection = dynamic(() => import('@/components/BannerSection'), { ssr: false });
const Footer = dynamic(() => import('@/components/Footer'), { ssr: false });

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <HeroSlider />
      <NoticeTicker />
      <BannerSection />
      <FeaturesSection />
      <ClassesSection />
      <StatsSection />
      <Footer />
      <NotificationPopup />
    </main>
  );
}
