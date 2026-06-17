import React, { useState, useEffect } from 'react';
import { BarChart3, FileText, Users, Calendar, AlertTriangle, Trophy, Settings, Scale } from 'lucide-react';
import { useNotification } from '../../context/NotificationContext';

import Overview from './Overview';
import WorkLogs from './WorkLogs';
import PeerRating from './PeerRating';
import Disputes from './Disputes';
import Gamification from './Gamification';
import { apiFetch } from '../../utils/api';

export default function StudentDashboard({ onLogout, onProfile }) {
  const { success, error } = useNotification();
  const [activeTab, setActiveTab] = useState('overview');

  // Active student state configuration
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('user');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        // Fallback
      }
    }
    return { name: 'Hina Jehanzeb', loginID: 'SP21-CS-001', role: 'student', email: 'hinak800462@gmail.com' };
  });

  const [worklogs, setWorklogs] = useState([]);
  const [deadlines, setDeadlines] = useState([
    { name: 'SRS Document Submission', deadline: '2026-06-30' },
  ]);

  useEffect(() => {
    loadStudentWorklogs();

    const savedSemesters = localStorage.getItem('ff_semesters');
    if (savedSemesters) {
      try {
        const list = JSON.parse(savedSemesters);
        if (list && list.length > 0) {
          setDeadlines(list.map(s => ({
            name: `${s.name || 'System Semester'} Cutoff`,
            deadline: s.deadline || '2026-05-22'
          })));
        }
      } catch (e) {
        // Fallback
      }
    }
  }, []);

  const mapWorklog = (log) => ({
    _id: log._id,
    studentId: log.student?.loginID || user.loginID,
    studentName: log.student?.name || user.name,
    taskDescription: log.taskTitle,
    hoursSpent: log.hoursSpent,
    weekNo: log.weekNumber,
    evidenceLinks: log.evidenceLink,
    status: log.status,
    date: log.createdAt?.split('T')[0] || '',
    details: log.description,
  });

  const loadStudentWorklogs = async () => {
    try {
      const logs = await apiFetch('/worklogs/my');
      setWorklogs(logs.map(mapWorklog));
    } catch (err) {
      error(err.message || 'Failed to load work logs.');
      setWorklogs([]);
    }
  };

  const [fairnessScore, setFairnessScore] = useState(null);

  useEffect(() => {
    apiFetch('/fairness/my')
      .then((data) => setFairnessScore(data.finalFairnessIndex))
      .catch(() => setFairnessScore(null));
  }, []);

  return (
    <div className="flex h-screen bg-[#f8f9fa] text-slate-800 font-sans">
      {/* Sidebar navigation */}
      <aside className="w-68 bg-[#1e2e3d] border-r border-[#16222d] flex flex-col justify-between text-white shrink-0 shadow-lg">
        <div>
          <div className="p-6 border-b border-[#16222d] flex items-center gap-3 bg-[#132631]">
            <div className="h-10 w-10 bg-[#00b4d8] rounded-xl flex items-center justify-center text-white shadow-[0_4px_12px_rgba(0,180,216,0.3)]">
              <Scale className="h-5 w-5 text-white stroke-[2.5]" />
            </div>
            <div>
              <h1 className="font-extrabold text-white tracking-tight leading-none text-sm uppercase">FairnessForge</h1>
              <span className="text-[10px] text-cyan-400 font-extrabold uppercase tracking-widest block mt-1.5">
                Student Portal
              </span>
            </div>
          </div>

          <nav className="p-4.5 space-y-1">
            {[
              { id: 'overview', label: 'Overview', icon: BarChart3 },
              { id: 'worklogs', label: 'Work Logs', icon: FileText },
              { id: 'peer', label: 'Peer Evaluation', icon: Users },
              { id: 'deadlines', label: 'Deadlines & notices', icon: Calendar },
              { id: 'disputes', label: 'Disputes Appeals', icon: AlertTriangle },
              { id: 'leaderboard', label: 'Leaderboard', icon: Trophy },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`w-full flex items-center gap-3 px-4.5 py-3.5 text-xs font-bold uppercase tracking-wider transition duration-200 cursor-pointer border-l-3 ${
                    activeTab === item.id
                      ? 'bg-white/5 text-[#00b4d8] border-[#00b4d8] font-black'
                      : 'text-slate-400 hover:bg-white/5 hover:text-white border-transparent'
                  }`}
                >
                  <Icon className="h-4.5 w-4.5" />
                  {item.label}
                </button>
              );
            })}
          </nav>
        </div>

        <div className="p-4.5 border-t border-[#16222d] flex flex-col gap-2.5 bg-[#132631]">
          <button
            onClick={onProfile}
            className="w-full bg-white/5 hover:bg-white/10 text-slate-200 py-3 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 transition cursor-pointer"
          >
            <Settings className="h-4 w-4 shrink-0" /> Settings profile
          </button>
          <button
            onClick={onLogout}
            className="w-full bg-[#111a22] hover:bg-[#00b4d8]/10 hover:text-[#00b4d8] text-slate-300 py-3 rounded-xl text-xs font-black uppercase tracking-wider transition cursor-pointer border border-transparent hover:border-[#00b4d8]/25"
          >
            Sign Out
          </button>
        </div>
      </aside>

      <main className="flex-grow flex flex-col overflow-y-auto bg-[#f8f9fa]">
        <header className="bg-white border-b border-slate-200 h-20 px-8 flex items-center justify-between sticky top-0 z-10 shadow-sm">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 bg-[#00b4d8] rounded-full inline-block animate-pulse animate-duration-1000"></span>
            <h2 className="text-xs font-extrabold text-[#111a22] uppercase tracking-widest">
              {activeTab === 'overview'
                ? 'Dashboard Overview'
                : activeTab === 'worklogs'
                  ? 'Worklog Contributions Desk'
                  : activeTab === 'peer'
                    ? 'Anonymous Teammate Assessment'
                    : activeTab === 'deadlines'
                      ? 'Department Notices & Milestones'
                      : activeTab === 'disputes'
                        ? 'Student Grievance Appeals'
                        : 'Reputation & Rewards Leaderboard'}
            </h2>
          </div>
          <div className="flex items-center gap-3">
            <span className="hidden sm:inline-block bg-emerald-50 text-emerald-800 border border-emerald-100 font-extrabold text-[10px] px-3.5 py-1.5 rounded-full uppercase tracking-wider shadow-sm">
              Fairness Score: {fairnessScore !== null ? `${fairnessScore}%` : '—'}
            </span>

            <div className="flex items-center gap-2.5 px-3.5 py-1.5 bg-white border border-slate-200 rounded-full">
              <div className="h-6 w-6 rounded-full bg-cyan-100 flex items-center justify-center text-[10px] font-black text-[#00b4d8] uppercase">
                {user.name ? user.name.charAt(0) : 'S'}
              </div>
              <div className="text-left">
                <p className="text-xs font-bold text-[#1e2e3d] leading-tight font-sans">{user.name}</p>
                <p className="text-[9px] text-slate-500 font-medium leading-none">{user.loginID}</p>
              </div>
            </div>
          </div>
        </header>

        <div className="p-8 max-w-6xl w-full mx-auto space-y-8 text-left">
          {activeTab === 'overview' && (
            <Overview user={user} worklogs={worklogs} deadlines={deadlines} />
          )}

          {activeTab === 'worklogs' && (
            <WorkLogs
              user={user}
              worklogs={worklogs}
              setWorklogs={setWorklogs}
              reloadWorklogs={loadStudentWorklogs}
              success={success}
              error={error}
            />
          )}

          {activeTab === 'peer' && (
            <PeerRating user={user} success={success} error={error} />
          )}

          {activeTab === 'deadlines' && (
            <div className="bg-white border border-slate-200/85 rounded-3xl p-6 shadow-sm space-y-6">
              <div>
                <h3 className="font-extrabold text-slate-900 text-lg uppercase tracking-wider">Deadlines & Announcements from Teacher</h3>
                <p className="text-xs text-slate-500 mt-1">Review critical milestones and reminders distributed by Ma'am Amber.</p>
                <div className="h-0.5 w-12 bg-cyan-500 mt-3"></div>
              </div>

              <div className="space-y-4">
                <div className="p-5 bg-amber-50/50 border border-amber-100 rounded-2xl flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                  <div>
                    <h4 className="font-bold text-amber-900 text-sm">SRS Document Submission stage</h4>
                    <p className="text-xs text-amber-700 mt-1">All Groups must deliver the Software Requirements Specification report before deadline check.</p>
                  </div>
                  <span className="text-xs bg-white text-amber-900 border border-amber-200 font-extrabold px-4 py-2 rounded-xl shrink-0">
                    Due: 2026-06-30
                  </span>
                </div>

                <div className="p-5 bg-[#f0f9ff]/50 border border-[#bae6fd] rounded-2xl space-y-2">
                  <div className="flex justify-between items-center">
                    <h4 className="font-extrabold text-[#075985] text-sm flex items-center gap-1">📢 Mid-Semester Review Demonstration</h4>
                    <span className="text-[9px] font-bold text-slate-400 uppercase">Posted 2 days ago</span>
                  </div>
                  <p className="text-xs text-[#0369a1] leading-relaxed font-semibold">
                    All groups please prepare a 10-minute dynamic walkthrough demo of your prototype core for the department review panel.
                  </p>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'disputes' && (
            <Disputes user={user} success={success} error={error} />
          )}

          {activeTab === 'leaderboard' && (
            <Gamification user={user} worklogs={worklogs} />
          )}
        </div>
      </main>
    </div>
  );
}
