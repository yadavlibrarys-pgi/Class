'use client';
import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';
import toast from 'react-hot-toast';
import {
  FaHome, FaImage, FaBell, FaVideo, FaFilePdf, FaClipboardCheck,
  FaCog, FaSignOutAlt, FaBars, FaTimes, FaUsers, FaChartBar,
  FaNewspaper, FaImages, FaFlag, FaLock, FaEye
} from 'react-icons/fa';

// Admin sections
import DashboardSection from './sections/Dashboard';
import HeroSlidesSection from './sections/HeroSlides';
import NoticesSection from './sections/Notices';
import NotificationsSection from './sections/Notifications';
import VideosSection from './sections/Videos';
import PDFsSection from './sections/PDFs';
import ResultsSection from './sections/Results';
import StudentsSection from './sections/Students';
import GallerySection from './sections/Gallery';
import BannersSection from './sections/Banners';
import SettingsSection from './sections/Settings';
import ResultViewsSection from './sections/ResultViews';
import ChangePasswordSection from './sections/ChangePassword';

export default function AdminPage() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [activeSection, setActiveSection] = useState('dashboard');
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('cwa_admin_token');
    if (token) {
      verifyToken(token);
    } else {
      setChecking(false);
    }
  }, []);

  const verifyToken = async (token: string) => {
    const { data } = await supabase
      .from('admin_auth')
      .select('*')
      .eq('token', token)
      .single();
    if (data) {
      setIsLoggedIn(true);
    } else {
      localStorage.removeItem('cwa_admin_token');
    }
    setChecking(false);
  };

  const handleLogin = async () => {
    if (!password) { toast.error('Enter password'); return; }
    setLoading(true);
    const { data } = await supabase
      .from('admin_auth')
      .select('*')
      .eq('password', password)
      .single();
    if (data) {
      localStorage.setItem('cwa_admin_token', data.token);
      setIsLoggedIn(true);
      toast.success('Welcome, Admin!');
    } else {
      toast.error('Wrong password');
    }
    setLoading(false);
  };

  const handleLogout = () => {
    localStorage.removeItem('cwa_admin_token');
    setIsLoggedIn(false);
    toast.success('Logged out');
  };

  if (checking) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100">
        <div className="spinner" />
      </div>
    );
  }

  // Login Page - NO admin text visible on website
  if (!isLoggedIn) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#1e3a5f] to-[#2c5282] p-4">
        <div className="bg-white rounded-2xl shadow-2xl p-8 w-full max-w-sm">
          <div className="text-center mb-6">
            <div className="w-16 h-16 bg-gradient-to-br from-[#1e3a5f] to-[#e53e3e] rounded-2xl flex items-center justify-center mx-auto mb-3">
              <FaLock className="text-white text-2xl" />
            </div>
            <h2 className="text-xl font-bold text-[#1e3a5f]">Secure Access</h2>
            <p className="text-gray-500 text-sm mt-1">Enter your credentials</p>
          </div>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleLogin()}
            placeholder="Enter password"
            className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:border-[#1e3a5f] focus:ring-2 focus:ring-[#1e3a5f]/20 outline-none mb-4 text-gray-800"
          />
          <button
            onClick={handleLogin}
            disabled={loading}
            className="w-full bg-gradient-to-r from-[#1e3a5f] to-[#2c5282] text-white py-3 rounded-lg font-semibold hover:shadow-lg transition-all disabled:opacity-50"
          >
            {loading ? 'Verifying...' : 'Login'}
          </button>
        </div>
      </div>
    );
  }

  const menuItems = [
    { id: 'dashboard', icon: <FaChartBar />, label: 'Dashboard' },
    { id: 'hero_slides', icon: <FaImage />, label: 'Hero Slides' },
    { id: 'notices', icon: <FaNewspaper />, label: 'Notices' },
    { id: 'notifications', icon: <FaBell />, label: 'Notifications' },
    { id: 'banners', icon: <FaFlag />, label: 'Banners' },
    { id: 'videos', icon: <FaVideo />, label: 'Class Videos' },
    { id: 'pdfs', icon: <FaFilePdf />, label: 'PDFs' },
    { id: 'results', icon: <FaClipboardCheck />, label: 'Results' },
    { id: 'result_views', icon: <FaEye />, label: 'Result Views' },
    { id: 'students', icon: <FaUsers />, label: 'Students' },
    { id: 'gallery', icon: <FaImages />, label: 'Gallery' },
    { id: 'settings', icon: <FaCog />, label: 'Site Settings' },
    { id: 'change_password', icon: <FaLock />, label: 'Change Password' },
  ];

  const renderSection = () => {
    switch (activeSection) {
      case 'dashboard': return <DashboardSection />;
      case 'hero_slides': return <HeroSlidesSection />;
      case 'notices': return <NoticesSection />;
      case 'notifications': return <NotificationsSection />;
      case 'videos': return <VideosSection />;
      case 'pdfs': return <PDFsSection />;
      case 'results': return <ResultsSection />;
      case 'students': return <StudentsSection />;
      case 'gallery': return <GallerySection />;
      case 'banners': return <BannersSection />;
      case 'settings': return <SettingsSection />;
      case 'result_views': return <ResultViewsSection />;
      case 'change_password': return <ChangePasswordSection />;
      default: return <DashboardSection />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex">
      {/* Sidebar */}
      <aside className={`fixed lg:relative z-40 h-screen bg-gradient-to-b from-[#1a202c] to-[#0d1117] text-white transition-all duration-300 ${sidebarOpen ? 'w-64' : 'w-0 lg:w-16'} overflow-hidden`}>
        <div className="p-4 flex items-center justify-between border-b border-gray-700">
          {sidebarOpen && <h2 className="font-bold text-lg whitespace-nowrap">CWA Admin</h2>}
          <button onClick={() => setSidebarOpen(!sidebarOpen)} className="text-gray-400 hover:text-white lg:hidden">
            <FaTimes />
          </button>
        </div>
        <nav className="py-4 space-y-1 overflow-y-auto h-[calc(100vh-130px)]">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => { setActiveSection(item.id); setSidebarOpen(window.innerWidth >= 1024); }}
              className={`w-full flex items-center gap-3 px-4 py-2.5 text-sm transition-all ${
                activeSection === item.id
                  ? 'bg-white/10 text-white border-r-2 border-[#e53e3e]'
                  : 'text-gray-400 hover:text-white hover:bg-white/5'
              }`}
            >
              <span className="text-lg flex-shrink-0">{item.icon}</span>
              {sidebarOpen && <span className="whitespace-nowrap">{item.label}</span>}
            </button>
          ))}
        </nav>
        <div className="absolute bottom-0 w-full p-4 border-t border-gray-700">
          <button onClick={handleLogout} className="w-full flex items-center gap-3 text-red-400 hover:text-red-300 text-sm">
            <FaSignOutAlt />
            {sidebarOpen && 'Logout'}
          </button>
        </div>
      </aside>

      {/* Main */}
      <main className="flex-1 min-h-screen overflow-auto">
        <header className="bg-white shadow-sm px-4 lg:px-6 py-3 flex items-center justify-between sticky top-0 z-30">
          <div className="flex items-center gap-3">
            <button onClick={() => setSidebarOpen(!sidebarOpen)} className="text-gray-600 hover:text-[#1e3a5f]">
              <FaBars size={20} />
            </button>
            <h1 className="text-lg font-bold text-[#1e3a5f] capitalize">{activeSection.replace(/_/g, ' ')}</h1>
          </div>
          <a href="/" target="_blank" className="text-sm text-[#1e3a5f] hover:underline flex items-center gap-1">
            <FaHome /> View Website
          </a>
        </header>
        <div className="p-4 lg:p-6">
          {renderSection()}
        </div>
      </main>

      {/* Mobile overlay */}
      {sidebarOpen && (
        <div className="fixed inset-0 bg-black/50 z-30 lg:hidden" onClick={() => setSidebarOpen(false)} />
      )}
    </div>
  );
}
