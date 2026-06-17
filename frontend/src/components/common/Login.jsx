// src/components/common/Login.jsx
import React, { useState, useEffect } from 'react';
import { Scale, Eye, EyeOff } from 'lucide-react';

export default function Login({ setView, setToken, setUser }) {
  const [loginID, setLoginID] = useState('');
  const [password, setPassword] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [isPending, setIsPending] = useState(false);

  useEffect(() => {
    setLoginID('');
    setPassword('');
  }, []);

  const handleLogin = async (e) => {
    e.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');

    try {
      const res = await fetch('http://localhost:5000/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ loginID, password }),
      });

      const data = await res.json();

      if (res.ok) {
        const userObj = {
          _id: data._id,
          name: data.name,
          email: data.email,
          role: data.role,
          loginID: data.loginID,
          status: data.status,
        };

        localStorage.setItem('token', data.token);
        localStorage.setItem('user', JSON.stringify(userObj));
        setToken(data.token);
        setUser(userObj);
        setSuccessMsg(`Welcome back, ${data.name}! Redirecting...`);
        setTimeout(() => setView('dashboard'), 1500);
      } else {
        throw new Error(data.message || 'Login failed');
      }
    } catch (err) {
      setErrorMsg(err.message);
      if (err.message && err.message.toLowerCase().includes('pending')) {
        setIsPending(true);
      } else {
        setIsPending(false);
      }
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 bg-[#f8fafd] text-slate-800">

      <div className="max-w-md w-full bg-[#132631] border border-slate-800 rounded-3xl p-8 space-y-6 shadow-[0_20px_50px_rgba(0,0,0,0.15)] transition-all duration-300">

        {/* Logo */}
        <div className="text-center space-y-2">
          <div className="h-12 w-12 bg-cyan-500 rounded-2xl flex items-center justify-center mx-auto shadow-md">
            <Scale className="h-6 w-6 text-white stroke-[2.5]" />
          </div>
          <h2 className="text-2xl font-black text-white">Login to Portal</h2>
          <p className="text-sm text-slate-400">Enter your credentials to access your dashboard</p>
        </div>

        {errorMsg && (
          <div className="bg-red-500/10 border border-red-500/30 text-red-400 p-3 rounded-xl text-xs text-center">
            {errorMsg}
          </div>
        )}

        {isPending && (
          <div className="bg-amber-500/10 border border-amber-500/30 text-amber-300 p-3 rounded-xl text-xs space-y-1">
            <p className="font-black">⏳ Account Pending HOD Approval</p>
            <p className="text-amber-400/80">Your registration has been received. Once the HOD approves your account, your Login ID will be sent to your registered email.</p>
          </div>
        )}

        {successMsg && (
          <div className="bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 p-3 rounded-xl text-xs text-center">
            {successMsg}
          </div>
        )}

        {/* Student hint */}
        <div className="bg-white/3 border border-slate-700/40 rounded-xl p-3 text-[10px] text-slate-500 leading-relaxed">
          <span className="text-cyan-500 font-black">Students:</span> Your Login ID was sent to your email after your supervisor approved your group.
          Format: <span className="font-mono text-slate-400">G###-YourRegNo</span>
        </div>

        <form onSubmit={handleLogin} autoComplete="off" className="space-y-4">

          {/* Login ID */}
          <div>
            <label className="text-xs font-bold text-slate-300 uppercase tracking-wider block mb-1">
              Login ID
            </label>
            <input
              type="text"
              name="login-id"
              value={loginID}
              onChange={(e) => setLoginID(e.target.value)}
              autoComplete="off"
              spellCheck="false"
              placeholder="Enter Login ID"
              className="w-full bg-[#0b171f] border border-slate-800 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-cyan-500 transition-all"
              required
            />
          </div>

          {/* Password */}
          <div>
            <label className="text-xs font-bold text-slate-300 uppercase tracking-wider block mb-1">
              Password
            </label>
            <div className="relative">
              <input
                type={showPass ? 'text' : 'password'}
                name="new-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete="new-password"
                placeholder="Enter Password"
                className="w-full bg-[#0b171f] border border-slate-800 rounded-xl px-4 py-3 pr-10 text-sm text-white focus:outline-none focus:border-cyan-500 transition-all"
                required
              />
              <button
                type="button"
                onClick={() => setShowPass(v => !v)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-cyan-400 transition cursor-pointer"
              >
                {showPass ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            className="w-full bg-cyan-500 hover:bg-cyan-600 text-slate-950 font-bold py-3.5 rounded-xl transition-all duration-300 active:scale-95 text-sm uppercase tracking-wider shadow-lg hover:shadow-cyan-500/20"
          >
            Access Portal
          </button>
        </form>

        <div className="text-center text-xs text-slate-400">
          Don't have an account?{' '}
          <button onClick={() => setView('register')} className="text-cyan-400 hover:underline font-bold">
            Register here
          </button>
        </div>
      </div>
    </div>
  );
}