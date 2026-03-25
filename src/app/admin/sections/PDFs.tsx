'use client';
import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';
import toast from 'react-hot-toast';
import { FaPlus, FaTrash, FaEdit, FaSave, FaTimes } from 'react-icons/fa';

interface PDF {
  id?: string;
  class_name: string;
  subject: string;
  title: string;
  file_url: string;
  description: string;
  category: string;
  is_active: boolean;
}

const empty: PDF = { class_name: 'Class 9', subject: 'Physics', title: '', file_url: '', description: '', category: '', is_active: true };

export default function PDFsSection() {
  const [items, setItems] = useState<PDF[]>([]);
  const [editing, setEditing] = useState<PDF | null>(null);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);

  useEffect(() => { load(); }, []);

  const load = async () => {
    const { data } = await supabase.from('pdfs').select('*').order('created_at', { ascending: false });
    if (data) setItems(data);
    setLoading(false);
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    const fileName = `${Date.now()}_${file.name}`;
    const { error } = await supabase.storage.from('pdfs').upload(fileName, file);
    if (error) {
      toast.error('Upload failed: ' + error.message);
      setUploading(false);
      return;
    }
    const { data: urlData } = supabase.storage.from('pdfs').getPublicUrl(fileName);
    if (editing) {
      setEditing({ ...editing, file_url: urlData.publicUrl });
    }
    toast.success('File uploaded!');
    setUploading(false);
  };

  const save = async () => {
    if (!editing?.title || !editing?.file_url) { toast.error('Title and File URL required'); return; }
    if (editing.id) {
      await supabase.from('pdfs').update(editing).eq('id', editing.id);
      toast.success('Updated!');
    } else {
      await supabase.from('pdfs').insert(editing);
      toast.success('Added!');
    }
    setEditing(null); load();
  };

  const remove = async (id: string) => {
    if (!confirm('Delete?')) return;
    await supabase.from('pdfs').delete().eq('id', id);
    toast.success('Deleted'); load();
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-[#1e3a5f]">PDFs / Study Material</h2>
        <button onClick={() => setEditing({ ...empty })} className="btn-primary px-4 py-2 rounded-lg text-sm flex items-center gap-2">
          <FaPlus /> Add PDF
        </button>
      </div>

      {editing && (
        <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
          <h3 className="font-bold text-lg mb-4">{editing.id ? 'Edit PDF' : 'Add New PDF'}</h3>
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
              <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
              <input type="text" value={editing.title} onChange={(e) => setEditing({ ...editing, title: e.target.value })}
                className="w-full px-3 py-2 border rounded-lg outline-none focus:border-[#1e3a5f] text-gray-800" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
              <input type="text" value={editing.category} onChange={(e) => setEditing({ ...editing, category: e.target.value })}
                className="w-full px-3 py-2 border rounded-lg outline-none focus:border-[#1e3a5f] text-gray-800" placeholder="e.g. Notes, Question Bank" />
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">Upload PDF File</label>
              <input type="file" accept=".pdf" onChange={handleFileUpload}
                className="w-full px-3 py-2 border rounded-lg text-gray-800" />
              {uploading && <p className="text-sm text-blue-600 mt-1">Uploading...</p>}
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">Or paste PDF URL directly</label>
              <input type="text" value={editing.file_url} onChange={(e) => setEditing({ ...editing, file_url: e.target.value })}
                className="w-full px-3 py-2 border rounded-lg outline-none focus:border-[#1e3a5f] text-gray-800" placeholder="https://..." />
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
              <textarea value={editing.description} onChange={(e) => setEditing({ ...editing, description: e.target.value })}
                className="w-full px-3 py-2 border rounded-lg outline-none focus:border-[#1e3a5f] text-gray-800" rows={2} />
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
        <div className="overflow-x-auto">
          <table className="w-full text-sm bg-white rounded-xl overflow-hidden shadow admin-table">
            <thead>
              <tr>
                <th className="py-3 px-4 text-left">Title</th>
                <th className="py-3 px-4 text-left">Class</th>
                <th className="py-3 px-4 text-left">Subject</th>
                <th className="py-3 px-4 text-center">Status</th>
                <th className="py-3 px-4 text-center">Actions</th>
              </tr>
            </thead>
            <tbody>
              {items.map((item) => (
                <tr key={item.id} className="border-b hover:bg-blue-50">
                  <td className="py-2 px-4 font-medium text-gray-800">{item.title}</td>
                  <td className="py-2 px-4">{item.class_name}</td>
                  <td className="py-2 px-4">{item.subject}</td>
                  <td className="py-2 px-4 text-center">
                    <span className={`px-2 py-0.5 rounded-full text-xs ${item.is_active ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                      {item.is_active ? 'Active' : 'Off'}
                    </span>
                  </td>
                  <td className="py-2 px-4 text-center">
                    <button onClick={() => setEditing(item)} className="text-blue-600 p-1 mr-2"><FaEdit /></button>
                    <button onClick={() => remove(item.id!)} className="text-red-600 p-1"><FaTrash /></button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {items.length === 0 && <p className="text-center text-gray-400 py-8">No PDFs yet</p>}
        </div>
      )}
    </div>
  );
}
