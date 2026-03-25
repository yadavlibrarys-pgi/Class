'use client';
import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';
import { FaYoutube, FaInstagram, FaFacebook, FaTelegram, FaPhone, FaEnvelope, FaMapMarkerAlt, FaFlask, FaHeart, FaArrowUp } from 'react-icons/fa';

interface SiteSettings {
  logo_text?: string;
  phone?: string;
  email?: string;
  address?: string;
  youtube_link?: string;
  instagram_link?: string;
  facebook_link?: string;
  telegram_link?: string;
  map_embed_url?: string;
}

export default function Footer() {
  const [settings, setSettings] = useState<SiteSettings>({});
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    fetchSettings();
    const handleScroll = () => setShowTop(window.scrollY > 500);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const fetchSettings = async () => {
    const { data } = await supabase.from('site_settings').select('*').single();
    if (data) setSettings(data);
  };

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <>
      {/* Google Map Section */}
      <section className="w-full">
        <div className="bg-[#1e3a5f] py-6 text-center">
          <h3 className="text-2xl font-bold text-white mb-1">Find Us</h3>
          <p className="text-gray-300 text-sm">Visit CWA Science Classes</p>
        </div>
        <iframe
          src={settings.map_embed_url || "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3597.123!2d85.1!3d25.6!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjXCsDM2JzAwLjAiTiA4NcKwMDYnMDAuMCJF!5e0!3m2!1sen!2sin!4v1234567890"}
          width="100%"
          height="350"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          className="w-full"
          title="CWA Science Classes Location"
        />
      </section>

      {/* Footer */}
      <footer className="bg-gradient-to-b from-[#1a202c] to-[#0d1117] text-white">
        <div className="max-w-7xl mx-auto px-4 py-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* About */}
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-gradient-to-br from-[#1e3a5f] to-[#e53e3e] rounded-lg flex items-center justify-center">
                  <FaFlask className="text-white" />
                </div>
                <div>
                  <h3 className="font-bold text-lg">{settings.logo_text || 'CWA Science Classes'}</h3>
                  <p className="text-xs text-gray-400">By Abhishek Sir</p>
                </div>
              </div>
              <p className="text-gray-400 text-sm leading-relaxed">
                Best coaching for Bihar Board Class 9 to 12. We provide quality education in Physics, Chemistry & Mathematics.
              </p>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="font-bold text-lg mb-4 text-white">Quick Links</h3>
              <ul className="space-y-2">
                {[
                  { name: 'Home', href: '/' },
                  { name: 'Classes', href: '/classes' },
                  { name: 'PDFs / Notes', href: '/pdfs' },
                  { name: 'Check Result', href: '/results' },
                  { name: 'Gallery', href: '/gallery' },
                ].map((link) => (
                  <li key={link.name}>
                    <a href={link.href} className="text-gray-400 text-sm hover:text-white transition-colors hover:pl-1 inline-block">
                      → {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h3 className="font-bold text-lg mb-4 text-white">Contact Us</h3>
              <ul className="space-y-3">
                <li className="flex items-start gap-3 text-sm text-gray-400">
                  <FaMapMarkerAlt className="text-[#e53e3e] mt-0.5 flex-shrink-0" />
                  <span>{settings.address || 'Godavari Complex, Patel High School, Mahesheshkunt'}</span>
                </li>
                <li className="flex items-center gap-3 text-sm text-gray-400">
                  <FaPhone className="text-[#e53e3e] flex-shrink-0" />
                  <a href={`tel:${settings.phone || '+919905209965'}`} className="hover:text-white">
                    {settings.phone || '+91 99052 09965'}
                  </a>
                </li>
                {settings.email && (
                  <li className="flex items-center gap-3 text-sm text-gray-400">
                    <FaEnvelope className="text-[#e53e3e] flex-shrink-0" />
                    <a href={`mailto:${settings.email}`} className="hover:text-white">
                      {settings.email}
                    </a>
                  </li>
                )}
              </ul>
            </div>

            {/* Follow Us */}
            <div>
              <h3 className="font-bold text-lg mb-4 text-white">Follow Us</h3>
              <p className="text-gray-400 text-sm mb-4">Stay connected for updates!</p>
              <div className="flex gap-3">
                {settings.youtube_link && (
                  <a href={settings.youtube_link} target="_blank" rel="noopener noreferrer"
                    className="w-10 h-10 bg-red-600 rounded-full flex items-center justify-center hover:scale-110 transition-transform">
                    <FaYoutube className="text-white" />
                  </a>
                )}
                {settings.instagram_link && (
                  <a href={settings.instagram_link} target="_blank" rel="noopener noreferrer"
                    className="w-10 h-10 bg-gradient-to-br from-purple-600 to-pink-500 rounded-full flex items-center justify-center hover:scale-110 transition-transform">
                    <FaInstagram className="text-white" />
                  </a>
                )}
                {settings.facebook_link && (
                  <a href={settings.facebook_link} target="_blank" rel="noopener noreferrer"
                    className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center hover:scale-110 transition-transform">
                    <FaFacebook className="text-white" />
                  </a>
                )}
                {settings.telegram_link && (
                  <a href={settings.telegram_link} target="_blank" rel="noopener noreferrer"
                    className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center hover:scale-110 transition-transform">
                    <FaTelegram className="text-white" />
                  </a>
                )}
                {/* Show defaults if no links set */}
                {!settings.youtube_link && !settings.instagram_link && (
                  <>
                    <div className="w-10 h-10 bg-red-600 rounded-full flex items-center justify-center hover:scale-110 transition-transform cursor-pointer">
                      <FaYoutube className="text-white" />
                    </div>
                    <div className="w-10 h-10 bg-gradient-to-br from-purple-600 to-pink-500 rounded-full flex items-center justify-center hover:scale-110 transition-transform cursor-pointer">
                      <FaInstagram className="text-white" />
                    </div>
                    <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center hover:scale-110 transition-transform cursor-pointer">
                      <FaFacebook className="text-white" />
                    </div>
                    <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center hover:scale-110 transition-transform cursor-pointer">
                      <FaTelegram className="text-white" />
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-gray-800">
          <div className="max-w-7xl mx-auto px-4 py-4 flex flex-col sm:flex-row items-center justify-between gap-2">
            <p className="text-gray-500 text-sm">
              © {new Date().getFullYear()} CWA Science Classes. All rights reserved.
            </p>
            <p className="text-gray-500 text-sm flex items-center gap-1">
              Made with <FaHeart className="text-[#e53e3e] text-xs" /> by Abhishek Sir
            </p>
          </div>
        </div>
      </footer>

      {/* Back to top */}
      {showTop && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-20 right-4 z-40 bg-[#1e3a5f] text-white p-3 rounded-full shadow-lg hover:bg-[#2c5282] transition-all animate-bounce"
        >
          <FaArrowUp />
        </button>
      )}
    </>
  );
}
