'use client';
import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';
import toast from 'react-hot-toast';
import { FaSave } from 'react-icons/fa';

interface Settings {
  id?: string;
  logo_text: string;
  logo_subtitle: string;
  phone: string;
  email: string;
  address: string;
  youtube_link: string;
  instagram_link: string;
  facebook_link: string;
  telegram_link: string;
  map_embed_url: string;
}

const defaults: Settings = {
  logo_text: 'CWA Science Classes',
  logo_subtitle: 'By Abhishek Sir',
  phone: '+91 99052 09965',
  email: '',
  address: 'Godavari Complex, Patel High School, Mahesheshkunt',
  youtube_link: '',
  instagram_link: '',
  facebook_link: '',
  telegram_link: '',
  map_embed_url: '',
};

export default function SettingsSection() {
  const [settings, setSettings] = useState<Settings>(defaults);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => { load(); }, []);

  const load = async () => {
    const { data } = await supabase.from('site_settings').select('*').single();
    if (data) setSettings(data);
    setLoading(false);
  };

  const save = async () => {
    setSaving(true);
    if (settings.id) {
      await supabase.from('site_settings').update(settings).eq('id', settings.id);
    } else {
      await supabase.from('site_settings').insert(settings);
    }
    toast.success('Settings saved!');
    setSaving(false);
  };

  if (loading) return <div className="flex justify-center py-10"><div className="spinner" /></div>;

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-[#1e3a5f]">Site Settings</h2>
        <button onClick={save} disabled={saving} className="btn-primary px-6 py-2 rounded-lg text-sm flex items-center gap-2">
          <FaSave /> {saving ? 'Saving...' : 'Save Settings'}
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-lg p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Logo Section */}
          <div className="md:col-span-2">
            <h3 className="font-bold text-[#1e3a5f] text-lg mb-4 border-b pb-2">Logo & Branding</h3>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Logo Text</label>
            <input type="text" value={settings.logo_text} onChange={(e) => setSettings({ ...settings, logo_text: e.target.value })}
              className="w-full px-3 py-2 border rounded-lg outline-none focus:border-[#1e3a5f] text-gray-800" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Logo Subtitle</label>
            <input type="text" value={settings.logo_subtitle} onChange={(e) => setSettings({ ...settings, logo_subtitle: e.target.value })}
              className="w-full px-3 py-2 border rounded-lg outline-none focus:border-[#1e3a5f] text-gray-800" />
          </div>

          {/* Contact Section */}
          <div className="md:col-span-2 mt-4">
            <h3 className="font-bold text-[#1e3a5f] text-lg mb-4 border-b pb-2">Contact Info</h3>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Phone</label>
            <input type="text" value={settings.phone} onChange={(e) => setSettings({ ...settings, phone: e.target.value })}
              className="w-full px-3 py-2 border rounded-lg outline-none focus:border-[#1e3a5f] text-gray-800" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
            <input type="email" value={settings.email} onChange={(e) => setSettings({ ...settings, email: e.target.value })}
              className="w-full px-3 py-2 border rounded-lg outline-none focus:border-[#1e3a5f] text-gray-800" />
          </div>
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-1">Address</label>
            <input type="text" value={settings.address} onChange={(e) => setSettings({ ...settings, address: e.target.value })}
              className="w-full px-3 py-2 border rounded-lg outline-none focus:border-[#1e3a5f] text-gray-800" />
          </div>

          {/* Social Links */}
          <div className="md:col-span-2 mt-4">
            <h3 className="font-bold text-[#1e3a5f] text-lg mb-4 border-b pb-2">Social Media Links</h3>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">YouTube</label>
            <input type="text" value={settings.youtube_link} onChange={(e) => setSettings({ ...settings, youtube_link: e.target.value })}
              className="w-full px-3 py-2 border rounded-lg outline-none focus:border-[#1e3a5f] text-gray-800" placeholder="https://youtube.com/..." />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Instagram</label>
            <input type="text" value={settings.instagram_link} onChange={(e) => setSettings({ ...settings, instagram_link: e.target.value })}
              className="w-full px-3 py-2 border rounded-lg outline-none focus:border-[#1e3a5f] text-gray-800" placeholder="https://instagram.com/..." />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Facebook</label>
            <input type="text" value={settings.facebook_link} onChange={(e) => setSettings({ ...settings, facebook_link: e.target.value })}
              className="w-full px-3 py-2 border rounded-lg outline-none focus:border-[#1e3a5f] text-gray-800" placeholder="https://facebook.com/..." />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Telegram</label>
            <input type="text" value={settings.telegram_link} onChange={(e) => setSettings({ ...settings, telegram_link: e.target.value })}
              className="w-full px-3 py-2 border rounded-lg outline-none focus:border-[#1e3a5f] text-gray-800" placeholder="https://t.me/..." />
          </div>

          {/* Map */}
          <div className="md:col-span-2 mt-4">
            <h3 className="font-bold text-[#1e3a5f] text-lg mb-4 border-b pb-2">Google Map</h3>
          </div>
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-1">Google Map Embed URL</label>
            <input type="text" value={settings.map_embed_url} onChange={(e) => setSettings({ ...settings, map_embed_url: e.target.value })}
              className="w-full px-3 py-2 border rounded-lg outline-none focus:border-[#1e3a5f] text-gray-800" placeholder="https://www.google.com/maps/embed?..." />
            <p className="text-xs text-gray-500 mt-1">Go to Google Maps → Share → Embed → Copy the src URL from iframe</p>
          </div>
        </div>
      </div>
    </div>
  );
}
