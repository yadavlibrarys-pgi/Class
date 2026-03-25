'use client';
import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';
import toast from 'react-hot-toast';
import { FaPlus, FaTrash, FaEdit, FaSave, FaTimes } from 'react-icons/fa';

interface GalleryImage {
  id?: string;
  image_url: string;
  title: string;
  category: string;
  is_active: boolean;
}

const empty: GalleryImage = { image_url: '', title: '', category: '', is_active: true };

export default function GallerySection() {
  const [items, setItems] = useState<GalleryImage[]>([]);
  const [editing, setEditing] = useState<GalleryImage | null>(null);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);

  useEffect(() => { load(); }, []);

  const load = async () => {
    const { data } = await supabase.from('gallery').select('*').order('created_at', { ascending: false });
    if (data) setItems(data);
    setLoading(false);
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    const fileName = `${Date.now()}_${file.name}`;
    const { error } = await supabase.storage.from('gallery').upload(fileName, file);
    if (error) { toast.error('Upload failed'); setUploading(false); return; }
    const { data: urlData } = supabase.storage.from('gallery').getPublicUrl(fileName);
    if (editing) setEditing({ ...editing, image_url: urlData.publicUrl });
    toast.success('Uploaded!');
    setUploading(false);
  };

  const save = async () => {
    if (!editing?.image_url) { toast.error('Image URL required'); return; }
    if (editing.id) {
      await supabase.from('gallery').update(editing).eq('id', editing.id);
      toast.success('Updated!');
    } else {
      await supabase.from('gallery').insert(editing);
      toast.success('Added!');
    }
    setEditing(null); load();
  };

  const remove = async (id: string) => {
    if (!confirm('Delete?')) return;
    await supabase.from('gallery').delete().eq('id', id);
    toast.success('Deleted'); load();
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-[#1e3a5f]">Gallery</h2>
        <button onClick={() => setEditing({ ...empty })} className="btn-primary px-4 py-2 rounded-lg text-sm flex items-center gap-2">
          <FaPlus /> Add Image
        </button>
      </div>

      {editing && (
        <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
              <input type="text" value={editing.title} onChange={(e) => setEditing({ ...editing, title: e.target.value })}
                className="w-full px-3 py-2 border rounded-lg outline-none focus:border-[#1e3a5f] text-gray-800" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
              <input type="text" value={editing.category} onChange={(e) => setEditing({ ...editing, category: e.target.value })}
                className="w-full px-3 py-2 border rounded-lg outline-none focus:border-[#1e3a5f] text-gray-800" placeholder="e.g. Classroom, Events" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Upload Image</label>
              <input type="file" accept="image/*" onChange={handleFileUpload} className="w-full px-3 py-2 border rounded-lg text-gray-800" />
              {uploading && <p className="text-sm text-blue-600 mt-1">Uploading...</p>}
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Or paste Image URL</label>
              <input type="text" value={editing.image_url} onChange={(e) => setEditing({ ...editing, image_url: e.target.value })}
                className="w-full px-3 py-2 border rounded-lg outline-none focus:border-[#1e3a5f] text-gray-800" />
            </div>
            <div className="flex items-center gap-2">
              <input type="checkbox" checked={editing.is_active} onChange={(e) => setEditing({ ...editing, is_active: e.target.checked })} className="w-4 h-4" />
              <label className="text-sm text-gray-700">Active</label>
            </div>
          </div>
          {editing.image_url && (
            <div className="mt-4">
              <img src={editing.image_url} alt="" className="w-32 h-32 object-cover rounded-lg" />
            </div>
          )}
          <div className="flex gap-3 mt-4">
            <button onClick={save} className="btn-primary px-6 py-2 rounded-lg text-sm flex items-center gap-2"><FaSave /> Save</button>
            <button onClick={() => setEditing(null)} className="px-6 py-2 rounded-lg text-sm border text-gray-600 hover:bg-gray-50 flex items-center gap-2"><FaTimes /> Cancel</button>
          </div>
        </div>
      )}

      {loading ? <div className="flex justify-center py-10"><div className="spinner" /></div> : (
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {items.map((item) => (
            <div key={item.id} className="relative group rounded-xl overflow-hidden shadow bg-white">
              <img src={item.image_url} alt={item.title} className="w-full aspect-square object-cover" />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/50 transition-all flex items-center justify-center gap-2 opacity-0 group-hover:opacity-100">
                <button onClick={() => setEditing(item)} className="bg-white p-2 rounded-full text-blue-600"><FaEdit /></button>
                <button onClick={() => remove(item.id!)} className="bg-white p-2 rounded-full text-red-600"><FaTrash /></button>
              </div>
              <p className="text-xs text-gray-700 p-2 truncate">{item.title}</p>
            </div>
          ))}
          {items.length === 0 && <p className="col-span-full text-center text-gray-400 py-8">No images yet</p>}
        </div>
      )}
    </div>
  );
}
