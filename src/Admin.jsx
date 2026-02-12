import React, { useEffect, useState } from 'react';
import { createClient } from '@supabase/supabase-js';
import './App.css';

const supabase = createClient('https://idcpbulghjtunvrkiyrv.supabase.co', 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImlkY3BidWxnaGp0dW52cmtpeXJ2Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzAyODc0MDAsImV4cCI6MjA4NTg2MzQwMH0.VKICBwHMFraqQAo6KWckX-IH3P8KhPTkrbr1jVZ3R7I');

export default function Admin() {
  const [list, setList] = useState([]);
  const [auth, setAuth] = useState(false);
  const [pass, setPass] = useState('');

  const fetch = async () => {
    const { data } = await supabase.from('valentines').select('*').order('created_at', { ascending: false });
    setList(data || []);
  };

  if (!auth) {
    return (
      <div className="container">
        <div className="raffle-card" style={{height: '400px'}}>
          <div className="header-text"><h2 className="title-gold">ADMIN</h2></div>
          <div className="input-container" style={{marginTop: '40px'}}><input type="password" className="name-field" onChange={e => setPass(e.target.value)} placeholder="PASSWORD" /></div>
          <div className="button-row" style={{marginTop: '40px'}}><button className="bubble-btn bubble-yellow" onClick={() => pass === "love123" && (setAuth(true), fetch())}>GO</button></div>
        </div>
      </div>
    );
  }

  return (
    <div className="admin-container">
      <h1 className="title-gold">SUBMISSIONS ({list.length})</h1>
      <div className="admin-list" style={{marginTop: '20px'}}>
        {list.map(item => (
          <div key={item.id} className="admin-card">
            <span style={{fontWeight: '900', color: '#fff'}}>{item.name}</span>
            <span style={{color: '#666', fontSize: '10px'}}>{new Date(item.created_at).toLocaleDateString()}</span>
          </div>
        ))}
      </div>
    </div>
  );
}