import React, { useState, useEffect } from 'react';
import { supabase } from './supabaseClient';
import Dashboard from './pages/Dashboard';
import Auth from './pages/Auth';

export default function App() {
  const [session, setSession] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isRecovery, setIsRecovery] = useState(false);
  const [newPassword, setNewPassword] = useState('');
  const [resetMsg, setResetMsg] = useState('');
  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      setLoading(false);
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      (event, session) => {
        setSession(session);
        if (event === 'PASSWORD_RECOVERY') {
          setIsRecovery(true);
        }
      }
    );

    return () => subscription.unsubscribe();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#0B0F19] text-white text-sm">
        Loading...
      </div>
    );
  }
  const handleUpdatePassword = async (e) => {
    e.preventDefault();
    setResetMsg('');
    const { error } = await supabase.auth.updateUser({ password: newPassword });
    if (error) {
      setResetMsg(error.message);
    } else {
      setIsRecovery(false);
      setNewPassword('');
    }
  };

  if (isRecovery) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-950 text-white p-4">
        <form
          onSubmit={handleUpdatePassword}
          className="w-full max-w-md bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4"
        >
          <h2 className="text-xl font-bold text-center">Set New Password</h2>
          <input
            type="password"
            required
            minLength={6}
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            placeholder="Enter new password (min 6 chars)"
            className="w-full px-4 py-2.5 rounded-xl bg-slate-800 text-white outline-none"
          />
          {resetMsg && <p className="text-xs text-red-400">{resetMsg}</p>}
          <button
            type="submit"
            className="w-full py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 font-semibold"
          >
            Update Password
          </button>
        </form>
      </div>
    );
  }
  return session ? <Dashboard session={session} /> : <Auth />;
}