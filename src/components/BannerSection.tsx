'use client';
import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';
import { FaStar } from 'react-icons/fa';

interface Banner {
  id: string;
  title: string;
  description: string;
  badge: string;
  bg_color: string;
  is_active: boolean;
}

export default function BannerSection() {
  const [banners, setBanners] = useState<Banner[]>([]);

  useEffect(() => {
    fetchBanners();
  }, []);

  const fetchBanners = async () => {
    const { data } = await supabase
      .from('banners')
      .select('*')
      .eq('is_active', true)
      .order('created_at', { ascending: false });
    if (data) setBanners(data);
  };

  if (banners.length === 0) return null;

  return (
    <section className="py-10 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {banners.map((banner) => (
            <div
              key={banner.id}
              className={`relative overflow-hidden rounded-2xl p-6 text-white ${
                banner.bg_color || 'bg-gradient-to-r from-[#e53e3e] to-[#c53030]'
              }`}
              style={banner.bg_color?.startsWith('bg-') ? {} : { background: banner.bg_color || 'linear-gradient(135deg, #e53e3e, #c53030)' }}
            >
              <div className="absolute top-0 right-0 opacity-10">
                <FaStar className="text-[150px] -mr-10 -mt-10" />
              </div>
              <div className="relative z-10">
                {banner.badge && (
                  <span className="inline-block bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold mb-3">
                    {banner.badge}
                  </span>
                )}
                <h3 className="text-xl font-bold mb-2">{banner.title}</h3>
                <p className="text-white/80 text-sm">{banner.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
