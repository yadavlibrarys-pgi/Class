'use client';
import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';
import toast from 'react-hot-toast';
import { FaPlus, FaTrash, FaEdit, FaSave, FaTimes } from 'react-icons/fa';

interface Banner {
  id?: string;
  title: string;
  description: string;
  badge: string;
  bg_color: string;
  is_active: boolean;
}

const empty: Banner = { title: '', description: '', badge: '', bg_color: 'linear-gradient(135deg, #e53e3e, #c53030)', is_active: true };

export default function BannersSection() {
  const [items, setItems] = useState<Banner[]>([]);
  const [editing, setEditing] = useState<Banner | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => { load(); }, []);

  const load = async () => {
    const { data } = await supabase.from('banners').select('*').order('created_at', { ascending: false });
    if (data) setItems(data);
    setLoading(false);
  };

  const save = async () => {
    if (!editing?.title) { toast.error('Title required'); return; }
    if (editing.id) {
      await supabase.from('banners').update(editing).eq('id', editing.id);
      toast.success('Updated!');
    } else {
      await supabase.from('banners').insert(editing);
      toast.success('Added!');
    }
    setEditing(null); load();
  };

  const remove = async (id: string) => {
    if (!confirm('Delete?')) return;
    await supabase.from('banners').delete().eq('id', id);
    toast.success('Deleted'); load();
  };

  const colorPresets = [
    'linear-gradient(135deg, #e53e3e, #c53030)',
    'linear-gradient(135deg, #1e3a5f, #2c5282)',
    'linear-gradient(135deg, #38a169, #276749)',
    'linear-gradient(135deg, #d69e2e, #b7791f)',
    'linear-gradient(135deg, #805ad5, #6b46c1)',
    'linear-gradient(135deg, #dd6b20, #c05621)',
  ];

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-[#1e3a5f]">Banners (New Batch / Upcoming)</h2>
        <button onClick={() => setEditing({ ...empty })} className="btn-primary px-4 py-2 rounded-lg text-sm flex items-center gap-2">
          <FaPlus /> Add Banner
        </button>
      </div>

      {editing && (
        <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
              <input type="text" value={editing.title} onChange={(e) => setEditing({ ...editing, title: e.target.value })}
                className="w-full px-3 py-2 border rounded-lg outline-none focus:border-[#1e3a5f] text-gray-800" placeholder="e.g. New Batch Starting!" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Badge Text</label>
              <input type="text" value={editing.badge} onChange={(e) => setEditing({ ...editing, badge: e.target.value })}
                className="w-full px-3 py-2 border rounded-lg outline-none focus:border-[#1e3a5f] text-gray-800" placeholder="e.g. NEW, UPCOMING" />
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
              <textarea value={editing.description} onChange={(e) => setEditing({ ...editing, description: e.target.value })}
                className="w-full px-3 py-2 border rounded-lg outline-none focus:border-[#1e3a5f] text-gray-800" rows={2} />
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">Background Color</label>
              <div className="flex flex-wrap gap-2 mt-1">
                {colorPresets.map((c, i) => (
                  <button key={i} onClick={() => setEditing({ ...editing, bg_color: c })}
                    className={`w-10 h-10 rounded-lg border-2 ${editing.bg_color === c ? 'border-black' : 'border-transparent'}`}
                    style={{ background: c }} />
                ))}
              </div>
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

      {loading ? <div className="flex justify-center py-10"><div className="spinner" /></div> : (
        <div className="space-y-3">
          {items.map((item) => (
            <div key={item.id} className="rounded-xl p-4 text-white relative overflow-hidden" style={{ background: item.bg_color }}>
              <div className="flex items-center justify-between">
                <div>
                  {item.badge && <span className="inline-block bg-white/20 px-2 py-0.5 rounded-full text-xs font-bold mb-1">{item.badge}</span>}
                  <h4 className="font-bold">{item.title}</h4>
                  <p className="text-white/80 text-sm">{item.description}</p>
                </div>
                <div className="flex gap-2">
                  <button onClick={() => setEditing(item)} className="bg-white/20 p-2 rounded-lg hover:bg-white/30"><FaEdit /></button>
                  <button onClick={() => remove(item.id!)} className="bg-white/20 p-2 rounded-lg hover:bg-white/30"><FaTrash /></button>
                </div>
              </div>
              <span className={`absolute top-2 right-2 px-2 py-0.5 rounded-full text-xs font-medium ${item.is_active ? 'bg-green-400/30 text-green-100' : 'bg-red-400/30 text-red-100'}`}>
                {item.is_active ? 'Active' : 'Off'}
              </span>
            </div>
          ))}
          {items.length === 0 && <p className="text-center text-gray-400 py-8">No banners yet</p>}
        </div>
      )}
    </div>
  );
}
