'use client';
import { useState } from 'react';
import { supabase } from '@/lib/supabase';
import toast from 'react-hot-toast';
import { FaLock } from 'react-icons/fa';

export default function ChangePasswordSection() {
  const [currentPass, setCurrentPass] = useState('');
  const [newPass, setNewPass] = useState('');
  const [confirmPass, setConfirmPass] = useState('');
  const [loading, setLoading] = useState(false);

  const changePassword = async () => {
    if (!currentPass || !newPass) { toast.error('Fill all fields'); return; }
    if (newPass !== confirmPass) { toast.error('Passwords do not match'); return; }
    if (newPass.length < 6) { toast.error('Password must be at least 6 characters'); return; }

    setLoading(true);

    // Verify current password
    const { data } = await supabase.from('admin_auth').select('*').eq('password', currentPass).single();
    if (!data) { toast.error('Current password is wrong'); setLoading(false); return; }

    // Update password and regenerate token
    const newToken = crypto.randomUUID();
    await supabase.from('admin_auth').update({ password: newPass, token: newToken }).eq('id', data.id);
    
    localStorage.setItem('cwa_admin_token', newToken);
    toast.success('Password changed successfully!');
    setCurrentPass('');
    setNewPass('');
    setConfirmPass('');
    setLoading(false);
  };

  return (
    <div className="max-w-md">
      <h2 className="text-2xl font-bold text-[#1e3a5f] mb-6">Change Password</h2>
      <div className="bg-white rounded-xl shadow-lg p-6">
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Current Password</label>
            <input type="password" value={currentPass} onChange={(e) => setCurrentPass(e.target.value)}
              className="w-full px-3 py-2 border rounded-lg outline-none focus:border-[#1e3a5f] text-gray-800" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">New Password</label>
            <input type="password" value={newPass} onChange={(e) => setNewPass(e.target.value)}
              className="w-full px-3 py-2 border rounded-lg outline-none focus:border-[#1e3a5f] text-gray-800" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Confirm New Password</label>
            <input type="password" value={confirmPass} onChange={(e) => setConfirmPass(e.target.value)}
              className="w-full px-3 py-2 border rounded-lg outline-none focus:border-[#1e3a5f] text-gray-800" />
          </div>
          <button onClick={changePassword} disabled={loading}
            className="w-full btn-primary py-2.5 rounded-lg text-sm flex items-center justify-center gap-2">
            <FaLock /> {loading ? 'Changing...' : 'Change Password'}
          </button>
        </div>
      </div>
    </div>
  );
}
