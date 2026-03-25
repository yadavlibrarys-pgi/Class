'use client';
import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';
import { FaBell, FaTimes } from 'react-icons/fa';

interface Notification {
  id: string;
  title: string;
  message: string;
  type: string;
  is_active: boolean;
}

export default function NotificationPopup() {
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [dismissed, setDismissed] = useState<string[]>([]);

  useEffect(() => {
    fetchNotifications();
  }, []);

  const fetchNotifications = async () => {
    const { data } = await supabase
      .from('notifications')
      .select('*')
      .eq('is_active', true)
      .order('created_at', { ascending: false })
      .limit(3);
    if (data) setNotifications(data);
  };

  const dismiss = (id: string) => {
    setDismissed((prev) => [...prev, id]);
  };

  const active = notifications.filter((n) => !dismissed.includes(n.id));
  if (active.length === 0) return null;

  return (
    <div className="fixed bottom-4 right-4 z-50 space-y-3 max-w-sm">
      {active.map((notif) => (
        <div
          key={notif.id}
          className="bg-white rounded-xl shadow-2xl border-l-4 border-[#e53e3e] p-4 animate-[fadeIn_0.5s_ease] relative"
        >
          <button
            onClick={() => dismiss(notif.id)}
            className="absolute top-2 right-2 text-gray-400 hover:text-gray-600"
          >
            <FaTimes size={14} />
          </button>
          <div className="flex items-start gap-3">
            <div className="bg-red-100 p-2 rounded-full">
              <FaBell className="text-[#e53e3e] text-sm" />
            </div>
            <div>
              <h4 className="font-bold text-[#1e3a5f] text-sm">{notif.title}</h4>
              <p className="text-gray-600 text-xs mt-1">{notif.message}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
