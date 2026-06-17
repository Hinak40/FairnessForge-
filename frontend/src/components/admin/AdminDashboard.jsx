import React, { useState, useEffect } from 'react';
import { BarChart2, UserPlus, AlertTriangle, Calendar, Scale, Settings } from 'lucide-react';

import AdminOverview from './AdminOverview';
import { useNotification } from '../../context/NotificationContext';
import TeacherApprovals from './TeacherApprovals';
import DirectAppeals from './DirectAppeals';
import AcademicPlan from './AcademicPlan';
import { apiFetch } from '../../utils/api';

export default function AdminDashboard({ onLogout, onProfile, user }) {
  const { success, error } = useNotification();
  const [activeTab, setActiveTab] = useState('overview');

  const [teachers, setTeachers] = useState([]);
  const [escalatedDisputes, setEscalatedDisputes] = useState([]);
  const [groups, setGroups] = useState([]);
  const [semesters, setSemesters] = useState([{ name: 'Spring 2026', deadline: '2026-05-22' }]);
  const [analytics, setAnalytics] = useState({});
  const [loadingDisputes, setLoadingDisputes] = useState(true);

  useEffect(() => { loadAdminData(); }, []);

  const loadAdminData = async () => {
    try {
      const [teacherList, summary, groupList] = await Promise.all([
        apiFetch('/auth/approve-teacher'),
        apiFetch('/auth/admin-summary'),
        apiFetch('/auth/admin-groups').catch(() => []),
      ]);
      setTeachers(teacherList);
      setGroups(groupList);
      setAnalytics({ ...summary, pendingApprovals: summary.pendingTeachers });
    } catch (err) {
      error(err.message || 'Failed to load admin data.');
    }

    // Load disputes from real API
    setLoadingDisputes(true);
    try {
      const disputes = await apiFetch('/disputes');
      setEscalatedDisputes(Array.isArray(disputes) ? disputes : []);
    } catch {
      setEscalatedDisputes([]);
    } finally {
      setLoadingDisputes(false);
    }
  };

  const handleApproveTeacher = async (teacherId) => {
    try {
      const data = await apiFetch(`/auth/approve-teacher/${teacherId}`, { method: 'PUT' });
      await loadAdminData();
      success(`Approved successfully! Teacher ID '${data.teacher.loginID}' allocated and emailed.`);
    } catch (err) {
      error(err.message || 'Teacher approval failed.');
    }
  };

  const handleResolveDisputeByHOD = async (disputeId, decisionText) => {
    try {
      await apiFetch(`/disputes/${disputeId}/resolve`, {
        method: 'PUT',
        body: JSON.stringify({ status: 'resolved', resolutionComments: decisionText })
      });
      success(`Appeal Case Resolved. Student and supervisor notified.`);
      // Reload disputes
      const disputes = await apiFetch('/disputes');
      setEscalatedDisputes(Array.isArray(disputes) ? disputes : []);
    } catch (err) {
      error(err.message || 'Failed to resolve dispute.');
    }
  };

  const auditItems = [
    { text: `${analytics.pendingTeachers || 0} teacher(s) pending HOD approval.`, tone: 'rose', time: 'Live' },
    { text: `${analytics.pendingGroups || 0} group registration request(s) awaiting supervisor action.`, tone: 'amber', time: 'Live' },
    { text: `${escalatedDisputes.filter(d => d.status === 'open').length} open dispute(s) require HOD intervention.`, tone: 'cyan', time: 'Live' },
  ];

  return (
    <div className="flex h-screen bg-[#f8f9fa] text-slate-800 font-sans">
      <aside className="w-68 bg-[#1e2e3d] border-r border-[#16222d] flex flex-col justify-between text-white shrink-0 shadow-lg">
        <div>
          <div className="p-6 border-b border-[#16222d] flex items-center gap-3 bg-[#132631]">
            <div className="h-10 w-10 bg-[#00b4d8] rounded-xl flex items-center justify-center text-white shadow-[0_4px_12px_rgba(0,180,216,0.3)]">
              <Scale className="h-5 w-5 text-white stroke-[2.5]" />
            </div>
            <div>
              <h1 className="font-extrabold text-white tracking-tight leading-none text-sm uppercase">FairnessForge</h1>
              <span className="text-[10px] text-cyan-400 font-extrabold uppercase tracking-widest block mt-1.5">HOD Control Panel</span>
            </div>
          </div>

          <nav className="p-4.5 space-y-1">
            {[
              { id: 'overview', label: 'Department Stats', icon: BarChart2 },
              { id: 'approvals', label: 'Teacher Approvals', icon: UserPlus },
              { id: 'appeals', label: 'Direct Appeals', icon: AlertTriangle },
              { id: 'semesters', label: 'Academic Deadlines', icon: Calendar },
            ].map(item => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`w-full flex items-center gap-3 px-4.5 py-3.5 text-xs font-bold uppercase tracking-wider transition-all duration-200 cursor-pointer border-l-3 ${
                    activeTab === item.id
                      ? 'bg-white/5 text-[#00b4d8] border-[#00b4d8] font-black'
                      : 'text-slate-400 hover:bg-white/5 hover:text-white border-transparent'
                  }`}
                >
                  <Icon className="h-4.5 w-4.5" />
                  {item.label}
                  {item.id === 'appeals' && escalatedDisputes.filter(d => d.status === 'open').length > 0 && (
                    <span className="ml-auto bg-rose-500 text-white text-[9px] font-black px-1.5 py-0.5 rounded-full">
                      {escalatedDisputes.filter(d => d.status === 'open').length}
                    </span>
                  )}
                  {item.id === 'approvals' && analytics.pendingTeachers > 0 && (
                    <span className="ml-auto bg-amber-500 text-white text-[9px] font-black px-1.5 py-0.5 rounded-full">
                      {analytics.pendingTeachers}
                    </span>
                  )}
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
            <Settings className="h-4 w-4 shrink-0" /> Edit User Profile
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
            <span className="h-2.5 w-2.5 bg-[#00b4d8] rounded-full inline-block animate-pulse"></span>
            <h2 className="text-xs font-extrabold text-[#1e2e3d] uppercase tracking-widest">
              {activeTab === 'overview' ? 'Department Overview'
                : activeTab === 'approvals' ? 'Faculty ID Automation'
                : activeTab === 'appeals' ? 'Student Grievances Appeals Desk'
                : 'System Timeline Controls'}
            </h2>
          </div>
          <div className="flex items-center gap-2.5 px-3.5 py-1.5 bg-white border border-slate-200 rounded-full">
            <div className="h-6 w-6 rounded-full bg-cyan-100 flex items-center justify-center text-[10px] font-black text-[#00b4d8]">
              {user?.name?.charAt(0) || 'A'}
            </div>
            <div className="text-left">
              <p className="text-xs font-bold text-[#1e2e3d] leading-tight">{user?.name || 'Admin'}</p>
              <p className="text-[9px] text-slate-500 font-medium leading-none">HOD Admin</p>
            </div>
          </div>
        </header>

        <div className="p-8 max-w-6xl w-full mx-auto space-y-8 text-left">
          {activeTab === 'overview' && (
            <AdminOverview
              analytics={analytics}
              teachers={teachers}
              escalatedDisputes={escalatedDisputes}
              auditItems={auditItems}
              groups={groups}
            />
          )}
          {activeTab === 'approvals' && (
            <TeacherApprovals teachers={teachers} handleApproveTeacher={handleApproveTeacher} />
          )}
          {activeTab === 'appeals' && (
            <DirectAppeals
              escalatedDisputes={escalatedDisputes}
              handleResolveDisputeByHOD={handleResolveDisputeByHOD}
              loading={loadingDisputes}
            />
          )}
          {activeTab === 'semesters' && <AcademicPlan semesters={semesters} setSemesters={setSemesters} />}
        </div>
      </main>
    </div>
  );
}
