'use client';
import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { FaFilePdf, FaDownload, FaSearch } from 'react-icons/fa';

interface PDF {
  id: string;
  class_name: string;
  subject: string;
  title: string;
  file_url: string;
  description: string;
  category: string;
  created_at: string;
}

export default function PDFsPage() {
  const [pdfs, setPdfs] = useState<PDF[]>([]);
  const [selectedClass, setSelectedClass] = useState('All');
  const [selectedSubject, setSelectedSubject] = useState('All');
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPDFs();
  }, []);

  const fetchPDFs = async () => {
    const { data } = await supabase
      .from('pdfs')
      .select('*')
      .eq('is_active', true)
      .order('created_at', { ascending: false });
    if (data) setPdfs(data);
    setLoading(false);
  };

  const classes = ['All', 'Class 9', 'Class 10', 'Class 11', 'Class 12'];
  const subjects = ['All', 'Physics', 'Chemistry', 'Maths'];

  const filtered = pdfs.filter((p) => {
    const matchClass = selectedClass === 'All' || p.class_name === selectedClass;
    const matchSubject = selectedSubject === 'All' || p.subject === selectedSubject;
    const matchSearch = !search || p.title.toLowerCase().includes(search.toLowerCase());
    return matchClass && matchSubject && matchSearch;
  });

  const subjectColors: Record<string, string> = {
    Physics: 'border-blue-500 bg-blue-50',
    Chemistry: 'border-green-500 bg-green-50',
    Maths: 'border-purple-500 bg-purple-50',
  };

  return (
    <main className="min-h-screen bg-gray-50">
      <Navbar />
      
      <div className="bg-gradient-to-r from-[#1e3a5f] to-[#2c5282] py-12">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">Study Material / PDFs</h1>
          <p className="text-gray-300">Download free study notes & PDFs for Bihar Board Class 9-12</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="relative max-w-xl mx-auto mb-8">
          <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Search PDFs..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-11 pr-4 py-3 rounded-full border border-gray-200 focus:border-[#1e3a5f] focus:ring-2 focus:ring-[#1e3a5f]/20 outline-none text-gray-800"
          />
        </div>

        <div className="flex flex-wrap justify-center gap-3 mb-4">
          {classes.map((cls) => (
            <button key={cls} onClick={() => setSelectedClass(cls)}
              className={`px-5 py-2 rounded-full font-medium text-sm transition-all ${
                selectedClass === cls ? 'bg-[#1e3a5f] text-white shadow-lg' : 'bg-white text-gray-600 border hover:shadow'
              }`}>{cls}</button>
          ))}
        </div>

        <div className="flex flex-wrap justify-center gap-2 mb-8">
          {subjects.map((sub) => (
            <button key={sub} onClick={() => setSelectedSubject(sub)}
              className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all ${
                selectedSubject === sub ? 'bg-[#e53e3e] text-white' : 'bg-white text-gray-500 border hover:bg-gray-50'
              }`}>{sub}</button>
          ))}
        </div>

        {loading ? (
          <div className="flex justify-center py-20"><div className="spinner" /></div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((pdf) => (
              <div key={pdf.id} className={`bg-white rounded-xl p-5 border-l-4 shadow-md card-hover ${subjectColors[pdf.subject] || 'border-gray-300 bg-gray-50'}`}>
                <div className="flex items-start gap-4">
                  <div className="bg-red-100 p-3 rounded-xl flex-shrink-0">
                    <FaFilePdf className="text-red-600 text-2xl" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-bold text-[#1e3a5f] text-sm line-clamp-2">{pdf.title}</h3>
                    <p className="text-gray-500 text-xs mt-1 line-clamp-2">{pdf.description}</p>
                    <div className="flex items-center gap-2 mt-2 flex-wrap">
                      <span className="text-xs bg-blue-100 text-blue-700 px-2 py-0.5 rounded-full">{pdf.class_name}</span>
                      <span className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full">{pdf.subject}</span>
                      {pdf.category && <span className="text-xs bg-yellow-100 text-yellow-700 px-2 py-0.5 rounded-full">{pdf.category}</span>}
                    </div>
                    <a href={pdf.file_url} target="_blank" rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 mt-3 text-sm text-[#e53e3e] font-semibold hover:underline">
                      <FaDownload className="text-xs" /> Download PDF
                    </a>
                  </div>
                </div>
              </div>
            ))}
            {filtered.length === 0 && (
              <div className="col-span-full text-center py-16 text-gray-400">
                <FaFilePdf className="text-5xl mx-auto mb-3" />
                <p className="text-lg">No PDFs found</p>
                <p className="text-sm mt-1">Try different filters or check back later</p>
              </div>
            )}
          </div>
        )}
      </div>

      <Footer />
    </main>
  );
}
