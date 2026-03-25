'use client';
import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { FaPlay, FaBook, FaAtom, FaFlask, FaCalculator, FaSearch } from 'react-icons/fa';

interface ClassVideo {
  id: string;
  class_name: string;
  subject: string;
  title: string;
  video_url: string;
  description: string;
  category: string;
  created_at: string;
}

const subjectIcons: Record<string, React.ReactNode> = {
  Physics: <FaAtom />,
  Chemistry: <FaFlask />,
  Maths: <FaCalculator />,
};

export default function ClassesPage() {
  const [videos, setVideos] = useState<ClassVideo[]>([]);
  const [selectedClass, setSelectedClass] = useState('All');
  const [selectedSubject, setSelectedSubject] = useState('All');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchVideos();
  }, []);

  const fetchVideos = async () => {
    const { data } = await supabase
      .from('class_videos')
      .select('*')
      .eq('is_active', true)
      .order('created_at', { ascending: false });
    if (data) setVideos(data);
    setLoading(false);
  };

  const classes = ['All', 'Class 9', 'Class 10', 'Class 11', 'Class 12'];
  const subjects = ['All', 'Physics', 'Chemistry', 'Maths'];
  const categories = ['All', ...Array.from(new Set(videos.map(v => v.category).filter(Boolean)))];

  const filtered = videos.filter((v) => {
    const matchClass = selectedClass === 'All' || v.class_name === selectedClass;
    const matchSubject = selectedSubject === 'All' || v.subject === selectedSubject;
    const matchCategory = selectedCategory === 'All' || v.category === selectedCategory;
    const matchSearch = !search || v.title.toLowerCase().includes(search.toLowerCase()) || v.description?.toLowerCase().includes(search.toLowerCase());
    return matchClass && matchSubject && matchCategory && matchSearch;
  });

  const getYouTubeId = (url: string) => {
    const match = url.match(/(?:youtube\.com\/(?:watch\?v=|embed\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})/);
    return match ? match[1] : null;
  };

  return (
    <main className="min-h-screen bg-gray-50">
      <Navbar />
      
      {/* Header */}
      <div className="bg-gradient-to-r from-[#1e3a5f] to-[#2c5282] py-12">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">All Classes</h1>
          <p className="text-gray-300">Bihar Board Class 9-12 | Physics, Chemistry & Maths Video Lectures</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Search */}
        <div className="relative max-w-xl mx-auto mb-8">
          <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Search videos..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-11 pr-4 py-3 rounded-full border border-gray-200 focus:border-[#1e3a5f] focus:ring-2 focus:ring-[#1e3a5f]/20 outline-none text-gray-800"
          />
        </div>

        {/* Filters */}
        <div className="flex flex-wrap justify-center gap-3 mb-4">
          {classes.map((cls) => (
            <button
              key={cls}
              onClick={() => setSelectedClass(cls)}
              className={`px-5 py-2 rounded-full font-medium text-sm transition-all ${
                selectedClass === cls
                  ? 'bg-[#1e3a5f] text-white shadow-lg'
                  : 'bg-white text-gray-600 border hover:shadow'
              }`}
            >
              {cls}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap justify-center gap-2 mb-4">
          {subjects.map((sub) => (
            <button
              key={sub}
              onClick={() => setSelectedSubject(sub)}
              className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all flex items-center gap-1 ${
                selectedSubject === sub
                  ? 'bg-[#e53e3e] text-white'
                  : 'bg-white text-gray-500 border hover:bg-gray-50'
              }`}
            >
              {sub !== 'All' && subjectIcons[sub]}
              {sub}
            </button>
          ))}
        </div>

        {categories.length > 1 && (
          <div className="flex flex-wrap justify-center gap-2 mb-8">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1 rounded-full text-xs font-medium transition-all ${
                  selectedCategory === cat
                    ? 'bg-yellow-500 text-white'
                    : 'bg-yellow-50 text-yellow-700 border border-yellow-200 hover:bg-yellow-100'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        )}

        <p className="text-sm text-gray-500 text-center mb-6">{filtered.length} video(s) found</p>

        {/* Video Grid */}
        {loading ? (
          <div className="flex justify-center py-20"><div className="spinner" /></div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filtered.map((video) => {
              const ytId = getYouTubeId(video.video_url);
              return (
                <div key={video.id} className="bg-white rounded-xl overflow-hidden shadow-md card-hover">
                  <div className="relative aspect-video bg-gray-200">
                    {ytId ? (
                      <img src={`https://img.youtube.com/vi/${ytId}/hqdefault.jpg`} alt={video.title} className="w-full h-full object-cover" />
                    ) : (
                      <div className="w-full h-full bg-gradient-to-br from-[#1e3a5f] to-[#2c5282] flex items-center justify-center">
                        <FaPlay className="text-white text-3xl" />
                      </div>
                    )}
                    <a href={video.video_url} target="_blank" rel="noopener noreferrer"
                      className="absolute inset-0 flex items-center justify-center bg-black/30 opacity-0 hover:opacity-100 transition-opacity">
                      <div className="bg-[#e53e3e] p-3 rounded-full"><FaPlay className="text-white text-xl" /></div>
                    </a>
                    <span className="absolute top-2 left-2 bg-white/90 text-xs font-bold px-2 py-1 rounded-full text-[#1e3a5f]">
                      {video.subject}
                    </span>
                    <span className="absolute top-2 right-2 bg-[#1e3a5f]/80 text-xs text-white px-2 py-1 rounded-full">
                      {video.class_name}
                    </span>
                  </div>
                  <div className="p-4">
                    <h3 className="font-bold text-[#1e3a5f] text-sm line-clamp-2">{video.title}</h3>
                    <p className="text-gray-500 text-xs mt-1 line-clamp-2">{video.description}</p>
                    {video.category && (
                      <span className="inline-block text-xs bg-yellow-50 text-yellow-700 px-2 py-0.5 rounded-full mt-2">
                        {video.category}
                      </span>
                    )}
                    <div className="mt-3">
                      <a href={video.video_url} target="_blank" rel="noopener noreferrer"
                        className="text-sm text-[#e53e3e] font-semibold hover:underline">
                        Watch Now →
                      </a>
                    </div>
                  </div>
                </div>
              );
            })}
            {filtered.length === 0 && (
              <div className="col-span-full text-center py-16 text-gray-400">
                <FaBook className="text-5xl mx-auto mb-3" />
                <p className="text-lg">No videos found</p>
                <p className="text-sm mt-1">Try different filters or check back later</p>
              </div>
            )}
          </div>
        )}
      </div>

      <Footer />
    </main>
  );
}
