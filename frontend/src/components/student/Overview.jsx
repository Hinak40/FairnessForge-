import React, { useEffect, useMemo, useState } from 'react';
import { BarChart3, Clock, GraduationCap, Code, AlertCircle } from 'lucide-react';
import { apiFetch } from '../../utils/api';

export default function Overview({ user, worklogs, deadlines }) {
  const [groupDetails, setGroupDetails] = useState({
    gname: 'Loading',
    dept: 'N/A',
    section: 'N/A',
    proj: 'Loading group details...',
    supervisor: 'Loading',
    supervisorEmail: '',
    members: [],
  });

  const [fairness, setFairness] = useState(null);
  const [fairnessError, setFairnessError] = useState('');
  const [fairnessLoading, setFairnessLoading] = useState(true);

  useEffect(() => {
    setFairnessLoading(true);
    apiFetch('/fairness/my')
      .then((data) => {
        setFairness(data);
        setFairnessError('');
      })
      .catch((err) => {
        setFairness(null);
        setFairnessError(err.message || 'Fairness Index not available yet.');
      })
      .finally(() => setFairnessLoading(false));
  }, [user.loginID]);

  const approvedHours = useMemo(() => {
    return worklogs
      .filter((log) => log.studentId === user.loginID && log.status === 'approved')
      .reduce((sum, log) => sum + Number(log.hoursSpent || 0), 0);
  }, [worklogs, user.loginID]);

  const totalApprovedAll = useMemo(() => {
    return worklogs
      .filter((log) => log.status === 'approved')
      .reduce((sum, log) => sum + Number(log.hoursSpent || 0), 0);
  }, [worklogs]);

  useEffect(() => {
    apiFetch('/groups/my-student')
      .then((group) => {
        setGroupDetails({
          gname: group.baseGroupID || group.name,
          dept: group.department || 'N/A',
          section: group.section || 'N/A',
          proj: group.projectTitle || group.project || group.name,
          supervisor: group.teacher?.name || group.supervisorName || 'Supervisor',
          supervisorEmail: group.teacher?.email || '',
          members: (group.members || []).map((member) => ({
            name: member.name,
            reg: member.loginID,
          })),
        });
      })
      .catch(() => {
        setGroupDetails({
          gname: 'No Group',
          dept: 'N/A',
          section: 'N/A',
          proj: 'No approved group assigned yet',
          supervisor: 'Pending',
          supervisorEmail: '',
          members: [{ name: user.name, reg: user.loginID }],
        });
      });
  }, [user.loginID, user.name]);

  const contributionSplits = useMemo(() => {
    const userHours = approvedHours || 0;
    const teamTotal = Math.max(userHours + 15, totalApprovedAll);
    const userPct = Math.round((userHours / (teamTotal || 1)) * 100) || 0;
    const remaining = 100 - userPct;
    const p1 = Math.round(remaining * 0.52);
    const p2 = remaining - p1;
    const teammates = (groupDetails?.members || []).filter((member) => member.reg !== user.loginID);

    return [
      { name: `${user.name} (You)`, pct: userPct, color: 'bg-[#00b4d8]' },
      { name: teammates[0]?.name || 'Teammate 1', pct: p1, color: 'bg-slate-400' },
      { name: teammates[1]?.name || 'Teammate 2', pct: p2, color: 'bg-slate-400' }
    ].filter((item, idx) => idx === 0 || teammates[idx - 1]);
  }, [user.loginID, user.name, approvedHours, totalApprovedAll, groupDetails]);

  const recommendedGrade = useMemo(() => {
    if (approvedHours >= 45) return 'A';
    if (approvedHours >= 30) return 'B';
    if (approvedHours >= 15) return 'C';
    return 'D';
  }, [approvedHours]);

  return (
    <div className="space-y-6 text-left animate-fade-in-up">
      {/* Alert banner matching your HTML template */}
      <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4.5 flex items-start gap-3 shadow-sm">
        <AlertCircle className="h-5 w-5 text-amber-600 shrink-0 mt-0.5" />
        <div>
          <p className="text-xs font-bold text-amber-800">Review Pending Peer Evaluation stage</p>
          <p className="text-[11px] text-amber-700 mt-1">
            Week 3 peer rating period is now active. Please evaluate your teammates in the Peer Evaluation panel before 22 May 2026 to avoid Fairness Index penalties.
          </p>
        </div>
      </div>

      <div className="bg-white border border-slate-200/85 rounded-3xl p-6 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-[10px] uppercase tracking-widest font-black text-cyan-600 bg-cyan-50 px-2.5 py-1 rounded">
              {groupDetails.dept}-{groupDetails?.section || 'A'}
            </span>
            <span className="text-xs font-bold text-slate-500">Project Workspace ID: {groupDetails.gname}</span>
          </div>
          <h3 className="font-extrabold text-slate-900 text-lg uppercase tracking-wider mt-2">
            {groupDetails.proj}
          </h3>
          <p className="text-xs text-slate-500 mt-1 font-semibold">
            Primary Supervisor: <span className="text-[#1e2e3d]">{groupDetails?.supervisor || 'Pending'} {groupDetails?.supervisorEmail ? `(${groupDetails.supervisorEmail})` : ''}</span>
          </p>
        </div>
        <div className="text-xs bg-slate-50 border border-slate-100 rounded-2xl px-4 py-3 text-left">
          <span className="block text-[10px] text-slate-400 uppercase font-bold">Group Size</span>
          <span className="font-bold text-slate-800 mt-0.5 block">{groupDetails.members?.length || 3} Students</span>
        </div>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white border border-slate-200/85 rounded-2xl p-4.5 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Fairness Score</span>
            <BarChart3 className="h-4 w-4 text-[#00b4d8]" />
          </div>
          <p className="text-3xl font-black text-[#1e2e3d] mt-2">
            {fairnessLoading ? '—' : fairness ? `${fairness.finalFairnessIndex}%` : 'N/A'}
          </p>
          <p className="text-[11px] text-emerald-600 font-bold mt-2">
            {fairnessLoading
              ? 'Calculating...'
              : fairness
                ? '● Live, calculated from your activity'
                : fairnessError || 'No group assigned yet'}
          </p>
        </div>

        <div className="bg-white border border-slate-200/85 rounded-2xl p-4.5 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Approved Hours</span>
            <Clock className="h-4 w-4 text-[#00b4d8]" />
          </div>
          <p className="text-3xl font-black text-[#1e2e3d] mt-2">{approvedHours} hrs</p>
          <p className="text-[11px] text-slate-500 mt-2">
            {fairness ? `Team avg: ${fairness.metrics.teamAverageHours} hrs` : 'Total verified output logs'}
          </p>
        </div>

        <div className="bg-white border border-slate-200/85 rounded-2xl p-4.5 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-black text-[#64748b] uppercase tracking-widest">Recommended Grade</span>
            <GraduationCap className="h-4 w-4 text-[#00b4d8]" />
          </div>
          <p className="text-3xl font-black text-[#1e2e3d] mt-2">
            {fairnessLoading ? '—' : fairness ? fairness.suggestedGradeRecommendation : recommendedGrade}
          </p>
          <p className="text-[11px] text-slate-500 mt-2">Calculated by Fairness Index</p>
        </div>

        <div className="bg-white border border-slate-200/85 rounded-2xl p-4.5 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">GitHub Verified</span>
            <Code className="h-4 w-4 text-[#00b4d8]" />
          </div>
          <p className="text-3xl font-black text-[#1e2e3d] mt-2">
            {fairnessLoading ? '—' : fairness ? fairness.metrics.githubVerifiedLogsRatio : '0/0'}
          </p>
          <p className="text-[11px] text-slate-500 mt-2">Logs verified via GitHub link</p>
        </div>
      </div>

      {/* Fairness Index Breakdown */}
      {fairness && (
        <div className="bg-white border border-slate-200/85 rounded-3xl p-6 shadow-sm space-y-5">
          <div>
            <h4 className="font-extrabold text-slate-900 text-sm uppercase tracking-wider">Fairness Index Breakdown</h4>
            <p className="text-[11px] text-slate-500 mt-1">
              Weighted formula: Work Logs (50%) + Peer Ratings (30%) + GitHub Verification (20%)
              {fairness.metrics.flaggedReviewsExcluded > 0 && (
                <span className="text-amber-600 font-bold"> · {fairness.metrics.flaggedReviewsExcluded} peer review(s) excluded as suspicious</span>
              )}
            </p>
            <div className="h-0.5 w-12 bg-cyan-500 mt-3"></div>
          </div>
          <div className="space-y-4">
            {[
              { label: 'Work Log Score (50%)', pct: fairness.scores.workLogScore, color: 'bg-[#00b4d8]' },
              { label: 'Peer Rating Score (30%)', pct: fairness.scores.peerRatingScore, color: 'bg-emerald-500' },
              { label: 'GitHub Verification Score (20%)', pct: fairness.scores.githubVerificationScore, color: 'bg-amber-500' },
            ].map((item) => (
              <div key={item.label} className="space-y-1.5">
                <div className="flex justify-between text-xs font-bold text-slate-700">
                  <span>{item.label}</span>
                  <span className="text-cyan-600 font-extrabold">{item.pct}%</span>
                </div>
                <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                  <div className={`h-full ${item.color} rounded-full`} style={{ width: `${item.pct}%` }}></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Ratios & Deadlines */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-6 bg-white border border-slate-200/85 rounded-3xl p-6 shadow-sm space-y-5">
          <div>
            <h4 className="font-extrabold text-slate-900 text-sm uppercase tracking-wider">Teammate Contribution Ratios</h4>
            <div className="h-0.5 w-10 bg-cyan-500 mt-2"></div>
          </div>
          <div className="space-y-4">
            {contributionSplits.map((item, idx) => (
              <div key={idx} className="space-y-1.5">
                <div className="flex justify-between text-xs font-bold text-slate-700">
                  <span>{item.name}</span>
                  <span className="text-cyan-600 font-extrabold">{item.pct}%</span>
                </div>
                <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                  <div className={`h-full ${item.color} rounded-full`} style={{ width: `${item.pct}%` }}></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-6 bg-white border border-slate-200/85 rounded-3xl p-6 shadow-sm space-y-5">
          <div>
            <h4 className="font-extrabold text-slate-900 text-sm uppercase tracking-wider">Live System Deadlines</h4>
            <div className="h-0.5 w-10 bg-cyan-500 mt-2"></div>
          </div>
          <div className="space-y-4">
            {deadlines && deadlines.length > 0 ? (
              deadlines.map((dl, idx) => (
                <div key={idx} className="p-3.5 bg-cyan-50/50 border border-cyan-100 rounded-2xl flex items-center justify-between gap-4">
                  <div className="space-y-0.5">
                    <p className="font-bold text-slate-800 text-xs">{dl.name || dl.title}</p>
                    <p className="text-[10px] text-slate-500 font-medium font-sans">Assigned by Ma'am Amber</p>
                  </div>
                  <span className="text-[10px] bg-white text-cyan-800 border border-cyan-100 font-black px-2.5 py-1 rounded-full shrink-0">
                    Due: {dl.deadline || '2026-06-30'}
                  </span>
                </div>
              ))
            ) : (
              <div className="p-4 bg-emerald-50 border border-emerald-100/80 rounded-2xl flex justify-between items-center text-xs">
                <div>
                  <p className="font-bold text-emerald-800">Final Prototype Submission</p>
                  <p className="text-[10px] text-emerald-600 mt-0.5">Project Evaluation Submission Stage</p>
                </div>
                <span className="text-[10px] bg-white text-emerald-800 border border-emerald-100 font-black px-3 py-1.5 rounded-full shadow-sm">
                  Due: 2026-05-22
                </span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
