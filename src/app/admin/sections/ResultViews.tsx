'use client';
import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';
import { FaTrash } from 'react-icons/fa';
import toast from 'react-hot-toast';

interface ResultView {
  id: string;
  student_name: string;
  class_name: string;
  mobile: string;
  viewed_at: string;
}

export default function ResultViewsSection() {
  const [views, setViews] = useState<ResultView[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => { load(); }, []);

  const load = async () => {
    const { data } = await supabase.from('result_views').select('*').order('viewed_at', { ascending: false }).limit(200);
    if (data) setViews(data);
    setLoading(false);
  };

  const clearAll = async () => {
    if (!confirm('Clear all view logs?')) return;
    await supabase.from('result_views').delete().neq('id', '00000000-0000-0000-0000-000000000000');
    toast.success('Cleared!');
    load();
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold text-[#1e3a5f]">Result View Logs</h2>
          <p className="text-gray-500 text-sm">See when students check their results</p>
        </div>
        <button onClick={clearAll} className="btn-danger px-4 py-2 rounded-lg text-sm flex items-center gap-2">
          <FaTrash /> Clear All
        </button>
      </div>

      {loading ? <div className="flex justify-center py-10"><div className="spinner" /></div> : (
        <div className="overflow-x-auto">
          <table className="w-full text-sm bg-white rounded-xl overflow-hidden shadow admin-table">
            <thead>
              <tr>
                <th className="py-3 px-4 text-left">#</th>
                <th className="py-3 px-4 text-left">Student Name</th>
                <th className="py-3 px-4 text-left">Class</th>
                <th className="py-3 px-4 text-left">Mobile</th>
                <th className="py-3 px-4 text-left">Viewed At</th>
              </tr>
            </thead>
            <tbody>
              {views.map((v, i) => (
                <tr key={v.id} className="border-b hover:bg-blue-50">
                  <td className="py-2 px-4 text-gray-500">{i + 1}</td>
                  <td className="py-2 px-4 font-medium text-gray-800">{v.student_name}</td>
                  <td className="py-2 px-4">{v.class_name}</td>
                  <td className="py-2 px-4">{v.mobile}</td>
                  <td className="py-2 px-4 text-xs text-gray-500">
                    {new Date(v.viewed_at).toLocaleString('en-IN')}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {views.length === 0 && <p className="text-center text-gray-400 py-8">No views yet</p>}
          <p className="text-sm text-gray-500 mt-2 text-center">Showing last 200 views</p>
        </div>
      )}
    </div>
  );
}
