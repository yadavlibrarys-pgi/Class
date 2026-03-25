'use client';
import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';
import toast from 'react-hot-toast';
import { FaPlus, FaTrash, FaEdit, FaSave, FaTimes } from 'react-icons/fa';

interface Video {
  id?: string;
  class_name: string;
  subject: string;
  title: string;
  video_url: string;
  description: string;
  category: string;
  is_active: boolean;
}

const empty: Video = { class_name: 'Class 9', subject: 'Physics', title: '', video_url: '', description: '', category: '', is_active: true };

export default function VideosSection() {
  const [items, setItems] = useState<Video[]>([]);
  const [editing, setEditing] = useState<Video | null>(null);
  const [loading, setLoading] = useState(true);
  const [filterClass, setFilterClass] = useState('All');
  const [filterSubject, setFilterSubject] = useState('All');

  useEffect(() => { load(); }, []);

  const load = async () => {
    const { data } = await supabase.from('class_videos').select('*').order('created_at', { ascending: false });
    if (data) setItems(data);
    setLoading(false);
  };

  const save = async () => {
    if (!editing?.title || !editing?.video_url) { toast.error('Title and Video URL required'); return; }
    if (editing.id) {
      await supabase.from('class_videos').update(editing).eq('id', editing.id);
      toast.success('Updated!');
    } else {
      await supabase.from('class_videos').insert(editing);
      toast.success('Added!');
    }
    setEditing(null); load();
  };

  const remove = async (id: string) => {
    if (!confirm('Delete?')) return;
    await supabase.from('class_videos').delete().eq('id', id);
    toast.success('Deleted'); load();
  };

  const filtered = items.filter(v =>
    (filterClass === 'All' || v.class_name === filterClass) &&
    (filterSubject === 'All' || v.subject === filterSubject)
  );

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-[#1e3a5f]">Class Videos</h2>
        <button onClick={() => setEditing({ ...empty })} className="btn-primary px-4 py-2 rounded-lg text-sm flex items-center gap-2">
          <FaPlus /> Add Video
        </button>
      </div>

      {editing && (
        <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
          <h3 className="font-bold text-lg mb-4">{editing.id ? 'Edit Video' : 'Add New Video'}</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Class</label>
              <select value={editing.class_name} onChange={(e) => setEditing({ ...editing, class_name: e.target.value })}
                className="w-full px-3 py-2 border rounded-lg outline-none focus:border-[#1e3a5f] text-gray-800">
                <option>Class 9</option><option>Class 10</option><option>Class 11</option><option>Class 12</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Subject</label>
              <select value={editing.subject} onChange={(e) => setEditing({ ...editing, subject: e.target.value })}
                className="w-full px-3 py-2 border rounded-lg outline-none focus:border-[#1e3a5f] text-gray-800">
                <option>Physics</option><option>Chemistry</option><option>Maths</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Title / Name</label>
              <input type="text" value={editing.title} onChange={(e) => setEditing({ ...editing, title: e.target.value })}
                className="w-full px-3 py-2 border rounded-lg outline-none focus:border-[#1e3a5f] text-gray-800" placeholder="e.g. Chapter 1 - Motion" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Video URL (YouTube or other)</label>
              <input type="text" value={editing.video_url} onChange={(e) => setEditing({ ...editing, video_url: e.target.value })}
                className="w-full px-3 py-2 border rounded-lg outline-none focus:border-[#1e3a5f] text-gray-800" placeholder="https://youtube.com/watch?v=..." />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Category (optional)</label>
              <input type="text" value={editing.category} onChange={(e) => setEditing({ ...editing, category: e.target.value })}
                className="w-full px-3 py-2 border rounded-lg outline-none focus:border-[#1e3a5f] text-gray-800" placeholder="e.g. Basic, Advanced, Revision" />
            </div>
            <div className="flex items-center gap-2 mt-6">
              <input type="checkbox" checked={editing.is_active} onChange={(e) => setEditing({ ...editing, is_active: e.target.checked })} className="w-4 h-4" />
              <label className="text-sm text-gray-700">Active</label>
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">Description / Text below video</label>
              <textarea value={editing.description} onChange={(e) => setEditing({ ...editing, description: e.target.value })}
                className="w-full px-3 py-2 border rounded-lg outline-none focus:border-[#1e3a5f] text-gray-800" rows={3} placeholder="Write description for students..." />
            </div>
          </div>
          <div className="flex gap-3 mt-4">
            <button onClick={save} className="btn-primary px-6 py-2 rounded-lg text-sm flex items-center gap-2"><FaSave /> Save</button>
            <button onClick={() => setEditing(null)} className="px-6 py-2 rounded-lg text-sm border text-gray-600 hover:bg-gray-50 flex items-center gap-2"><FaTimes /> Cancel</button>
          </div>
        </div>
      )}

      {/* Filters */}
      <div className="flex flex-wrap gap-2 mb-4">
        {['All', 'Class 9', 'Class 10', 'Class 11', 'Class 12'].map(c => (
          <button key={c} onClick={() => setFilterClass(c)}
            className={`px-3 py-1 rounded-full text-xs font-medium ${filterClass === c ? 'bg-[#1e3a5f] text-white' : 'bg-white text-gray-600 border'}`}>{c}</button>
        ))}
        <span className="mx-2 text-gray-300">|</span>
        {['All', 'Physics', 'Chemistry', 'Maths'].map(s => (
          <button key={s} onClick={() => setFilterSubject(s)}
            className={`px-3 py-1 rounded-full text-xs font-medium ${filterSubject === s ? 'bg-[#e53e3e] text-white' : 'bg-white text-gray-600 border'}`}>{s}</button>
        ))}
      </div>

      {loading ? <div className="flex justify-center py-10"><div className="spinner" /></div> : (
        <div className="overflow-x-auto">
          <table className="w-full text-sm bg-white rounded-xl overflow-hidden shadow admin-table">
            <thead>
              <tr>
                <th className="py-3 px-4 text-left">Title</th>
                <th className="py-3 px-4 text-left">Class</th>
                <th className="py-3 px-4 text-left">Subject</th>
                <th className="py-3 px-4 text-left">Category</th>
                <th className="py-3 px-4 text-center">Status</th>
                <th className="py-3 px-4 text-center">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((item) => (
                <tr key={item.id} className="border-b hover:bg-blue-50">
                  <td className="py-2 px-4 font-medium text-gray-800 max-w-[200px] truncate">{item.title}</td>
                  <td className="py-2 px-4">{item.class_name}</td>
                  <td className="py-2 px-4">{item.subject}</td>
                  <td className="py-2 px-4">{item.category || '-'}</td>
                  <td className="py-2 px-4 text-center">
                    <span className={`px-2 py-0.5 rounded-full text-xs ${item.is_active ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                      {item.is_active ? 'Active' : 'Off'}
                    </span>
                  </td>
                  <td className="py-2 px-4 text-center">
                    <button onClick={() => setEditing(item)} className="text-blue-600 hover:text-blue-800 p-1 mr-2"><FaEdit /></button>
                    <button onClick={() => remove(item.id!)} className="text-red-600 hover:text-red-800 p-1"><FaTrash /></button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {filtered.length === 0 && <p className="text-center text-gray-400 py-8">No videos found</p>}
        </div>
      )}
    </div>
  );
}
