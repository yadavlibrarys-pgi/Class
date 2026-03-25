'use client';
import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';
import { FaUsers, FaVideo, FaFilePdf, FaClipboardCheck, FaImages, FaBell, FaEye } from 'react-icons/fa';

export default function DashboardSection() {
  const [stats, setStats] = useState({ students: 0, videos: 0, pdfs: 0, results: 0, gallery: 0, notifications: 0, views: 0 });

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    const [students, videos, pdfs, results, gallery, notifications, views] = await Promise.all([
      supabase.from('students').select('id', { count: 'exact', head: true }),
      supabase.from('class_videos').select('id', { count: 'exact', head: true }),
      supabase.from('pdfs').select('id', { count: 'exact', head: true }),
      supabase.from('results').select('id', { count: 'exact', head: true }),
      supabase.from('gallery').select('id', { count: 'exact', head: true }),
      supabase.from('notifications').select('id', { count: 'exact', head: true }),
      supabase.from('result_views').select('id', { count: 'exact', head: true }),
    ]);
    setStats({
      students: students.count || 0,
      videos: videos.count || 0,
      pdfs: pdfs.count || 0,
      results: results.count || 0,
      gallery: gallery.count || 0,
      notifications: notifications.count || 0,
      views: views.count || 0,
    });
  };

  const cards = [
    { label: 'Students', value: stats.students, icon: <FaUsers />, color: 'from-blue-500 to-blue-700' },
    { label: 'Videos', value: stats.videos, icon: <FaVideo />, color: 'from-green-500 to-green-700' },
    { label: 'PDFs', value: stats.pdfs, icon: <FaFilePdf />, color: 'from-red-500 to-red-700' },
    { label: 'Results', value: stats.results, icon: <FaClipboardCheck />, color: 'from-purple-500 to-purple-700' },
    { label: 'Gallery', value: stats.gallery, icon: <FaImages />, color: 'from-orange-500 to-orange-700' },
    { label: 'Notifications', value: stats.notifications, icon: <FaBell />, color: 'from-teal-500 to-teal-700' },
    { label: 'Result Views', value: stats.views, icon: <FaEye />, color: 'from-pink-500 to-pink-700' },
  ];

  return (
    <div>
      <h2 className="text-2xl font-bold text-[#1e3a5f] mb-6">Dashboard Overview</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {cards.map((card, i) => (
          <div key={i} className={`bg-gradient-to-br ${card.color} rounded-xl p-5 text-white shadow-lg`}>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-white/80">{card.label}</p>
                <p className="text-3xl font-bold mt-1">{card.value}</p>
              </div>
              <div className="text-3xl opacity-50">{card.icon}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
