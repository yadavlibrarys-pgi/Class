'use client';
import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';
import toast from 'react-hot-toast';
import { FaPlus, FaTrash, FaEdit, FaSave, FaTimes } from 'react-icons/fa';

interface Slide {
  id?: string;
  image_url: string;
  title: string;
  subtitle: string;
  button_text: string;
  button_link: string;
  sort_order: number;
  is_active: boolean;
}

const empty: Slide = { image_url: '', title: '', subtitle: '', button_text: 'Explore Classes', button_link: '/classes', sort_order: 0, is_active: true };

export default function HeroSlidesSection() {
  const [slides, setSlides] = useState<Slide[]>([]);
  const [editing, setEditing] = useState<Slide | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => { fetch(); }, []);

  const fetch = async () => {
    const { data } = await supabase.from('hero_slides').select('*').order('sort_order');
    if (data) setSlides(data);
    setLoading(false);
  };

  const save = async () => {
    if (!editing) return;
    if (!editing.title) { toast.error('Title is required'); return; }

    if (editing.id) {
      const { error } = await supabase.from('hero_slides').update(editing).eq('id', editing.id);
      if (error) toast.error('Failed to update');
      else toast.success('Slide updated!');
    } else {
      const { error } = await supabase.from('hero_slides').insert(editing);
      if (error) toast.error('Failed to add');
      else toast.success('Slide added!');
    }
    setEditing(null);
    fetch();
  };

  const remove = async (id: string) => {
    if (!confirm('Delete this slide?')) return;
    await supabase.from('hero_slides').delete().eq('id', id);
    toast.success('Deleted');
    fetch();
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-[#1e3a5f]">Hero Slides</h2>
        <button onClick={() => setEditing({ ...empty })} className="btn-primary px-4 py-2 rounded-lg text-sm flex items-center gap-2">
          <FaPlus /> Add Slide
        </button>
      </div>

      {/* Edit Form */}
      {editing && (
        <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
          <h3 className="font-bold text-lg mb-4">{editing.id ? 'Edit Slide' : 'Add New Slide'}</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
              <input type="text" value={editing.title} onChange={(e) => setEditing({ ...editing, title: e.target.value })}
                className="w-full px-3 py-2 border rounded-lg outline-none focus:border-[#1e3a5f] text-gray-800" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Subtitle</label>
              <input type="text" value={editing.subtitle} onChange={(e) => setEditing({ ...editing, subtitle: e.target.value })}
                className="w-full px-3 py-2 border rounded-lg outline-none focus:border-[#1e3a5f] text-gray-800" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Image URL</label>
              <input type="text" value={editing.image_url} onChange={(e) => setEditing({ ...editing, image_url: e.target.value })}
                className="w-full px-3 py-2 border rounded-lg outline-none focus:border-[#1e3a5f] text-gray-800" placeholder="https://..." />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Button Text</label>
              <input type="text" value={editing.button_text} onChange={(e) => setEditing({ ...editing, button_text: e.target.value })}
                className="w-full px-3 py-2 border rounded-lg outline-none focus:border-[#1e3a5f] text-gray-800" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Button Link</label>
              <input type="text" value={editing.button_link} onChange={(e) => setEditing({ ...editing, button_link: e.target.value })}
                className="w-full px-3 py-2 border rounded-lg outline-none focus:border-[#1e3a5f] text-gray-800" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Sort Order</label>
              <input type="number" value={editing.sort_order} onChange={(e) => setEditing({ ...editing, sort_order: parseInt(e.target.value) || 0 })}
                className="w-full px-3 py-2 border rounded-lg outline-none focus:border-[#1e3a5f] text-gray-800" />
            </div>
            <div className="flex items-center gap-2">
              <input type="checkbox" checked={editing.is_active} onChange={(e) => setEditing({ ...editing, is_active: e.target.checked })} className="w-4 h-4" />
              <label className="text-sm text-gray-700">Active</label>
            </div>
          </div>
          <div className="flex gap-3 mt-4">
            <button onClick={save} className="btn-primary px-6 py-2 rounded-lg text-sm flex items-center gap-2"><FaSave /> Save</button>
            <button onClick={() => setEditing(null)} className="px-6 py-2 rounded-lg text-sm border text-gray-600 hover:bg-gray-50 flex items-center gap-2"><FaTimes /> Cancel</button>
          </div>
        </div>
      )}

      {/* List */}
      {loading ? (
        <div className="flex justify-center py-10"><div className="spinner" /></div>
      ) : (
        <div className="grid gap-4">
          {slides.map((slide) => (
            <div key={slide.id} className="bg-white rounded-xl shadow p-4 flex items-center gap-4">
              <div className="w-20 h-14 rounded-lg bg-gray-200 overflow-hidden flex-shrink-0">
                {slide.image_url ? (
                  <img src={slide.image_url} alt="" className="w-full h-full object-cover" />
                ) : (
                  <div className="w-full h-full bg-gradient-to-br from-[#1e3a5f] to-[#2c5282]" />
                )}
              </div>
              <div className="flex-1 min-w-0">
                <h4 className="font-bold text-[#1e3a5f] truncate">{slide.title}</h4>
                <p className="text-gray-500 text-sm truncate">{slide.subtitle}</p>
              </div>
              <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${slide.is_active ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                {slide.is_active ? 'Active' : 'Inactive'}
              </span>
              <div className="flex gap-2">
                <button onClick={() => setEditing(slide)} className="text-blue-600 hover:text-blue-800 p-2"><FaEdit /></button>
                <button onClick={() => remove(slide.id!)} className="text-red-600 hover:text-red-800 p-2"><FaTrash /></button>
              </div>
            </div>
          ))}
          {slides.length === 0 && <p className="text-center text-gray-400 py-8">No slides yet. Add one!</p>}
        </div>
      )}
    </div>
  );
}
