// src/components/common/LandingPage.jsx
import React, { useState } from 'react';
import { 
  GitCommit, TrendingUp, Award, ArrowRight, ShieldCheck, 
  Terminal, Cpu, Users, Layers, Star, PlayCircle, Scale, Mail, MapPin, Phone
} from 'lucide-react';

// Real team photos from assets - UPDATED TO CORRECT PATHS (../../)
import wasilPic from '../../assets/wasil.jpg';
import alishbaPic from '../../assets/alishba.jpg';
import hinaPic from '../../assets/hina.jpg';

export default function LandingPage({ setView }) {
  const [requestForm, setRequestForm] = useState({ firstName: '', lastName: '', email: '', phone: '', message: '' });

  const handleRequestSubmit = (e) => {
    e.preventDefault();
    alert(`Access request submitted for ${requestForm.firstName}!`);
    setRequestForm({ firstName: '', lastName: '', email: '', phone: '', message: '' });
  };

  return (
    <div className="min-h-screen bg-[#f8fafd] text-slate-800 font-sans selection:bg-cyan-500 selection:text-white overflow-x-hidden">
      
      {/* Embedded CSS Transitions and Animations */}
      <style>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        @keyframes float {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-12px);
          }
        }
        .animate-fade-in-up {
          animation: fadeInUp 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
        .animate-float {
          animation: float 4s ease-in-out infinite;
        }
      `}</style>

      {/* 1. Header Navigation (Soft Tinted White matching the layout) */}
      <header className="bg-[#f8fafd]/95 border-b border-slate-200/60 h-20 sticky top-0 z-50 backdrop-blur-md transition-all duration-300">
        <div className="max-w-7xl mx-auto px-6 h-full flex items-center justify-between">
          
          {/* Custom scale logo style */}
          <div className="flex items-center space-x-3 cursor-pointer group" onClick={() => setView('home')}>
            <div className="h-10 w-10 bg-cyan-500 rounded-xl flex items-center justify-center text-white shadow-md transform group-hover:rotate-6 transition-all duration-300">
              <Scale className="h-5 w-5 text-white stroke-[2.5]" />
            </div>
            <div>
              <span className="font-extrabold text-lg tracking-wider text-slate-900 group-hover:text-cyan-500 transition-colors duration-300">FAIRNESS<span className="text-cyan-500">ENGINE</span></span>
              <p className="text-[9px] text-slate-400 uppercase tracking-widest font-semibold">Academic Evaluation Portal</p>
            </div>
          </div>
          
          <nav className="hidden md:flex items-center space-x-8 text-sm font-semibold text-slate-600">
            <button onClick={() => setView('home')} className="hover:text-cyan-500 transition-all duration-350">Home</button>
            <a href="#features" className="hover:text-cyan-500 transition-all duration-350">Features</a>
            <a href="#team" className="hover:text-cyan-500 transition-all duration-350">Our Team</a>
            <a href="#analysis" className="hover:text-cyan-500 transition-all duration-350">Analysis</a>
          </nav>

          <div className="flex items-center space-x-6 text-sm font-medium">
            <button onClick={() => setView('login')} className="text-slate-500 hover:text-cyan-500 transition-all duration-350">Sign In</button>
            <button onClick={() => setView('register')} className="bg-cyan-500 hover:bg-cyan-600 text-white px-6 py-2.5 rounded-full font-bold transition-all duration-300 transform active:scale-95 shadow-md hover:shadow-cyan-500/25">Register</button>
          </div>
        </div>
      </header>

      {/* 2. Hero Section (SOFT TINTED OFF-WHITE BACKGROUND - Matches 4th Image Color) */}
      <section className="relative bg-[#ecf5f8] pt-16 pb-44 border-b border-slate-150">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Text Detail */}
          <div className="lg:col-span-6 space-y-6 text-left animate-fade-in-up">
            <h1 className="text-4xl md:text-5xl font-black text-slate-950 leading-[1.1] tracking-tight">
              Welcome to <br />
              <span className="text-cyan-500">Fairness Engine Portal</span>
            </h1>
            <p className="text-slate-500 text-sm leading-relaxed max-w-lg">
              We are an academic-focused quality engineering practice designed to monitor student contributions, evaluate teamwork metrics, and calculate fair grading indices.
            </p>
            
            <div className="flex items-center gap-4 pt-2">
              <button onClick={() => setView('login')} className="bg-cyan-500 hover:bg-cyan-600 text-white px-8 py-4 rounded-xl font-bold transition-all duration-300 transform hover:scale-[1.02] active:scale-95 shadow-lg shadow-cyan-500/25 flex items-center gap-2 group">
                Access Portal <ArrowRight className="h-4 w-4 transform group-hover:translate-x-1.5 transition-all duration-300" />
              </button>
            </div>
            
            <div className="flex items-center gap-2 pt-4">
              <span className="text-xs text-slate-400 font-bold uppercase tracking-wider">GET A SECURE</span>
              <div className="h-0.5 w-8 bg-cyan-500"></div>
              <span className="text-xs text-cyan-500 font-bold uppercase tracking-wider">GitHub API Integrated Sync!</span>
            </div>
          </div>

          {/* Right Dashboard Mockup (With Ma'am Amber Arooj - 1st Image) */}
          <div className="lg:col-span-6 flex justify-end animate-float">
            <div className="w-full max-w-lg h-[340px] rounded-3xl bg-[#e6f2f6] border border-cyan-100 overflow-hidden shadow-2xl relative transition-all duration-300">
              <div className="absolute inset-0 bg-gradient-to-tr from-cyan-500/10 to-transparent"></div>
              <div className="p-8 space-y-6">
                <div className="h-8 w-32 bg-cyan-500/10 text-cyan-600 rounded-full flex items-center justify-center font-bold text-xs"><span className="h-2 w-2 rounded-full bg-cyan-500 mr-2 animate-pulse"></span>System Active</div>
                
                {/* Custom Academic details inside card */}
                <div className="space-y-3 text-left">
                  <div>
                    <p className="text-[10px] uppercase font-mono tracking-widest text-slate-400 font-bold">Current Evaluation Project</p>
                    <p className="text-sm font-bold text-slate-800">Software Quality Engineering (Sec B)</p>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <p className="text-[10px] uppercase font-mono tracking-widest text-slate-400 font-bold">Supervisor</p>
                      <p className="text-xs font-bold text-slate-600">Ma'am Amber Arooj</p>
                    </div>
                    <div>
                      <p className="text-[10px] uppercase font-mono tracking-widest text-slate-400 font-bold">Group ID</p>
                      <p className="text-xs font-bold text-slate-600">Group-04 (Alpha Team)</p>
                    </div>
                  </div>
                </div>

                <div className="pt-4 grid grid-cols-2 gap-4">
                  <div className="p-4 bg-white rounded-2xl border border-slate-200/60 shadow-sm transition-all duration-300 hover:scale-105 text-left">
                    <span className="text-[10px] uppercase tracking-wider text-slate-400 font-bold block mb-1">Fairness Score</span>
                    <p className="text-xl font-black text-slate-800">89.4%</p>
                  </div>
                  <div className="p-4 bg-white rounded-2xl border border-slate-200/60 shadow-sm transition-all duration-300 hover:scale-105 text-left">
                    <span className="text-[10px] uppercase tracking-wider text-slate-400 font-bold block mb-1">Recommended Grade</span>
                    <p className="text-xl font-black text-slate-800">A</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* 3. Floating Overlapping Form (Safaid Card - Overlays exactly like 5th Image)
      <section className="relative -mt-32 z-20 max-w-4xl mx-auto px-6">
        <div className="bg-white border border-slate-200 rounded-3xl p-10 shadow-[0_20px_50px_rgba(0,0,0,0.06)] hover:shadow-[0_20px_50px_rgba(6,182,212,0.12)] space-y-6 transition-all duration-500 transform hover:scale-[1.01]">
          <div className="text-center space-y-1">
            <h3 className="text-lg font-extrabold text-slate-900 uppercase tracking-widest">Request Portal Access</h3>
            <p className="text-xs text-slate-400 uppercase tracking-wider font-semibold">For Requesting An Student/Teacher Account</p>
            <div className="h-0.5 w-12 bg-cyan-500 mx-auto mt-2"></div>
          </div>
          
          <form onSubmit={handleRequestSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input 
                type="text" 
                placeholder="First Name"
                value={requestForm.firstName}
                onChange={(e) => setRequestForm({ ...requestForm, firstName: e.target.value })}
                className="px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-cyan-500 transition-all duration-300"
                required
              />
              <input 
                type="text" 
                placeholder="Last Name"
                value={requestForm.lastName}
                onChange={(e) => setRequestForm({ ...requestForm, lastName: e.target.value })}
                className="px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-cyan-500 transition-all duration-300"
                required
              />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input 
                type="email" 
                placeholder="Email Address"
                value={requestForm.email}
                onChange={(e) => setRequestForm({ ...requestForm, email: e.target.value })}
                className="px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-cyan-500 transition-all duration-300"
                required
              />
              <input 
                type="text" 
                placeholder="Phone Number"
                value={requestForm.phone}
                onChange={(e) => setRequestForm({ ...requestForm, phone: e.target.value })}
                className="px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-cyan-500 transition-all duration-300"
                required
              />
            </div>
            <textarea 
              placeholder="How can we help"
              value={requestForm.message}
              onChange={(e) => setRequestForm({ ...requestForm, message: e.target.value })}
              className="w-full p-4 bg-slate-50 border border-slate-200 rounded-xl text-sm h-24 focus:outline-none focus:border-cyan-500 transition-all duration-300"
              required
            />
            <div className="text-center pt-2">
              <button type="submit" className="bg-cyan-500 hover:bg-cyan-600 text-white font-bold px-12 py-3.5 rounded-xl transition-all duration-300 transform active:scale-95 text-sm uppercase tracking-wider">
                Submit
              </button>
            </div>
          </form>
        </div>
      </section> */}
      {/* 3. FYP Request Preview Card */}
<section className="relative -mt-32 z-20 max-w-4xl mx-auto px-6">
  <div className="bg-white border border-slate-200 rounded-3xl p-10 shadow-[0_20px_50px_rgba(0,0,0,0.06)] text-center">

    <div className="space-y-3">
      <h3 className="text-2xl font-extrabold text-slate-900 uppercase tracking-wider">
        FYP Project Registration Request
      </h3>

      <p className="text-slate-500 max-w-2xl mx-auto">
        Students can submit their Final Year Project proposal,
        supervisor details and project information for approval.
        Submitted requests will be visible in the Teacher Portal.
      </p>

      <div className="h-1 w-16 bg-cyan-500 mx-auto rounded-full"></div>

      <div className="pt-6">
        <button
          onClick={() => setView("fyp-request")}
          className="bg-cyan-500 hover:bg-cyan-600 text-white px-10 py-4 rounded-xl font-bold uppercase tracking-wider transition-all"
        >
          Apply Now
        </button>
      </div>

    </div>

  </div>
</section>

      {/* 4. Intro Text below Floating Form */}
      <section className="bg-[#f8fafd] py-20 border-b border-slate-200/50">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5">
            <h2 className="text-3xl font-extrabold text-slate-900 leading-snug">
              We're excited to offer dynamic team tracking with automated grading
            </h2>
          </div>
          <div className="lg:col-span-7 space-y-6 text-left border-l-2 border-cyan-500 pl-8">
            <p className="text-slate-500 text-sm leading-relaxed">
              Our portal offers automated systems to track git activities, commit metrics, and contribution timelines. Supervisors find it extremely easy to monitor student progress without subjective bias.
            </p>
            <button onClick={() => setView('register')} className="border-2 border-cyan-500 text-cyan-500 hover:bg-cyan-500 hover:text-white px-6 py-2.5 rounded-xl font-bold text-xs uppercase tracking-wider transition-all duration-300 transform active:scale-95">
              View More
            </button>
          </div>
        </div>
      </section>

      {/* 5. Our Exclusive Services Section (DEEP PETROLEUM BLUE - Matches 3rd Image Color) */}
      <section id="features" className="bg-[#132631] text-slate-100 py-24 border-t border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-6">
          
          <div className="text-center space-y-2 mb-16">
            <span className="text-xs font-bold text-cyan-400 uppercase tracking-widest">Our Exclusive Modules</span>
            <h2 className="text-3xl font-extrabold text-white">Academic Evaluation Services</h2>
            <div className="h-0.5 w-16 bg-cyan-500 mx-auto mt-4"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            
            <div className="bg-[#0b171f] p-6 rounded-2xl border border-slate-800/80 hover:border-cyan-500/50 hover:shadow-[0_10px_30px_rgba(6,182,212,0.15)] hover:scale-105 transition-all duration-300 space-y-4">
              <div className="h-10 w-10 bg-cyan-500/10 text-cyan-400 rounded-lg flex items-center justify-center">
                <GitCommit className="h-5 w-5" />
              </div>
              <h4 className="font-bold text-white text-md">Git Tracking</h4>
              <p className="text-slate-400 text-xs leading-relaxed">Direct synchronization with GitHub APIs to verify authentic code commits and codebase claims.</p>
              <span className="text-[10px] bg-cyan-500/10 text-cyan-400 font-bold px-2 py-0.5 rounded uppercase font-mono">Git Sync</span>
            </div>

            <div className="bg-[#0b171f] p-6 rounded-2xl border border-slate-800/80 hover:border-cyan-500/50 hover:shadow-[0_10px_30px_rgba(6,182,212,0.15)] hover:scale-105 transition-all duration-300 space-y-4">
              <div className="h-10 w-10 bg-cyan-500/10 text-cyan-400 rounded-lg flex items-center justify-center">
                <Users className="h-5 w-5" />
              </div>
              <h4 className="font-bold text-white text-md">Peer Evaluation</h4>
              <p className="text-slate-400 text-xs leading-relaxed">Secure, anonymous evaluations that evaluate communication, code quality, and effort metrics.</p>
              <span className="text-[10px] bg-cyan-500/10 text-cyan-400 font-bold px-2 py-0.5 rounded uppercase font-mono">Anonymity</span>
            </div>

            <div className="bg-[#0b171f] p-6 rounded-2xl border border-slate-800/80 hover:border-cyan-500/50 hover:shadow-[0_10px_30px_rgba(6,182,212,0.15)] hover:scale-105 transition-all duration-300 space-y-4">
              <div className="h-10 w-10 bg-cyan-500/10 text-cyan-400 rounded-lg flex items-center justify-center">
                <Layers className="h-5 w-5" />
              </div>
              <h4 className="font-bold text-white text-md">Dispute Appeals</h4>
              <p className="text-slate-400 text-xs leading-relaxed">A formal appeals system allowing students to contest unfair peer or teacher evaluations.</p>
              <span className="text-[10px] bg-cyan-500/10 text-cyan-400 font-bold px-2 py-0.5 rounded uppercase font-mono">Conflict Resolve</span>
            </div>

            <div className="bg-[#0b171f] p-6 rounded-2xl border border-slate-800/80 hover:border-cyan-500/50 hover:shadow-[0_10px_30px_rgba(6,182,212,0.15)] hover:scale-105 transition-all duration-300 space-y-4">
              <div className="h-10 w-10 bg-cyan-500/10 text-cyan-400 rounded-lg flex items-center justify-center">
                <Cpu className="h-5 w-5" />
              </div>
              <h4 className="font-bold text-white text-md">Fairness Index</h4>
              <p className="text-slate-400 text-xs leading-relaxed">Algorithmic weighting that suggests fair, unbiased grades based on dynamic code evaluations.</p>
              <span className="text-[10px] bg-cyan-500/10 text-cyan-400 font-bold px-2 py-0.5 rounded uppercase font-mono">SQE Rules</span>
            </div>

          </div>
        </div>
      </section>

      {/* 6. Team Section (WHITE BACKGROUND WITH DARK CARDS) */}
      <section id="team" className="bg-[#f8fafd] py-24 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6">
          
          <div className="text-center space-y-2 mb-16">
            <span className="text-xs font-bold text-cyan-600 uppercase tracking-widest">Our Engineering Team</span>
            <h2 className="text-3xl font-extrabold text-slate-900">Meet Our Team</h2>
            <div className="h-0.5 w-16 bg-cyan-500 mx-auto mt-4"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            
            {/* Wasil Khan */}
            <div className="bg-[#132631] p-6 rounded-3xl border border-slate-850 text-center space-y-4 shadow-xl hover:scale-[1.04] hover:-translate-y-2 transition-all duration-300">
              <div className="h-32 w-32 rounded-full mx-auto overflow-hidden border-2 border-slate-800 shadow-md">
                 <img src={hinaPic} alt="Hina Jehanzeb" className="h-full w-full object-cover" />
              </div>
              <div>
                <h4 className="font-bold text-white text-md">Hina jehanzeb</h4>
                <p className="text-xs text-slate-500">23-SE-040</p>
                <p className="text-xs text-cyan-400 font-semibold mt-1">Lead Developer</p>
              </div>
            </div>

            {/* Alishba Rehman */}
            <div className="bg-[#132631] p-6 rounded-3xl border border-slate-850 text-center space-y-4 shadow-xl hover:scale-[1.04] hover:-translate-y-2 transition-all duration-300">
              <div className="h-32 w-32 rounded-full mx-auto overflow-hidden border-2 border-slate-800 shadow-md">
                <img src={alishbaPic} alt="Alishba Rehman" className="h-full w-full object-cover" />
              </div>
              <div>
                <h4 className="font-bold text-white text-md">Alishba Rehman</h4>
                <p className="text-xs text-slate-500">23-SE-107</p>
                <p className="text-xs text-cyan-400 font-semibold mt-1">System & Architecture</p>
              </div>
            </div>

            {/* Hina Jehanzeb (Lead Developer) */}
            
            <div className="bg-[#132631] p-6 rounded-3xl border border-slate-850 text-center space-y-4 shadow-xl hover:scale-[1.04] hover:-translate-y-2 transition-all duration-300">
              <div className="h-32 w-32 rounded-full mx-auto overflow-hidden border-2 border-slate-800 shadow-md">
                <img src={wasilPic} alt="Wasil Khan" className="h-full w-full object-cover" />
              </div>
              <div>
                <h4 className="font-bold text-white text-md">Wasil khan</h4>
                <p className="text-xs text-slate-500">23-SE-114</p>
                <p className="text-xs text-cyan-400 font-semibold mt-1">Quality Assurance Engineer</p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 7. Comparison Section (Deep Petroleum Dark Theme) */}
      <section id="analysis" className="bg-[#132631] py-20">
        <div className="max-w-7xl mx-auto px-6 space-y-12">
          <div className="text-center space-y-2">
            <span className="text-xs font-bold text-cyan-400 uppercase tracking-widest">Analysis</span>
            <h2 className="text-3xl font-extrabold text-white">Grading Gallery Comparison</h2>
            <div className="h-0.5 w-16 bg-cyan-500 mx-auto mt-4"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-[#0b171f] border border-slate-800/60 rounded-2xl overflow-hidden shadow-sm transition-all duration-300 hover:scale-[1.02]">
              <div className="h-40 bg-rose-500/5 p-6 flex flex-col justify-between border-b border-slate-800/60">
                <span className="text-[10px] bg-rose-500/10 text-rose-400 font-bold px-2 py-0.5 rounded uppercase self-start">Before System</span>
                <p className="text-sm font-bold text-slate-300">Traditional Evaluation</p>
              </div>
              <p className="p-4 text-xs text-slate-400">Free-riders receive equal marks despite contributing 0% code, causing frustration.</p>
            </div>
            <div className="bg-[#0b171f] border border-slate-800/60 rounded-2xl overflow-hidden shadow-sm transition-all duration-300 hover:scale-[1.02]">
              <div className="h-40 bg-teal-500/5 p-6 flex flex-col justify-between border-b border-slate-800/60">
                <span className="text-[10px] bg-teal-500/10 text-teal-400 font-bold px-2 py-0.5 rounded uppercase self-start">After System</span>
                <p className="text-sm font-bold text-slate-300">Fairness Engine Evaluation</p>
              </div>
              <p className="p-4 text-xs text-slate-400">Dynamic score calculation evaluates individual student performance accurately.</p>
            </div>
            <div className="bg-[#0b171f] border border-slate-800/60 rounded-2xl overflow-hidden shadow-sm transition-all duration-300 hover:scale-[1.02]">
              <div className="h-40 bg-cyan-500/5 p-6 flex flex-col justify-between border-b border-slate-800/60">
                <span className="text-[10px] bg-cyan-500/10 text-cyan-400 font-bold px-2 py-0.5 rounded uppercase self-start">Integrity</span>
                <p className="text-sm font-bold text-slate-300">Dispute Handling Mode</p>
              </div>
              <p className="p-4 text-xs text-slate-400">Students appeal and provide GitHub repository evidence if peer evaluations are biased.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 8. Light Professional Footer (Matches 2nd Image exactly with 3-Column Layout) */}
      <footer className="bg-[#f8fafd] text-slate-600 py-16 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-12 text-left text-sm">
          
          {/* Quick Links Column */}
          <div className="space-y-4">
            <h4 className="font-bold text-slate-900 uppercase tracking-wider text-xs">Quick Links</h4>
            <div className="h-0.5 w-8 bg-cyan-500 mb-2"></div>
            <ul className="space-y-2.5 text-xs text-slate-500 font-medium">
              <li><button onClick={() => setView('home')} className="hover:text-cyan-500 transition duration-200">Home</button></li>
              <li><a href="#features" className="hover:text-cyan-500 transition duration-200">System Modules</a></li>
              <li><a href="#team" className="hover:text-cyan-500 transition duration-200">Meet Engineering Team</a></li>
              <li><a href="#analysis" className="hover:text-cyan-500 transition duration-200">Grading Gallery</a></li>
            </ul>
          </div>

          {/* Our Services Column */}
          <div className="space-y-4">
            <h4 className="font-bold text-slate-900 uppercase tracking-wider text-xs">Our Engine Services</h4>
            <div className="h-0.5 w-8 bg-cyan-500 mb-2"></div>
            <ul className="space-y-2.5 text-xs text-slate-500 font-medium">
              <li><span className="hover:text-cyan-500 transition duration-200">GitHub API Integration</span></li>
              <li><span className="hover:text-cyan-500 transition duration-200">Anonymous Peer Evaluations</span></li>
              <li><span className="hover:text-cyan-500 transition duration-200">Disputes Handling System</span></li>
              <li><span className="hover:text-cyan-500 transition duration-200">Fairness Index Calculations</span></li>
            </ul>
          </div>

          {/* Contact Us Column */}
          <div className="space-y-4">
            <h4 className="font-bold text-slate-900 uppercase tracking-wider text-xs">Contact Us</h4>
            <div className="h-0.5 w-8 bg-cyan-500 mb-2"></div>
            <ul className="space-y-3 text-xs text-slate-500 font-medium">
              <li className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 text-cyan-500 shrink-0 mt-0.5" />
                <span>HITEC University, Taxila Cantt, Pakistan</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 text-cyan-500 shrink-0" />
                <span>+92 (051) 4908146</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 text-cyan-500 shrink-0" />
                <span>support@fairnessforge.edu.pk</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Sub-footer copyright section */}
        <div className="max-w-7xl mx-auto px-6 pt-8 mt-8 border-t border-slate-200/60 flex flex-col md:flex-row justify-between items-center text-[11px] text-slate-400 font-semibold uppercase tracking-wider">
          <p>© 2026 FairnessForge Portal. All Rights Reserved.</p>
          <div className="flex gap-4 mt-2 md:mt-0">
            <span>HITEC University Taxila</span>
            <span>|</span>
            <span>Ma'am Amber Arooj (Supervisor)</span>
          </div>
        </div>
      </footer>

    </div>
  );
}

































// // src/components/common/FYPRequestForm.jsx

// import React, { useState } from "react";
// import { FileText, GraduationCap } from "lucide-react";

// export default function FYPRequestForm() {
//   const [formData, setFormData] = useState({
//     studentName: "",
//     regNo: "",
//     email: "",
//     department: "",
//     semester: "",
//     projectTitle: "",
//     supervisor: "",
//     coSupervisor: "",
//     projectDescription: "",
//     declaration: false,
//   });

//   const handleChange = (e) => {
//     const { name, value, type, checked } = e.target;

//     setFormData({
//       ...formData,
//       [name]: type === "checkbox" ? checked : value,
//     });
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     console.log(formData);

//     alert("FYP Request Submitted Successfully!");

//     setFormData({
//       studentName: "",
//       regNo: "",
//       email: "",
//       department: "",
//       semester: "",
//       projectTitle: "",
//       supervisor: "",
//       coSupervisor: "",
//       projectDescription: "",
//       declaration: false,
//     });
//   };

//   return (
//     <section className="bg-[#f8fafd] py-20 px-4">
//       <div className="max-w-5xl mx-auto bg-white rounded-3xl shadow-xl border border-slate-200 overflow-hidden">

//         {/* Header */}
//         <div className="bg-[#132631] p-8 text-center">
//           <div className="h-16 w-16 bg-cyan-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
//             <GraduationCap className="text-white h-8 w-8" />
//           </div>

//           <h2 className="text-3xl font-extrabold text-white">
//             FYP Project Registration Request
//           </h2>

//           <p className="text-slate-300 mt-2">
//             Submit your Final Year Project details for supervisor approval
//           </p>
//         </div>

//         {/* Form */}
//         <form onSubmit={handleSubmit} className="p-8 space-y-6">

//           <div className="grid md:grid-cols-2 gap-5">

//             <div>
//               <label className="block text-sm font-semibold mb-2">
//                 Student Name
//               </label>
//               <input
//                 type="text"
//                 name="studentName"
//                 value={formData.studentName}
//                 onChange={handleChange}
//                 placeholder="Muhammad Ali"
//                 className="w-full border border-slate-300 rounded-xl px-4 py-3"
//                 required
//               />
//             </div>

//             <div>
//               <label className="block text-sm font-semibold mb-2">
//                 Registration Number
//               </label>
//               <input
//                 type="text"
//                 name="regNo"
//                 value={formData.regNo}
//                 onChange={handleChange}
//                 placeholder="23-SE-101"
//                 className="w-full border border-slate-300 rounded-xl px-4 py-3"
//                 required
//               />
//             </div>

//             <div>
//               <label className="block text-sm font-semibold mb-2">
//                 University Email
//               </label>
//               <input
//                 type="email"
//                 name="email"
//                 value={formData.email}
//                 onChange={handleChange}
//                 placeholder="student@hitecuni.edu.pk"
//                 className="w-full border border-slate-300 rounded-xl px-4 py-3"
//                 required
//               />
//             </div>

//             <div>
//               <label className="block text-sm font-semibold mb-2">
//                 Department
//               </label>

//               <select
//                 name="department"
//                 value={formData.department}
//                 onChange={handleChange}
//                 className="w-full border border-slate-300 rounded-xl px-4 py-3"
//                 required
//               >
//                 <option value="">Select Department</option>
//                 <option>Software Engineering</option>
//                 <option>Computer Science</option>
//                 <option>Artificial Intelligence</option>
//                 <option>Cyber Security</option>
//               </select>
//             </div>

//             <div>
//               <label className="block text-sm font-semibold mb-2">
//                 Semester
//               </label>

//               <select
//                 name="semester"
//                 value={formData.semester}
//                 onChange={handleChange}
//                 className="w-full border border-slate-300 rounded-xl px-4 py-3"
//                 required
//               >
//                 <option value="">Select Semester</option>
//                 <option>6th Semester</option>
//                 <option>7th Semester</option>
//                 <option>8th Semester</option>
//               </select>
//             </div>

//             <div>
//               <label className="block text-sm font-semibold mb-2">
//                 Supervisor Name
//               </label>

//               <input
//                 type="text"
//                 name="supervisor"
//                 value={formData.supervisor}
//                 onChange={handleChange}
//                 placeholder="Dr. Ahmed"
//                 className="w-full border border-slate-300 rounded-xl px-4 py-3"
//                 required
//               />
//             </div>

//           </div>

//           <div>
//             <label className="block text-sm font-semibold mb-2">
//               FYP Project Title
//             </label>

//             <input
//               type="text"
//               name="projectTitle"
//               value={formData.projectTitle}
//               onChange={handleChange}
//               placeholder="AI Based Fairness Evaluation System"
//               className="w-full border border-slate-300 rounded-xl px-4 py-3"
//               required
//             />
//           </div>

//           <div>
//             <label className="block text-sm font-semibold mb-2">
//               Co-Supervisor Name (Optional)
//             </label>

//             <input
//               type="text"
//               name="coSupervisor"
//               value={formData.coSupervisor}
//               onChange={handleChange}
//               placeholder="Dr. XYZ"
//               className="w-full border border-slate-300 rounded-xl px-4 py-3"
//             />
//           </div>

//           <div>
//             <label className="block text-sm font-semibold mb-2">
//               Project Description
//             </label>

//             <textarea
//               rows="5"
//               name="projectDescription"
//               value={formData.projectDescription}
//               onChange={handleChange}
//               placeholder="Provide brief project overview..."
//               className="w-full border border-slate-300 rounded-xl px-4 py-3"
//               required
//             />
//           </div>

//           {/* Declaration */}
//           <div className="bg-slate-50 border rounded-xl p-4">
//             <label className="flex items-start gap-3">
//               <input
//                 type="checkbox"
//                 name="declaration"
//                 checked={formData.declaration}
//                 onChange={handleChange}
//                 required
//                 className="mt-1"
//               />

//               <span className="text-sm text-slate-600">
//                 I certify that all information provided in this
//                 request is true and correct. This submission
//                 serves as my digital signature.
//               </span>
//             </label>
//           </div>

//           {/* Digital Signature Area */}
//           <div className="grid md:grid-cols-2 gap-4">

//             <div className="border rounded-xl p-4 bg-slate-50">
//               <p className="text-xs text-slate-500 mb-1">
//                 Digital Signature
//               </p>

//               <p className="font-bold text-slate-800">
//                 {formData.studentName || "Student Name"}
//               </p>
//             </div>

//             <div className="border rounded-xl p-4 bg-slate-50">
//               <p className="text-xs text-slate-500 mb-1">
//                 Submission Date
//               </p>

//               <p className="font-bold text-slate-800">
//                 {new Date().toLocaleDateString()}
//               </p>
//             </div>

//           </div>

//           <div className="text-center pt-4">
//             <button
//               type="submit"
//               className="bg-cyan-500 hover:bg-cyan-600 text-white font-bold px-12 py-4 rounded-xl transition-all"
//             >
//               Submit FYP Request
//             </button>
//           </div>

//         </form>
//       </div>
//     </section>
//   );
// }