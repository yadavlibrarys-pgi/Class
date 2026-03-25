'use client';
import { FaUserGraduate, FaChalkboardTeacher, FaTrophy, FaBookOpen } from 'react-icons/fa';

export default function StatsSection() {
  const stats = [
    { icon: <FaUserGraduate />, number: '500+', label: 'Students' },
    { icon: <FaChalkboardTeacher />, number: '5+', label: 'Years Experience' },
    { icon: <FaTrophy />, number: '95%', label: 'Success Rate' },
    { icon: <FaBookOpen />, number: '4', label: 'Classes (9-12)' },
  ];

  return (
    <section className="py-12 bg-gradient-to-r from-[#1e3a5f] to-[#2c5282] relative overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 left-10 w-40 h-40 bg-white rounded-full blur-3xl" />
        <div className="absolute bottom-10 right-10 w-60 h-60 bg-white rounded-full blur-3xl" />
      </div>
      <div className="max-w-7xl mx-auto px-4 relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((s, i) => (
            <div key={i} className="text-center text-white">
              <div className="text-3xl mb-2 flex justify-center">{s.icon}</div>
              <div className="text-3xl md:text-4xl font-bold">{s.number}</div>
              <div className="text-sm text-gray-300 mt-1">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
