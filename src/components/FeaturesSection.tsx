'use client';
import { FaFlask, FaAtom, FaCalculator, FaChalkboardTeacher, FaClipboardCheck, FaFileAlt } from 'react-icons/fa';

export default function FeaturesSection() {
  const features = [
    { icon: <FaAtom className="text-3xl" />, title: 'Physics', desc: 'Comprehensive Physics for Class 9-12 Bihar Board', color: 'from-blue-500 to-blue-700' },
    { icon: <FaFlask className="text-3xl" />, title: 'Chemistry', desc: 'Complete Chemistry with Lab concepts & Practicals', color: 'from-green-500 to-green-700' },
    { icon: <FaCalculator className="text-3xl" />, title: 'Mathematics', desc: 'Strong foundation in Maths with problem solving', color: 'from-purple-500 to-purple-700' },
    { icon: <FaChalkboardTeacher className="text-3xl" />, title: 'Expert Teaching', desc: 'Learn from Abhishek Sir with years of experience', color: 'from-orange-500 to-orange-700' },
    { icon: <FaClipboardCheck className="text-3xl" />, title: 'Regular Tests', desc: 'Weekly tests & result tracking for improvement', color: 'from-red-500 to-red-700' },
    { icon: <FaFileAlt className="text-3xl" />, title: 'Study Material', desc: 'Free PDFs, Notes & Video lectures available', color: 'from-teal-500 to-teal-700' },
  ];

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold text-[#1e3a5f] mb-2">Why Choose Us?</h2>
          <p className="text-gray-600">Everything you need to succeed in Bihar Board exams</p>
          <div className="w-20 h-1 bg-[#e53e3e] mx-auto mt-3 rounded-full" />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f, i) => (
            <div key={i} className="bg-white rounded-xl p-6 border border-gray-100 card-hover group">
              <div className={`w-14 h-14 bg-gradient-to-br ${f.color} rounded-xl flex items-center justify-center text-white mb-4 group-hover:scale-110 transition-transform`}>
                {f.icon}
              </div>
              <h3 className="font-bold text-lg text-[#1e3a5f] mb-2">{f.title}</h3>
              <p className="text-gray-600 text-sm">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
