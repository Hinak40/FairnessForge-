import React, { useState } from 'react';
import { Scale, Eye, EyeOff, GraduationCap, BookOpen, FileText } from 'lucide-react';

export default function Register({ setView }) {
  const [role, setRole] = useState('teacher');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const [loading, setLoading] = useState(false);

  const handleRegister = async (e) => {
    e.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');
    if (password.length < 6) {
      setErrorMsg('Password must be at least 6 characters.');
      return;
    }
    setLoading(true);
    try {
      const res = await fetch('http://localhost:5000/api/auth/register-teacher', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, password }),
      });
      const data = await res.json();
      if (res.ok) {
        setSuccessMsg('Registration successful! Your account is pending HOD approval. You will receive your Login ID via email once approved.');
        setName(''); setEmail(''); setPassword('');
        setTimeout(() => setView('login'), 4000);
      } else {
        throw new Error(data.message || 'Registration failed');
      }
    } catch (err) {
      setErrorMsg(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 bg-[#f8fafd]">
      <div className="w-full max-w-sm space-y-5">

        {/* Logo */}
        <div className="text-center space-y-2">
          <div className="h-11 w-11 bg-cyan-500 rounded-2xl flex items-center justify-center mx-auto shadow-lg shadow-cyan-500/25">
            <Scale className="h-5 w-5 text-white stroke-[2.5]" />
          </div>
          <h1 className="text-xl font-black text-[#1e2e3d] tracking-tight">FairnessForge</h1>
          <p className="text-[11px] text-slate-500 font-semibold uppercase tracking-widest">Academic Portal Registration</p>
        </div>

        {/* Role Selector */}
        <div className="bg-slate-100 rounded-2xl p-1 flex gap-1">
          <button
            type="button"
            onClick={() => { setRole('teacher'); setErrorMsg(''); setSuccessMsg(''); }}
            className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl text-xs font-black uppercase tracking-wider transition-all cursor-pointer ${
              role === 'teacher'
                ? 'bg-[#1e2e3d] text-[#00b4d8] shadow-md'
                : 'text-slate-500 hover:text-slate-700'
            }`}
          >
            <BookOpen className="h-3.5 w-3.5" />
            Teacher / Supervisor
          </button>
          <button
            type="button"
            onClick={() => { setRole('student'); setErrorMsg(''); setSuccessMsg(''); }}
            className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl text-xs font-black uppercase tracking-wider transition-all cursor-pointer ${
              role === 'student'
                ? 'bg-[#1e2e3d] text-[#00b4d8] shadow-md'
                : 'text-slate-500 hover:text-slate-700'
            }`}
          >
            <GraduationCap className="h-3.5 w-3.5" />
            Student
          </button>
        </div>

        {/* Card */}
        <div className="bg-[#132631] border border-slate-700/60 rounded-3xl p-6 shadow-xl space-y-4">

          {role === 'student' ? (
            /* Student Panel */
            <div className="space-y-4">
              <div className="text-center space-y-2 py-2">
                <GraduationCap className="h-8 w-8 text-cyan-400 mx-auto" />
                <h2 className="text-base font-black text-white">Student Account</h2>
                <p className="text-[11px] text-slate-400 font-medium">Students register via FYP Request Form</p>
              </div>

              <div className="bg-white/5 border border-white/10 rounded-2xl p-4 space-y-3 text-xs text-slate-300 leading-relaxed font-medium">
                <p> <span className="text-cyan-400 font-bold">Step 1:</span> Fill the FYP Request Form below with your group & supervisor details.</p>
                <p> <span className="text-cyan-400 font-bold">Step 2:</span> Your supervisor will review and approve the request.</p>
                <p><span className="text-cyan-400 font-bold">Step 3:</span> Once approved, your Login ID & password will be sent to your email.</p>
                <p> Your Login ID format: <span className="font-mono text-cyan-300 font-black">G###-YourRegNumber</span></p>
              </div>

              {/* FYP Request Button */}
              <button
                type="button"
                onClick={() => setView('fyp-request')}
                className="w-full bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-black py-3 rounded-xl transition text-xs uppercase tracking-wider cursor-pointer flex items-center justify-center gap-2"
              >
                <FileText className="h-4 w-4" />
                Submit FYP Request Form
              </button>

              {/* Already have credentials */}
              <div className="text-center pt-1">
                <p className="text-[11px] text-slate-500">Already received your credentials?</p>
                <button
                  type="button"
                  onClick={() => setView('login')}
                  className="text-cyan-400 font-black text-xs hover:underline cursor-pointer mt-0.5"
                >
                  Login here →
                </button>
              </div>
            </div>

          ) : (
            /* Teacher Registration Form */
            <>
              <div className="text-center space-y-1 pb-1">
                <h2 className="text-base font-black text-white">Teacher Registration</h2>
                <p className="text-[11px] text-slate-400 font-medium">Register as a supervisor · Pending HOD approval</p>
              </div>

              {errorMsg && (
                <div className="bg-red-500/10 border border-red-500/30 text-red-400 px-3 py-2.5 rounded-xl text-xs font-semibold text-center">
                  {errorMsg}
                </div>
              )}
              {successMsg && (
                <div className="bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 px-3 py-2.5 rounded-xl text-xs font-semibold text-center leading-relaxed">
                  {successMsg}
                </div>
              )}

              <form onSubmit={handleRegister} className="space-y-3">
                <div className="space-y-1">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block">Full Name</label>
                  <input
                    type="text"
                    value={name}
                    onChange={e => setName(e.target.value)}
                    className="w-full bg-[#0b171f] border border-slate-700 rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:border-cyan-500 text-white transition placeholder-slate-600"
                    placeholder="e.g. Prof. Ahmed Hassan"
                    required
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block">Email Address</label>
                  <input
                    type="email"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    className="w-full bg-[#0b171f] border border-slate-700 rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:border-cyan-500 text-white transition placeholder-slate-600"
                    placeholder="e.g. ahmed@university.edu.pk"
                    required
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block">Password</label>
                  <div className="relative">
                    <input
                      type={showPass ? 'text' : 'password'}
                      value={password}
                      onChange={e => setPassword(e.target.value)}
                      className="w-full bg-[#0b171f] border border-slate-700 rounded-xl px-3.5 py-2.5 pr-10 text-sm focus:outline-none focus:border-cyan-500 text-white transition placeholder-slate-600"
                      placeholder="Min 6 characters"
                      required
                      minLength={6}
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
                  disabled={loading}
                  className="w-full bg-cyan-500 hover:bg-cyan-400 disabled:opacity-60 text-slate-950 font-black py-3 rounded-xl transition text-xs uppercase tracking-wider mt-1 cursor-pointer flex items-center justify-center gap-1.5"
                >
                  {loading && (
                    <span className="h-4 w-4 border-2 border-slate-900 border-t-transparent rounded-full animate-spin inline-block" />
                  )}
                  {loading ? 'Submitting...' : 'Submit Registration'}
                </button>
              </form>
            </>
          )}
        </div>

        <p className="text-center text-xs text-slate-500">
          Already have an account?{' '}
          <button onClick={() => setView('login')} className="text-cyan-600 font-black hover:underline cursor-pointer">
            Login here
          </button>
        </p>
      </div>
    </div>
  );
}