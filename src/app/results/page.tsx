'use client';
import { useState } from 'react';
import { supabase } from '@/lib/supabase';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { FaSearch, FaTrophy, FaUser, FaPhone, FaGraduationCap } from 'react-icons/fa';
import toast from 'react-hot-toast';

interface Result {
  id: string;
  student_name: string;
  class_name: string;
  subject: string;
  test_name: string;
  total_marks: number;
  obtained_marks: number;
  percentage: number;
  remarks: string;
  created_at: string;
  is_public: boolean;
  visible_until: string;
}

interface PublicResult {
  student_name: string;
  class_name: string;
  subject: string;
  test_name: string;
  total_marks: number;
  obtained_marks: number;
  percentage: number;
  remarks: string;
}

export default function ResultsPage() {
  const [name, setName] = useState('');
  const [className, setClassName] = useState('Class 9');
  const [mobile, setMobile] = useState('');
  const [results, setResults] = useState<Result[]>([]);
  const [publicResults, setPublicResults] = useState<PublicResult[]>([]);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);
  const [showPublic, setShowPublic] = useState(false);
  const [publicClass, setPublicClass] = useState('Class 9');

  const searchResult = async () => {
    if (!name.trim() || !mobile.trim()) {
      toast.error('Please fill all fields');
      return;
    }
    setLoading(true);
    setSearched(true);

    // Log the view
    await supabase.from('result_views').insert({
      student_name: name.trim(),
      class_name: className,
      mobile: mobile.trim(),
      viewed_at: new Date().toISOString(),
    });

    const now = new Date().toISOString();
    const { data } = await supabase
      .from('results')
      .select('*')
      .ilike('student_name', `%${name.trim()}%`)
      .eq('class_name', className)
      .eq('mobile', mobile.trim())
      .or(`visible_until.is.null,visible_until.gte.${now}`);

    if (data) setResults(data);
    setLoading(false);
  };

  const fetchPublicResults = async () => {
    setShowPublic(true);
    const now = new Date().toISOString();
    const { data } = await supabase
      .from('results')
      .select('student_name, class_name, subject, test_name, total_marks, obtained_marks, percentage, remarks')
      .eq('class_name', publicClass)
      .eq('is_public', true)
      .or(`visible_until.is.null,visible_until.gte.${now}`)
      .order('percentage', { ascending: false });
    if (data) setPublicResults(data);
  };

  const getGrade = (pct: number) => {
    if (pct >= 90) return { grade: 'A+', color: 'text-green-600 bg-green-50' };
    if (pct >= 80) return { grade: 'A', color: 'text-green-600 bg-green-50' };
    if (pct >= 70) return { grade: 'B+', color: 'text-blue-600 bg-blue-50' };
    if (pct >= 60) return { grade: 'B', color: 'text-blue-600 bg-blue-50' };
    if (pct >= 50) return { grade: 'C', color: 'text-yellow-600 bg-yellow-50' };
    return { grade: 'D', color: 'text-red-600 bg-red-50' };
  };

  return (
    <main className="min-h-screen bg-gray-50">
      <Navbar />

      <div className="bg-gradient-to-r from-[#1e3a5f] to-[#2c5282] py-12">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">Check Your Result</h1>
          <p className="text-gray-300">Enter your details to view your test results</p>
        </div>
      </div>

      <div className="max-w-2xl mx-auto px-4 py-10">
        {/* Search Form */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-8">
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                <FaUser className="inline mr-1" /> Your Name
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter your full name"
                className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:border-[#1e3a5f] focus:ring-2 focus:ring-[#1e3a5f]/20 outline-none text-gray-800"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                <FaGraduationCap className="inline mr-1" /> Class
              </label>
              <select
                value={className}
                onChange={(e) => setClassName(e.target.value)}
                className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:border-[#1e3a5f] focus:ring-2 focus:ring-[#1e3a5f]/20 outline-none text-gray-800"
              >
                <option>Class 9</option>
                <option>Class 10</option>
                <option>Class 11</option>
                <option>Class 12</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                <FaPhone className="inline mr-1" /> Mobile Number
              </label>
              <input
                type="tel"
                value={mobile}
                onChange={(e) => setMobile(e.target.value)}
                placeholder="Enter your mobile number"
                className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:border-[#1e3a5f] focus:ring-2 focus:ring-[#1e3a5f]/20 outline-none text-gray-800"
              />
            </div>
            <button
              onClick={searchResult}
              disabled={loading}
              className="w-full bg-gradient-to-r from-[#1e3a5f] to-[#2c5282] text-white py-3 rounded-lg font-semibold hover:shadow-lg transition-all disabled:opacity-50 flex items-center justify-center gap-2"
            >
              {loading ? <div className="spinner !w-5 !h-5 !border-white !border-t-transparent" /> : <><FaSearch /> Check Result</>}
            </button>
          </div>
        </div>

        {/* Results */}
        {searched && (
          <div className="space-y-4">
            {results.length > 0 ? (
              results.map((r) => {
                const { grade, color } = getGrade(r.percentage);
                return (
                  <div key={r.id} className="bg-white rounded-xl shadow-md p-5 border-l-4 border-[#1e3a5f]">
                    <div className="flex items-center justify-between mb-3">
                      <h3 className="font-bold text-[#1e3a5f]">{r.test_name}</h3>
                      <span className={`px-3 py-1 rounded-full text-sm font-bold ${color}`}>{grade}</span>
                    </div>
                    <div className="grid grid-cols-2 gap-3 text-sm">
                      <div>
                        <span className="text-gray-500">Subject:</span>
                        <span className="ml-2 font-medium text-gray-800">{r.subject}</span>
                      </div>
                      <div>
                        <span className="text-gray-500">Class:</span>
                        <span className="ml-2 font-medium text-gray-800">{r.class_name}</span>
                      </div>
                      <div>
                        <span className="text-gray-500">Total Marks:</span>
                        <span className="ml-2 font-bold text-gray-800">{r.total_marks}</span>
                      </div>
                      <div>
                        <span className="text-gray-500">Obtained:</span>
                        <span className="ml-2 font-bold text-[#1e3a5f]">{r.obtained_marks}</span>
                      </div>
                      <div>
                        <span className="text-gray-500">Percentage:</span>
                        <span className="ml-2 font-bold text-[#e53e3e]">{r.percentage.toFixed(1)}%</span>
                      </div>
                      {r.remarks && (
                        <div className="col-span-2">
                          <span className="text-gray-500">Remarks:</span>
                          <span className="ml-2 text-gray-700">{r.remarks}</span>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })
            ) : (
              <div className="text-center py-10 text-gray-400">
                <FaTrophy className="text-4xl mx-auto mb-3" />
                <p>No results found. Please check your details.</p>
              </div>
            )}
          </div>
        )}

        {/* Public Results */}
        <div className="mt-10">
          <div className="text-center mb-4">
            <h2 className="text-xl font-bold text-[#1e3a5f]">Public Results</h2>
            <p className="text-gray-500 text-sm">View class-wise public results</p>
          </div>
          <div className="flex justify-center gap-2 mb-4">
            {['Class 9', 'Class 10', 'Class 11', 'Class 12'].map((cls) => (
              <button key={cls} onClick={() => { setPublicClass(cls); }}
                className={`px-4 py-1.5 rounded-full text-sm font-medium ${publicClass === cls ? 'bg-[#1e3a5f] text-white' : 'bg-white text-gray-600 border'}`}>
                {cls}
              </button>
            ))}
          </div>
          <button onClick={fetchPublicResults}
            className="mx-auto block bg-gradient-to-r from-[#e53e3e] to-[#c53030] text-white px-6 py-2 rounded-full text-sm font-semibold hover:shadow-lg transition-all mb-4">
            View Results
          </button>
          {showPublic && publicResults.length > 0 && (
            <div className="overflow-x-auto">
              <table className="w-full text-sm bg-white rounded-xl overflow-hidden shadow-md">
                <thead>
                  <tr className="bg-gradient-to-r from-[#1e3a5f] to-[#2c5282] text-white">
                    <th className="py-3 px-4 text-left">#</th>
                    <th className="py-3 px-4 text-left">Name</th>
                    <th className="py-3 px-4 text-left">Subject</th>
                    <th className="py-3 px-4 text-left">Test</th>
                    <th className="py-3 px-4 text-center">Marks</th>
                    <th className="py-3 px-4 text-center">%</th>
                  </tr>
                </thead>
                <tbody>
                  {publicResults.map((r, i) => (
                    <tr key={i} className="border-b hover:bg-blue-50">
                      <td className="py-2 px-4">{i + 1}</td>
                      <td className="py-2 px-4 font-medium">{r.student_name}</td>
                      <td className="py-2 px-4">{r.subject}</td>
                      <td className="py-2 px-4">{r.test_name}</td>
                      <td className="py-2 px-4 text-center">{r.obtained_marks}/{r.total_marks}</td>
                      <td className="py-2 px-4 text-center font-bold text-[#e53e3e]">{r.percentage.toFixed(1)}%</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
          {showPublic && publicResults.length === 0 && (
            <p className="text-center text-gray-400 py-4">No public results available for this class</p>
          )}
        </div>
      </div>

      <Footer />
    </main>
  );
}
