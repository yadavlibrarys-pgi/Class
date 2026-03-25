'use client';
import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';
import { FaBullhorn } from 'react-icons/fa';

interface Notice {
  id: string;
  text: string;
  is_active: boolean;
}

export default function NoticeTicker() {
  const [notices, setNotices] = useState<Notice[]>([]);

  useEffect(() => {
    fetchNotices();
  }, []);

  const fetchNotices = async () => {
    const { data } = await supabase
      .from('notices')
      .select('*')
      .eq('is_active', true)
      .order('created_at', { ascending: false });
    if (data) setNotices(data);
  };

  if (notices.length === 0) return null;

  return (
    <div className="ticker-wrap relative">
      <div className="absolute left-0 top-0 bottom-0 z-10 bg-[#e53e3e] px-4 flex items-center gap-2 text-white font-bold text-sm shadow-md">
        <FaBullhorn className="animate-bounce" />
        <span className="hidden sm:inline">NOTICE</span>
      </div>
      <div className="ticker pl-[120px] sm:pl-[140px]">
        {notices.map((notice, i) => (
          <span key={notice.id} className="text-white font-medium text-sm mx-8">
            {notice.text}
            {i < notices.length - 1 && <span className="mx-6 text-yellow-300">★</span>}
          </span>
        ))}
      </div>
    </div>
  );
}
