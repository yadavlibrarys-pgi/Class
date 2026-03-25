'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { FaBars, FaTimes, FaFlask, FaPhone, FaMapMarkerAlt } from 'react-icons/fa';
import { supabase } from '@/lib/supabase';

interface SiteSettings {
  logo_text?: string;
  logo_subtitle?: string;
  phone?: string;
  address?: string;
}

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [settings, setSettings] = useState<SiteSettings>({});

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    fetchSettings();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const fetchSettings = async () => {
    const { data } = await supabase.from('site_settings').select('*').single();
    if (data) setSettings(data);
  };

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'Classes', href: '/classes' },
    { name: 'PDFs', href: '/pdfs' },
    { name: 'Results', href: '/results' },
    { name: 'Gallery', href: '/gallery' },
  ];

  return (
    <>
      {/* Top bar */}
      <div className="bg-gradient-to-r from-[#1e3a5f] to-[#2c5282] text-white py-1.5 text-sm hidden md:block">
        <div className="max-w-7xl mx-auto px-4 flex justify-between items-center">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1">
              <FaPhone className="text-xs" /> {settings.phone || '+91 99052 09965'}
            </span>
            <span className="flex items-center gap-1">
              <FaMapMarkerAlt className="text-xs" /> {settings.address || 'Godavari Complex, Patel High School, Mahesheshkunt'}
            </span>
          </div>
          <span className="text-yellow-300 font-medium">Bihar Board | Class 9-12</span>
        </div>
      </div>

      {/* Main Navbar */}
      <nav className={`sticky top-0 z-50 transition-all duration-300 ${scrolled ? 'bg-white/95 backdrop-blur-md shadow-lg' : 'bg-white shadow-md'}`}>
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-[#1e3a5f] to-[#e53e3e] rounded-lg flex items-center justify-center">
                <FaFlask className="text-white text-lg" />
              </div>
              <div>
                <h1 className="text-lg font-bold text-[#1e3a5f] leading-tight">
                  {settings.logo_text || 'CWA Science Classes'}
                </h1>
                <p className="text-[10px] text-gray-500 leading-tight">
                  {settings.logo_subtitle || 'By Abhishek Sir'}
                </p>
              </div>
            </Link>

            {/* Desktop links */}
            <div className="hidden md:flex items-center gap-1">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="px-4 py-2 rounded-lg text-gray-700 font-medium hover:text-[#1e3a5f] hover:bg-blue-50 transition-all duration-200"
                >
                  {link.name}
                </Link>
              ))}
            </div>

            {/* Mobile toggle */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden p-2 rounded-lg text-[#1e3a5f] hover:bg-blue-50"
            >
              {isOpen ? <FaTimes size={22} /> : <FaBars size={22} />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {isOpen && (
          <div className="md:hidden bg-white border-t shadow-lg">
            <div className="px-4 py-3 space-y-1">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="block px-4 py-2.5 rounded-lg text-gray-700 font-medium hover:text-[#1e3a5f] hover:bg-blue-50"
                >
                  {link.name}
                </Link>
              ))}
              <div className="pt-2 border-t mt-2">
                <p className="text-xs text-gray-500 flex items-center gap-1 px-4 py-1">
                  <FaPhone /> {settings.phone || '+91 99052 09965'}
                </p>
              </div>
            </div>
          </div>
        )}
      </nav>
    </>
  );
}
