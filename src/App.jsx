import React from 'react';
import { useEffect, useState } from 'react'
import { supabase } from './supabaseClient'
import Dashboard from './pages/Dashboard';

function App() {
  return <Dashboard />;
}

export default App;
