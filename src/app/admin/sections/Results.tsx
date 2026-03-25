'use client';
import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';
import toast from 'react-hot-toast';
import { FaPlus, FaTrash, FaEdit, FaSave, FaTimes, FaSearch, FaGlobe } from 'react-icons/fa';

interface Result {
  id?: string;
  student_name: string;
  class_name: string;
  subject: string;
  mobile: string;
  test_name: string;
  total_marks: number;
  obtained_marks: number;
  percentage: number;
  remarks: string;
  is_public: boolean;
  visible_until: string;
}

const empty: Result = {
  student_name: '', class_name: 'Class 9', subject: 'Physics', mobile: '',
  test_name: '', total_marks: 100, obtained_marks: 0, percentage: 0,
  remarks: '', is_public: false, visible_until: ''
};

export default function ResultsSection() {
  const [items, setItems] = useState<Result[]>([]);
  const [editing, setEditing] = useState<Result | null>(null);
  const [loading, setLoading] = useState(true);
  const [filterClass, setFilterClass] = useState('All');
  const [filterSubject, setFilterSubject] = useState('All');
  const [search, setSearch] = useState('');
  // Batch settings
  const [batchVisible, setBatchVisible] = useState('');
  const [batchPublic, setBatchPublic] = useState(false);

  useEffect(() => { load(); }, []);

  const load = async () => {
    const { data } = await supabase.from('results').select('*').order('created_at', { ascending: false });
    if (data) setItems(data);
    setLoading(false);
  };

  const calcPercentage = (obtained: number, total: number) => {
    if (total <= 0) return 0;
    return Math.round((obtained / total) * 100 * 10) / 10;
  };

  const save = async () => {
    if (!editing?.student_name || !editing?.test_name) { toast.error('Name and Test required'); return; }
    const pct = calcPercentage(editing.obtained_marks, editing.total_marks);
    const data = { ...editing, percentage: pct };

    if (editing.id) {
      await supabase.from('results').update(data).eq('id', editing.id);
      toast.success('Updated!');
    } else {
      await supabase.from('results').insert(data);
      toast.success('Added!');
    }
    setEditing(null); load();
  };

  const remove = async (id: string) => {
    if (!confirm('Delete?')) return;
    await supabase.from('results').delete().eq('id', id);
    toast.success('Deleted'); load();
  };

  // Batch update visibility date for filtered results
  const applyBatchSettings = async () => {
    const toUpdate = filtered.map(r => r.id!);
    if (toUpdate.length === 0) { toast.error('No results to update'); return; }
    if (!confirm(`Apply settings to ${toUpdate.length} results?`)) return;

    for (const id of toUpdate) {
      await supabase.from('results').update({
        visible_until: batchVisible || null,
        is_public: batchPublic,
      }).eq('id', id);
    }
    toast.success(`Updated ${toUpdate.length} results!`);
    load();
  };

  const filtered = items.filter(r =>
    (filterClass === 'All' || r.class_name === filterClass) &&
    (filterSubject === 'All' || r.subject === filterSubject) &&
    (!search || r.student_name.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <div>
      <div className="flex items-center justify-between mb-6 flex-wrap gap-2">
        <h2 className="text-2xl font-bold text-[#1e3a5f]">Results</h2>
        <button onClick={() => setEditing({ ...empty })} className="btn-primary px-4 py-2 rounded-lg text-sm flex items-center gap-2">
          <FaPlus /> Add Result
        </button>
      </div>

      {editing && (
        <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
          <h3 className="font-bold text-lg mb-4">{editing.id ? 'Edit Result' : 'Add New Result'}</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Student Name</label>
              <input type="text" value={editing.student_name} onChange={(e) => setEditing({ ...editing, student_name: e.target.value })}
                className="w-full px-3 py-2 border rounded-lg outline-none focus:border-[#1e3a5f] text-gray-800" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Mobile</label>
              <input type="tel" value={editing.mobile} onChange={(e) => setEditing({ ...editing, mobile: e.target.value })}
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
              <label className="block text-sm font-medium text-gray-700 mb-1">Subject</label>
              <select value={editing.subject} onChange={(e) => setEditing({ ...editing, subject: e.target.value })}
                className="w-full px-3 py-2 border rounded-lg outline-none focus:border-[#1e3a5f] text-gray-800">
                <option>Physics</option><option>Chemistry</option><option>Maths</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Test Name</label>
              <input type="text" value={editing.test_name} onChange={(e) => setEditing({ ...editing, test_name: e.target.value })}
                className="w-full px-3 py-2 border rounded-lg outline-none focus:border-[#1e3a5f] text-gray-800" placeholder="e.g. Weekly Test 1" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Total Marks</label>
              <input type="number" value={editing.total_marks} onChange={(e) => setEditing({ ...editing, total_marks: parseInt(e.target.value) || 0 })}
                className="w-full px-3 py-2 border rounded-lg outline-none focus:border-[#1e3a5f] text-gray-800" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Obtained Marks</label>
              <input type="number" value={editing.obtained_marks} onChange={(e) => setEditing({ ...editing, obtained_marks: parseInt(e.target.value) || 0 })}
                className="w-full px-3 py-2 border rounded-lg outline-none focus:border-[#1e3a5f] text-gray-800" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Visible Until (Date)</label>
              <input type="datetime-local" value={editing.visible_until ? editing.visible_until.slice(0, 16) : ''} 
                onChange={(e) => setEditing({ ...editing, visible_until: e.target.value ? new Date(e.target.value).toISOString() : '' })}
                className="w-full px-3 py-2 border rounded-lg outline-none focus:border-[#1e3a5f] text-gray-800" />
              <p className="text-xs text-gray-500 mt-1">Leave empty = always visible</p>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Remarks</label>
              <input type="text" value={editing.remarks} onChange={(e) => setEditing({ ...editing, remarks: e.target.value })}
                className="w-full px-3 py-2 border rounded-lg outline-none focus:border-[#1e3a5f] text-gray-800" placeholder="Good, Needs Improvement..." />
            </div>
            <div className="flex items-center gap-4 mt-6">
              <label className="flex items-center gap-2 text-sm text-gray-700">
                <input type="checkbox" checked={editing.is_public} onChange={(e) => setEditing({ ...editing, is_public: e.target.checked })} className="w-4 h-4" />
                Make Public (visible in public results)
              </label>
            </div>
          </div>
          <div className="flex gap-3 mt-4">
            <button onClick={save} className="btn-primary px-6 py-2 rounded-lg text-sm flex items-center gap-2"><FaSave /> Save</button>
            <button onClick={() => setEditing(null)} className="px-6 py-2 rounded-lg text-sm border text-gray-600 hover:bg-gray-50 flex items-center gap-2"><FaTimes /> Cancel</button>
          </div>
        </div>
      )}

      {/* Filters */}
      <div className="bg-white rounded-xl shadow p-4 mb-4">
        <div className="flex flex-wrap items-center gap-3">
          <div className="relative flex-1 min-w-[200px]">
            <FaSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm" />
            <input type="text" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search student..."
              className="w-full pl-9 pr-3 py-2 border rounded-lg text-sm outline-none focus:border-[#1e3a5f] text-gray-800" />
          </div>
          {['All', 'Class 9', 'Class 10', 'Class 11', 'Class 12'].map(c => (
            <button key={c} onClick={() => setFilterClass(c)}
              className={`px-3 py-1 rounded-full text-xs font-medium ${filterClass === c ? 'bg-[#1e3a5f] text-white' : 'bg-gray-100 text-gray-600'}`}>{c}</button>
          ))}
          <span className="text-gray-300">|</span>
          {['All', 'Physics', 'Chemistry', 'Maths'].map(s => (
            <button key={s} onClick={() => setFilterSubject(s)}
              className={`px-3 py-1 rounded-full text-xs font-medium ${filterSubject === s ? 'bg-[#e53e3e] text-white' : 'bg-gray-100 text-gray-600'}`}>{s}</button>
          ))}
        </div>
      </div>

      {/* Batch settings */}
      <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4 mb-4">
        <h4 className="font-bold text-yellow-800 text-sm mb-2">Batch Settings (apply to {filtered.length} filtered results)</h4>
        <div className="flex flex-wrap items-end gap-3">
          <div>
            <label className="block text-xs text-yellow-700 mb-1">Visible Until</label>
            <input type="datetime-local" value={batchVisible} onChange={(e) => setBatchVisible(e.target.value)}
              className="px-3 py-1.5 border rounded-lg text-sm text-gray-800" />
          </div>
          <label className="flex items-center gap-2 text-sm text-yellow-700">
            <input type="checkbox" checked={batchPublic} onChange={(e) => setBatchPublic(e.target.checked)} className="w-4 h-4" />
            Make Public
          </label>
          <button onClick={applyBatchSettings} className="bg-yellow-500 text-white px-4 py-1.5 rounded-lg text-sm font-medium hover:bg-yellow-600">
            <FaGlobe className="inline mr-1" /> Apply to All Filtered
          </button>
        </div>
      </div>

      {loading ? <div className="flex justify-center py-10"><div className="spinner" /></div> : (
        <div className="overflow-x-auto">
          <table className="w-full text-sm bg-white rounded-xl overflow-hidden shadow admin-table">
            <thead>
              <tr>
                <th className="py-3 px-3 text-left">Student</th>
                <th className="py-3 px-3 text-left">Class</th>
                <th className="py-3 px-3 text-left">Subject</th>
                <th className="py-3 px-3 text-left">Test</th>
                <th className="py-3 px-3 text-center">Marks</th>
                <th className="py-3 px-3 text-center">%</th>
                <th className="py-3 px-3 text-center">Public</th>
                <th className="py-3 px-3 text-center">Visible Until</th>
                <th className="py-3 px-3 text-center">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((item) => (
                <tr key={item.id} className="border-b hover:bg-blue-50">
                  <td className="py-2 px-3 font-medium text-gray-800">{item.student_name}</td>
                  <td className="py-2 px-3">{item.class_name}</td>
                  <td className="py-2 px-3">{item.subject}</td>
                  <td className="py-2 px-3">{item.test_name}</td>
                  <td className="py-2 px-3 text-center">{item.obtained_marks}/{item.total_marks}</td>
                  <td className="py-2 px-3 text-center font-bold text-[#e53e3e]">{item.percentage}%</td>
                  <td className="py-2 px-3 text-center">
                    <span className={`px-2 py-0.5 rounded-full text-xs ${item.is_public ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'}`}>
                      {item.is_public ? 'Yes' : 'No'}
                    </span>
                  </td>
                  <td className="py-2 px-3 text-center text-xs text-gray-500">
                    {item.visible_until ? new Date(item.visible_until).toLocaleDateString('en-IN') : 'Always'}
                  </td>
                  <td className="py-2 px-3 text-center">
                    <button onClick={() => setEditing(item)} className="text-blue-600 p-1 mr-1"><FaEdit /></button>
                    <button onClick={() => remove(item.id!)} className="text-red-600 p-1"><FaTrash /></button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {filtered.length === 0 && <p className="text-center text-gray-400 py-8">No results found</p>}
        </div>
      )}
    </div>
  );
}
