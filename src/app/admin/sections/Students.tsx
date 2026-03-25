'use client';
import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';
import toast from 'react-hot-toast';
import { FaPlus, FaTrash, FaEdit, FaSave, FaTimes, FaSearch } from 'react-icons/fa';

interface Student {
  id?: string;
  name: string;
  class_name: string;
  mobile: string;
  email: string;
  guardian_name: string;
  address: string;
  created_at?: string;
}

const empty: Student = { name: '', class_name: 'Class 9', mobile: '', email: '', guardian_name: '', address: '' };

export default function StudentsSection() {
  const [items, setItems] = useState<Student[]>([]);
  const [editing, setEditing] = useState<Student | null>(null);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [filterClass, setFilterClass] = useState('All');

  useEffect(() => { load(); }, []);

  const load = async () => {
    const { data } = await supabase.from('students').select('*').order('created_at', { ascending: false });
    if (data) setItems(data);
    setLoading(false);
  };

  const save = async () => {
    if (!editing?.name || !editing?.mobile) { toast.error('Name and Mobile required'); return; }
    if (editing.id) {
      await supabase.from('students').update(editing).eq('id', editing.id);
      toast.success('Updated!');
    } else {
      await supabase.from('students').insert(editing);
      toast.success('Added!');
    }
    setEditing(null); load();
  };

  const remove = async (id: string) => {
    if (!confirm('Delete?')) return;
    await supabase.from('students').delete().eq('id', id);
    toast.success('Deleted'); load();
  };

  const filtered = items.filter(s =>
    (filterClass === 'All' || s.class_name === filterClass) &&
    (!search || s.name.toLowerCase().includes(search.toLowerCase()) || s.mobile.includes(search))
  );

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-[#1e3a5f]">Students</h2>
        <button onClick={() => setEditing({ ...empty })} className="btn-primary px-4 py-2 rounded-lg text-sm flex items-center gap-2">
          <FaPlus /> Add Student
        </button>
      </div>

      {editing && (
        <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Student Name</label>
              <input type="text" value={editing.name} onChange={(e) => setEditing({ ...editing, name: e.target.value })}
                className="w-full px-3 py-2 border rounded-lg outline-none focus:border-[#1e3a5f] text-gray-800" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Class</label>
              <select value={editing.class_name} onChange={(e) => setEditing({ ...editing, class_name: e.target.value })}
                className="w-full px-3 py-2 border rounded-lg outline-none focus:border-[#1e3a5f] text-gray-800">
                <option>Class 9</option><option>Class 10</option><option>Class 11</option><option>Class 12</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Mobile Number</label>
              <input type="tel" value={editing.mobile} onChange={(e) => setEditing({ ...editing, mobile: e.target.value })}
                className="w-full px-3 py-2 border rounded-lg outline-none focus:border-[#1e3a5f] text-gray-800" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Email (optional)</label>
              <input type="email" value={editing.email} onChange={(e) => setEditing({ ...editing, email: e.target.value })}
                className="w-full px-3 py-2 border rounded-lg outline-none focus:border-[#1e3a5f] text-gray-800" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Guardian Name</label>
              <input type="text" value={editing.guardian_name} onChange={(e) => setEditing({ ...editing, guardian_name: e.target.value })}
                className="w-full px-3 py-2 border rounded-lg outline-none focus:border-[#1e3a5f] text-gray-800" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Address</label>
              <input type="text" value={editing.address} onChange={(e) => setEditing({ ...editing, address: e.target.value })}
                className="w-full px-3 py-2 border rounded-lg outline-none focus:border-[#1e3a5f] text-gray-800" />
            </div>
          </div>
          <div className="flex gap-3 mt-4">
            <button onClick={save} className="btn-primary px-6 py-2 rounded-lg text-sm flex items-center gap-2"><FaSave /> Save</button>
            <button onClick={() => setEditing(null)} className="px-6 py-2 rounded-lg text-sm border text-gray-600 hover:bg-gray-50 flex items-center gap-2"><FaTimes /> Cancel</button>
          </div>
        </div>
      )}

      <div className="flex flex-wrap items-center gap-3 mb-4">
        <div className="relative flex-1 min-w-[200px]">
          <FaSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm" />
          <input type="text" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search by name or mobile..."
            className="w-full pl-9 pr-3 py-2 border rounded-lg text-sm outline-none focus:border-[#1e3a5f] text-gray-800" />
        </div>
        {['All', 'Class 9', 'Class 10', 'Class 11', 'Class 12'].map(c => (
          <button key={c} onClick={() => setFilterClass(c)}
            className={`px-3 py-1 rounded-full text-xs font-medium ${filterClass === c ? 'bg-[#1e3a5f] text-white' : 'bg-gray-100 text-gray-600'}`}>{c}</button>
        ))}
      </div>

      {loading ? <div className="flex justify-center py-10"><div className="spinner" /></div> : (
        <div className="overflow-x-auto">
          <table className="w-full text-sm bg-white rounded-xl overflow-hidden shadow admin-table">
            <thead>
              <tr>
                <th className="py-3 px-4 text-left">Name</th>
                <th className="py-3 px-4 text-left">Class</th>
                <th className="py-3 px-4 text-left">Mobile</th>
                <th className="py-3 px-4 text-left">Guardian</th>
                <th className="py-3 px-4 text-center">Joined</th>
                <th className="py-3 px-4 text-center">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((item) => (
                <tr key={item.id} className="border-b hover:bg-blue-50">
                  <td className="py-2 px-4 font-medium text-gray-800">{item.name}</td>
                  <td className="py-2 px-4">{item.class_name}</td>
                  <td className="py-2 px-4">{item.mobile}</td>
                  <td className="py-2 px-4">{item.guardian_name || '-'}</td>
                  <td className="py-2 px-4 text-center text-xs text-gray-500">
                    {item.created_at ? new Date(item.created_at).toLocaleDateString('en-IN') : '-'}
                  </td>
                  <td className="py-2 px-4 text-center">
                    <button onClick={() => setEditing(item)} className="text-blue-600 p-1 mr-2"><FaEdit /></button>
                    <button onClick={() => remove(item.id!)} className="text-red-600 p-1"><FaTrash /></button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="text-sm text-gray-500 mt-2 text-center">{filtered.length} student(s)</p>
        </div>
      )}
    </div>
  );
}
