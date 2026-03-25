'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { supabase } from '@/lib/supabase';
import { FaPlay, FaBook, FaAtom, FaFlask, FaCalculator } from 'react-icons/fa';

interface ClassVideo {
  id: string;
  class_name: string;
  subject: string;
  title: string;
  video_url: string;
  description: string;
}

const subjectIcons: Record<string, React.ReactNode> = {
  Physics: <FaAtom className="text-blue-500" />,
  Chemistry: <FaFlask className="text-green-500" />,
  Maths: <FaCalculator className="text-purple-500" />,
};

const classColors: Record<string, string> = {
  'Class 9': 'from-blue-500 to-blue-700',
  'Class 10': 'from-green-500 to-green-700',
  'Class 11': 'from-purple-500 to-purple-700',
  'Class 12': 'from-red-500 to-red-700',
};

export default function ClassesSection() {
  const [videos, setVideos] = useState<ClassVideo[]>([]);
  const [selectedClass, setSelectedClass] = useState('Class 9');
  const [selectedSubject, setSelectedSubject] = useState('All');

  useEffect(() => {
    fetchVideos();
  }, []);

  const fetchVideos = async () => {
    const { data } = await supabase
      .from('class_videos')
      .select('*')
      .eq('is_active', true)
      .order('created_at', { ascending: false })
      .limit(8);
    if (data) setVideos(data);
  };

  const classes = ['Class 9', 'Class 10', 'Class 11', 'Class 12'];
  const subjects = ['All', 'Physics', 'Chemistry', 'Maths'];

  const filtered = videos.filter(
    (v) =>
      v.class_name === selectedClass &&
      (selectedSubject === 'All' || v.subject === selectedSubject)
  );

  const getYouTubeId = (url: string) => {
    const match = url.match(/(?:youtube\.com\/(?:watch\?v=|embed\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})/);
    return match ? match[1] : null;
  };

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold text-[#1e3a5f] mb-2">Our Classes</h2>
          <p className="text-gray-600">Bihar Board Class 9-12 | Physics, Chemistry & Maths</p>
          <div className="w-20 h-1 bg-[#e53e3e] mx-auto mt-3 rounded-full" />
        </div>

        {/* Class tabs */}
        <div className="flex flex-wrap justify-center gap-3 mb-6">
          {classes.map((cls) => (
            <button
              key={cls}
              onClick={() => setSelectedClass(cls)}
              className={`px-6 py-2.5 rounded-full font-semibold transition-all ${
                selectedClass === cls
                  ? `bg-gradient-to-r ${classColors[cls]} text-white shadow-lg scale-105`
                  : 'bg-white text-gray-600 border hover:shadow-md'
              }`}
            >
              {cls}
            </button>
          ))}
        </div>

        {/* Subject filter */}
        <div className="flex flex-wrap justify-center gap-2 mb-8">
          {subjects.map((sub) => (
            <button
              key={sub}
              onClick={() => setSelectedSubject(sub)}
              className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all ${
                selectedSubject === sub
                  ? 'bg-[#1e3a5f] text-white'
                  : 'bg-white text-gray-500 border hover:bg-gray-50'
              }`}
            >
              {sub !== 'All' && <span className="mr-1">{subjectIcons[sub]}</span>}
              {sub}
            </button>
          ))}
        </div>

        {/* Video grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filtered.length > 0 ? filtered.map((video) => {
            const ytId = getYouTubeId(video.video_url);
            return (
              <div key={video.id} className="bg-white rounded-xl overflow-hidden shadow-md card-hover">
                <div className="relative aspect-video bg-gray-200">
                  {ytId ? (
                    <img
                      src={`https://img.youtube.com/vi/${ytId}/hqdefault.jpg`}
                      alt={video.title}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full bg-gradient-to-br from-[#1e3a5f] to-[#2c5282] flex items-center justify-center">
                      <FaPlay className="text-white text-3xl" />
                    </div>
                  )}
                  <a
                    href={video.video_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="absolute inset-0 flex items-center justify-center bg-black/30 opacity-0 hover:opacity-100 transition-opacity"
                  >
                    <div className="bg-[#e53e3e] p-3 rounded-full">
                      <FaPlay className="text-white text-xl" />
                    </div>
                  </a>
                  <span className="absolute top-2 left-2 bg-white/90 text-xs font-bold px-2 py-1 rounded-full text-[#1e3a5f]">
                    {video.subject}
                  </span>
                </div>
                <div className="p-4">
                  <h3 className="font-bold text-[#1e3a5f] text-sm line-clamp-2">{video.title}</h3>
                  <p className="text-gray-500 text-xs mt-1 line-clamp-2">{video.description}</p>
                  <div className="flex items-center justify-between mt-3">
                    <span className="text-xs bg-blue-50 text-blue-600 px-2 py-0.5 rounded-full font-medium">
                      {video.class_name}
                    </span>
                    <a
                      href={video.video_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs text-[#e53e3e] font-semibold hover:underline"
                    >
                      Watch Now →
                    </a>
                  </div>
                </div>
              </div>
            );
          }) : (
            <div className="col-span-full text-center py-12 text-gray-400">
              <FaBook className="text-4xl mx-auto mb-3" />
              <p>No videos available for this selection yet.</p>
              <p className="text-sm mt-1">Check back soon!</p>
            </div>
          )}
        </div>

        <div className="text-center mt-8">
          <Link
            href="/classes"
            className="inline-block bg-gradient-to-r from-[#1e3a5f] to-[#2c5282] text-white px-8 py-3 rounded-full font-semibold hover:shadow-lg hover:scale-105 transition-all"
          >
            View All Classes →
          </Link>
        </div>
      </div>
    </section>
  );
}
