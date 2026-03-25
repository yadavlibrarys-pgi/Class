'use client';
import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { FaTimes, FaChevronLeft, FaChevronRight, FaImages } from 'react-icons/fa';

interface GalleryImage {
  id: string;
  image_url: string;
  title: string;
  category: string;
}

export default function GalleryPage() {
  const [images, setImages] = useState<GalleryImage[]>([]);
  const [selected, setSelected] = useState<number | null>(null);
  const [filter, setFilter] = useState('All');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchImages();
  }, []);

  const fetchImages = async () => {
    const { data } = await supabase
      .from('gallery')
      .select('*')
      .eq('is_active', true)
      .order('created_at', { ascending: false });
    if (data) setImages(data);
    setLoading(false);
  };

  const categories = ['All', ...Array.from(new Set(images.map(i => i.category).filter(Boolean)))];
  const filtered = filter === 'All' ? images : images.filter(i => i.category === filter);

  return (
    <main className="min-h-screen bg-gray-50">
      <Navbar />

      <div className="bg-gradient-to-r from-[#1e3a5f] to-[#2c5282] py-12">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">Gallery</h1>
          <p className="text-gray-300">Moments from CWA Science Classes</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {categories.length > 1 && (
          <div className="flex flex-wrap justify-center gap-2 mb-8">
            {categories.map((cat) => (
              <button key={cat} onClick={() => setFilter(cat)}
                className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all ${
                  filter === cat ? 'bg-[#1e3a5f] text-white' : 'bg-white text-gray-600 border hover:shadow'
                }`}>{cat}</button>
            ))}
          </div>
        )}

        {loading ? (
          <div className="flex justify-center py-20"><div className="spinner" /></div>
        ) : filtered.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {filtered.map((img, i) => (
              <div key={img.id} onClick={() => setSelected(i)}
                className="relative group cursor-pointer rounded-xl overflow-hidden shadow-md card-hover aspect-square">
                <img src={img.image_url} alt={img.title} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all flex items-end">
                  <p className="text-white text-sm font-medium p-3 translate-y-full group-hover:translate-y-0 transition-transform">
                    {img.title}
                  </p>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-20 text-gray-400">
            <FaImages className="text-5xl mx-auto mb-3" />
            <p className="text-lg">No images yet</p>
          </div>
        )}
      </div>

      {/* Lightbox */}
      {selected !== null && (
        <div className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center" onClick={() => setSelected(null)}>
          <button onClick={() => setSelected(null)} className="absolute top-4 right-4 text-white text-2xl hover:text-gray-300 z-50">
            <FaTimes />
          </button>
          <button onClick={(e) => { e.stopPropagation(); setSelected(Math.max(0, selected - 1)); }}
            className="absolute left-4 text-white text-2xl hover:text-gray-300">
            <FaChevronLeft />
          </button>
          <img src={filtered[selected]?.image_url} alt="" className="max-h-[85vh] max-w-[90vw] object-contain rounded-lg" onClick={(e) => e.stopPropagation()} />
          <button onClick={(e) => { e.stopPropagation(); setSelected(Math.min(filtered.length - 1, selected + 1)); }}
            className="absolute right-4 text-white text-2xl hover:text-gray-300">
            <FaChevronRight />
          </button>
          <p className="absolute bottom-4 text-white text-center">{filtered[selected]?.title}</p>
        </div>
      )}

      <Footer />
    </main>
  );
}
