import React, { useState, useEffect } from 'react';
import { Calendar, Plus, Trash2, CheckSquare, Clock } from 'lucide-react';

export default function AcademicPlan({ semesters, setSemesters }) {
  const [newSemester, setNewSemester] = useState({ name: '', deadline: '' });
  const [daysRemaining, setDaysRemaining] = useState(null);
  const [milestonesChecklist, setMilestonesChecklist] = useState([
    { id: 'm1', label: 'Proposal Submission & Team Layout Binding', checked: true, phase: 'Phase 1' },
    { id: 'm2', label: 'Mid-Term Progress Code Review Walkthrough', checked: true, phase: 'Phase 2' },
    { id: 'm3', label: 'Peer Evaluation Matrix Disparity Auditing', checked: false, phase: 'Phase 3' },
    { id: 'm4', label: 'Rubric Transcript Creation & Viva Sign-Off', checked: false, phase: 'Phase 4' },
  ]);

  const handleAddSemester = (e) => {
    e.preventDefault();
    if (!newSemester.name || !newSemester.deadline) return;
    setSemesters([...semesters, { name: newSemester.name, deadline: newSemester.deadline }]);
    setNewSemester({ name: '', deadline: '' });
  };

  const handleRemoveSemester = (name) => {
    setSemesters(semesters.filter((s) => s.name !== name));
  };

  const handleToggleMilestone = (id) => {
    setMilestonesChecklist(milestonesChecklist.map(mil => 
      mil.id === id ? { ...mil, checked: !mil.checked } : mil
    ));
  };

  useEffect(() => {
    if (semesters.length === 0) {
      setDaysRemaining(null);
      return;
    }
    const today = new Date();
    let closestDiff = Infinity;
    semesters.forEach(s => {
      const diffTime = new Date(s.deadline).getTime() - today.getTime();
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
      if (diffDays > 0 && diffDays < closestDiff) closestDiff = diffDays;
    });
    setDaysRemaining(closestDiff === Infinity ? null : closestDiff);
  }, [semesters]);

  return (
    <div className="space-y-6 text-left animate-fade-in-up font-sans">
      <div>
        <h3 className="font-extrabold text-slate-900 text-lg uppercase tracking-wider">Academic Timeline Control Room</h3>
        <p className="text-xs text-slate-500 mt-1">Define final project submission dates and quality gates.</p>
        <div className="h-0.5 w-12 bg-cyan-500 mt-3"></div>
      </div>

      {daysRemaining !== null && (
        <div className="bg-[#1e2e3d] text-white p-5 rounded-3xl flex flex-col md:flex-row items-center justify-between gap-4 border border-[#16222d] shadow-sm animate-pulse-slow">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 bg-[#00b4d8]/10 text-[#00b4d8] rounded-xl flex items-center justify-center border border-[#00b4d8]/20">
              <Clock className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs font-black uppercase tracking-widest text-[#00b4d8]">Department Deadline Warning</p>
              <h4 className="text-sm font-bold mt-1 text-slate-200">Closest active semester submission countdown is live.</h4>
            </div>
          </div>
          <div className="text-center md:text-right shrink-0">
            <span className="text-2xl font-black text-[#00b4d8]">{daysRemaining} Days</span>
            <p className="text-[10px] text-slate-400 font-extrabold uppercase mt-0.5">Remaining for Viva</p>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-5 bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-6 self-start">
          <h4 className="font-extrabold text-slate-900 text-xs uppercase tracking-widest">Register Semester Plan</h4>
          <form onSubmit={handleAddSemester} className="space-y-4">
            <div>
              <label className="text-xs font-semibold text-slate-600 block mb-1">Semester Name</label>
              <input
                type="text"
                placeholder="Spring 2026"
                value={newSemester.name}
                onChange={(e) => setNewSemester({ ...newSemester, name: e.target.value })}
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold focus:outline-none focus:border-[#00b4d8]"
                required
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-slate-600 block mb-1">Submission Deadline</label>
              <input
                type="date"
                value={newSemester.deadline}
                onChange={(e) => setNewSemester({ ...newSemester, deadline: e.target.value })}
                className="w-full px-4 py-3 bg-slate-50 border border-slate-100 rounded-xl text-xs font-bold focus:outline-none"
                required
              />
            </div>
            <button
              type="submit"
              className="w-full bg-[#00b4d8] text-white font-extrabold py-3.5 rounded-xl transition shadow-md text-xs uppercase cursor-pointer"
            >
              <Plus className="h-4 w-4 inline mr-1" /> Save Configuration
            </button>
          </form>
        </div>

        <div className="lg:col-span-7 bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-5">
          <div className="flex justify-between items-center pb-2 border-b border-slate-100">
            <h4 className="font-extrabold text-slate-900 text-xs uppercase tracking-widest">Mandatory assessment Gates</h4>
          </div>
          <div className="space-y-3">
            {milestonesChecklist.map((mils) => (
              <div 
                key={mils.id} 
                onClick={() => handleToggleMilestone(mils.id)}
                className={`p-3.5 rounded-2xl border transition flex items-start gap-3 cursor-pointer ${
                  mils.checked ? 'bg-slate-50 border-[#00b4d8]/40' : 'bg-white border-slate-100'
                }`}
              >
                <div className={`mt-0.5 shrink-0 ${mils.checked ? 'text-[#00b4d8]' : 'text-slate-300'}`}>
                  <CheckSquare className="h-4.5 w-4.5" />
                </div>
                <div>
                  <span className="text-[9px] bg-slate-100 text-slate-500 px-1.5 py-0.5 rounded font-black uppercase mr-2">{mils.phase}</span>
                  <span className={`text-xs font-semibold ${mils.checked ? 'text-slate-400 line-through' : 'text-slate-800'}`}>{mils.label}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-4">
        <h3 className="font-extrabold text-slate-900 text-xs uppercase tracking-widest">Active Semester Calendars</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {semesters.length === 0 ? (
            <p className="col-span-2 text-center py-4 text-xs text-slate-400 italic font-semibold">No active semesters.</p>
          ) : (
            semesters.map((sem, idx) => (
              <div key={idx} className="p-4 bg-slate-50/50 border border-slate-200 rounded-3xl flex justify-between items-center">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 bg-cyan-50 text-[#00b4d8] rounded-xl flex items-center justify-center shrink-0">
                    <Calendar className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="font-extrabold text-[#1e2e3d] text-sm">{sem.name}</h4>
                    <p className="text-[10px] text-slate-400 font-extrabold mt-0.5">Final Deadline</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xs bg-white border border-slate-200 text-[#1e2e3d] font-bold px-3 py-1 rounded-full">
                    {sem.deadline}
                  </span>
                  <button
                    onClick={() => handleRemoveSemester(sem.name)}
                    className="p-2 text-slate-400 hover:text-rose-600 rounded-xl hover:bg-rose-50 cursor-pointer"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}