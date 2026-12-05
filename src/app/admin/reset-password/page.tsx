'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { supabase } from '@/lib/supabase';

export default function ResetPassword() {
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [msg, setMsg] = useState('');
  const [ready, setReady] = useState(false);
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  useEffect(() => {
    (async () => {
      const { data } = await supabase.auth.getSession();
      if (data.session) {
        setReady(true);
      } else {
        setMsg('This reset link is invalid or expired. Please request a new one.');
      }
    })();

    const { data: sub } = supabase.auth.onAuthStateChange((event) => {
      if (event === 'PASSWORD_RECOVERY') setReady(true);
    });
    return () => sub.subscription.unsubscribe();
  }, []);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setMsg('');
    if (password.length < 6) { setMsg('Password must be at least 6 characters.'); return; }
    if (password !== confirm) { setMsg('Passwords do not match.'); return; }
    setLoading(true);
    const { error } = await supabase.auth.updateUser({ password });
    setLoading(false);
    if (error) { setMsg(error.message); return; }
    router.replace('/admin/login');
  }

  return (
    <>
      <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css" />
      <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700&display=swap" rel="stylesheet" />
      <style jsx global>{`
        :root { --primary-yellow:#f6a821; --primary-hover:#e09415; --text-dark:#333; --text-light:#666; --border-color:#e0e0e0; --bg-color:#f4f7f6; }
        * { margin:0; padding:0; box-sizing:border-box; font-family:'Poppins',sans-serif; }
        body { background:var(--bg-color); min-height:100vh; display:flex; align-items:center; justify-content:center; padding:20px; }
        .reset-card { width:100%; max-width:420px; background:#fff; border-radius:20px; box-shadow:0 20px 40px rgba(0,0,0,0.1); padding:50px 40px; }
        .logo { font-size:22px; font-weight:700; color:var(--text-dark); display:flex; align-items:center; gap:10px; margin-bottom:24px; }
        .logo i { color:var(--primary-yellow); font-size:26px; }
        h1 { font-size:26px; color:var(--text-dark); margin-bottom:8px; }
        .sub { font-size:14px; color:var(--text-light); margin-bottom:30px; }
        .form-group { margin-bottom:20px; }
        .form-group label { display:block; font-size:13px; font-weight:500; color:var(--text-dark); margin-bottom:8px; }
        .input-wrapper { position:relative; }
        .input-wrapper i { position:absolute; left:15px; top:50%; transform:translateY(-50%); color:#aaa; font-size:16px; }
        .input-wrapper input { width:100%; padding:14px 15px 14px 45px; border:1px solid var(--border-color); border-radius:10px; font-size:14px; outline:none; transition:.3s; background:#fafafa; }
        .input-wrapper input:focus { border-color:var(--primary-yellow); background:#fff; box-shadow:0 0 0 4px rgba(246,168,33,0.1); }
        .btn-login { width:100%; padding:15px; background:var(--primary-yellow); color:#fff; border:none; border-radius:10px; font-size:16px; font-weight:600; cursor:pointer; transition:.3s; box-shadow:0 4px 15px rgba(246,168,33,0.3); margin-top:10px; }
        .btn-login:hover { background:var(--primary-hover); transform:translateY(-2px); }
        .btn-login:disabled { opacity:.7; cursor:not-allowed; transform:none; }
        .msg { margin-top:14px; font-size:13px; color:#ef4444; }
        .msg.ok { color:#16a34a; }
        @media (max-width:480px) { .reset-card { padding:40px 26px; } }
      `}</style>

      <div className="reset-card">
        <div className="logo"><i className="fas fa-mountain"></i> Madinat al Nojoom</div>
        <h1>Set New Password</h1>
        <p className="sub">Choose a new password for your admin account.</p>
        {ready ? (
          <form onSubmit={submit}>
            <div className="form-group">
              <label htmlFor="password">New Password</label>
              <div className="input-wrapper"><i className="fas fa-lock"></i><input type="password" id="password" placeholder="••••••••" value={password} onChange={(e) => setPassword(e.target.value)} autoComplete="new-password" required /></div>
            </div>
            <div className="form-group">
              <label htmlFor="confirm">Confirm Password</label>
              <div className="input-wrapper"><i className="fas fa-lock"></i><input type="password" id="confirm" placeholder="••••••••" value={confirm} onChange={(e) => setConfirm(e.target.value)} autoComplete="new-password" required /></div>
            </div>
            <button type="submit" className="btn-login" disabled={loading}>{loading ? 'Saving...' : 'Update Password'}</button>
            {msg && <p className="msg">{msg}</p>}
          </form>
        ) : (
          <p className="msg">{msg || 'Preparing your reset link...'}</p>
        )}
      </div>
    </>
  );
}