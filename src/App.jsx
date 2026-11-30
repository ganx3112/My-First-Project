import React, { useState, useEffect } from 'react';
import { supabase } from './supabaseClient';
import Dashboard from './pages/Dashboard';
import Auth from './pages/Auth';

export default function App() {
  const [session, setSession] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      setLoading(false);
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
    });

    return () => subscription.unsubscribe();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#0B0F19] text-white text-sm">
        Loading...
      </div>
    );
  }

  return session ? <Dashboard session={session} /> : <Auth />;
}