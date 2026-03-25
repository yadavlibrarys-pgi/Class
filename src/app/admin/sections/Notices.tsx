'use client';
import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';
import toast from 'react-hot-toast';
import { FaPlus, FaTrash, FaEdit, FaSave, FaTimes } from 'react-icons/fa';

interface Notice {
  id?: string;
  text: string;
  is_active: boolean;
}

export default function NoticesSection() {
  const [items, setItems] = useState<Notice[]>([]);
  const [editing, setEditing] = useState<Notice | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => { load(); }, []);

  const load = async () => {
    const { data } = await supabase.from('notices').select('*').order('created_at', { ascending: false });
    if (data) setItems(data);
    setLoading(false);
  };

  const save = async () => {
    if (!editing?.text) { toast.error('Text required'); return; }
    if (editing.id) {
      await supabase.from('notices').update({ text: editing.text, is_active: editing.is_active }).eq('id', editing.id);
      toast.success('Updated!');
    } else {
      await supabase.from('notices').insert({ text: editing.text, is_active: editing.is_active });
      toast.success('Added!');
    }
    setEditing(null); load();
  };

  const remove = async (id: string) => {
    if (!confirm('Delete?')) return;
    await supabase.from('notices').delete().eq('id', id);
    toast.success('Deleted'); load();
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-[#1e3a5f]">Notices (Ticker)</h2>
        <button onClick={() => setEditing({ text: '', is_active: true })} className="btn-primary px-4 py-2 rounded-lg text-sm flex items-center gap-2">
          <FaPlus /> Add Notice
        </button>
      </div>

      {editing && (
        <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Notice Text</label>
              <textarea value={editing.text} onChange={(e) => setEditing({ ...editing, text: e.target.value })}
                className="w-full px-3 py-2 border rounded-lg outline-none focus:border-[#1e3a5f] text-gray-800" rows={3} />
            </div>
            <div className="flex items-center gap-2">
              <input type="checkbox" checked={editing.is_active} onChange={(e) => setEditing({ ...editing, is_active: e.target.checked })} className="w-4 h-4" />
              <label className="text-sm text-gray-700">Active (Show on website)</label>
            </div>
            <div className="flex gap-3">
              <button onClick={save} className="btn-primary px-6 py-2 rounded-lg text-sm flex items-center gap-2"><FaSave /> Save</button>
              <button onClick={() => setEditing(null)} className="px-6 py-2 rounded-lg text-sm border text-gray-600 hover:bg-gray-50 flex items-center gap-2"><FaTimes /> Cancel</button>
            </div>
          </div>
        </div>
      )}

      {loading ? <div className="flex justify-center py-10"><div className="spinner" /></div> : (
        <div className="space-y-3">
          {items.map((item) => (
            <div key={item.id} className="bg-white rounded-xl shadow p-4 flex items-center gap-4">
              <div className="flex-1 min-w-0">
                <p className="text-gray-800 text-sm">{item.text}</p>
              </div>
              <span className={`px-2 py-0.5 rounded-full text-xs font-medium flex-shrink-0 ${item.is_active ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                {item.is_active ? 'Active' : 'Off'}
              </span>
              <div className="flex gap-2 flex-shrink-0">
                <button onClick={() => setEditing(item)} className="text-blue-600 hover:text-blue-800 p-2"><FaEdit /></button>
                <button onClick={() => remove(item.id!)} className="text-red-600 hover:text-red-800 p-2"><FaTrash /></button>
              </div>
            </div>
          ))}
          {items.length === 0 && <p className="text-center text-gray-400 py-8">No notices yet</p>}
        </div>
      )}
    </div>
  );
}
