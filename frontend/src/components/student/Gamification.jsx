import React, { useMemo } from 'react';
import { Trophy, Award, Lock, Zap, Code, ShieldCheck } from 'lucide-react';

export default function Gamification({ user, worklogs }) {
  const approvedCount = useMemo(() => {
    return worklogs.filter((log) => log.studentId === user.loginID && log.status === 'approved').length;
  }, [worklogs, user.loginID]);

  const totalHrs = useMemo(() => {
    return worklogs
      .filter((log) => log.studentId === user.loginID && log.status === 'approved')
      .reduce((sum, log) => sum + Number(log.hoursSpent || 0), 0);
  }, [worklogs, user.loginID]);

  const rankings = [
    { rank: '#1', name: user.name, pts: 1250 + (totalHrs * 12), desc: 'Lead Developer / Core Engineer', isSelf: true },
    { rank: '#2', name: 'Wasil Khan', pts: 1100, desc: 'QA Engineer', isSelf: false },
    { rank: '#3', name: 'Alishba Rehman', pts: 980, desc: 'System Architect', isSelf: false },
  ];

  const badges = [
    {
      title: 'Early Bird',
      description: 'Logged weekly timesheets consistently on time.',
      unlocked: approvedCount > 0,
      icon: Zap,
      color: 'bg-amber-100 text-amber-700 border-amber-200'
    },
    {
      title: 'Alpha Developer',
      description: 'Earned more than 15 hours of approved code logs.',
      unlocked: totalHrs >= 15,
      icon: Code,
      color: 'bg-cyan-100 text-cyan-700 border-cyan-200'
    },
    {
      title: 'Commit Master',
      description: 'Logged 35+ hours of verified project contributions.',
      unlocked: totalHrs >= 35,
      icon: ShieldCheck,
      color: 'bg-emerald-100 text-emerald-700 border-emerald-200'
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
      <div className="bg-white border border-slate-200/85 rounded-3xl p-6 shadow-sm space-y-5">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 bg-cyan-50 rounded-xl flex items-center justify-center text-cyan-600">
            <Trophy className="h-5 w-5" />
          </div>
          <div>
            <h3 className="font-extrabold text-slate-900 text-sm uppercase tracking-wider">Group Leaderboard</h3>
            <p className="text-xs text-slate-500">Ranking sorted by weekly task completion and peer review credits.</p>
          </div>
        </div>
        <div className="h-0.5 w-12 bg-cyan-500 mt-1"></div>

        <div className="space-y-3 pt-2">
          {rankings.map((item, idx) => (
            <div
              key={idx}
              className={`flex items-center justify-between p-4 rounded-2xl border transition-all duration-300 ${
                item.isSelf
                  ? 'bg-cyan-50/70 border-cyan-200 shadow-sm'
                  : 'bg-slate-50/50 border-slate-100 hover:bg-slate-50'
              }`}
            >
              <div className="flex items-center gap-3">
                <div
                  className={`h-7 w-7 rounded-full flex items-center justify-center text-xs font-black shrink-0 ${
                    item.isSelf ? 'bg-cyan-600 text-white shadow' : 'bg-slate-200 text-slate-700'
                  }`}
                >
                  {item.rank}
                </div>
                <div>
                  <h4 className="font-extrabold text-slate-900 text-xs flex items-center gap-1.5">
                    {item.name} {item.isSelf && <span className="text-[9px] uppercase bg-cyan-100 text-cyan-700 px-2 py-0.5 rounded-full font-black">You</span>}
                  </h4>
                  <p className="text-[10px] text-slate-400 font-bold mt-0.5">{item.desc}</p>
                </div>
              </div>

              <span className={`text-xs font-black ${item.isSelf ? 'text-cyan-700' : 'text-slate-500'}`}>
                {item.pts} pts
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-white border border-slate-200/85 rounded-3xl p-6 shadow-sm space-y-5">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 bg-cyan-50 rounded-xl flex items-center justify-center text-cyan-600">
            <Award className="h-5 w-5" />
          </div>
          <div>
            <h3 className="font-extrabold text-slate-900 text-sm uppercase tracking-wider">Academic Badge Milestones</h3>
            <p className="text-xs text-slate-500">Milestone achievements granted based on supervisor timesheet audits.</p>
          </div>
        </div>
        <div className="h-0.5 w-12 bg-cyan-500 mt-1"></div>

        <div className="grid grid-cols-1 gap-3 pt-2">
          {badges.map((b, idx) => {
            const IconComponent = b.icon;
            return (
              <div
                key={idx}
                className={`flex items-center gap-3.5 p-4 rounded-2xl border transition ${
                  b.unlocked
                    ? 'bg-slate-50/70 border-slate-200/85'
                    : 'bg-slate-50/25 border-dashed border-slate-200 opacity-60'
                }`}
              >
                <div
                  className={`h-11 w-11 rounded-2xl border flex items-center justify-center shrink-0 shadow-sm ${
                    b.unlocked ? b.color : 'bg-slate-100 text-slate-400 border-slate-200'
                  }`}
                >
                  {b.unlocked ? (
                    <IconComponent className="h-5.5 w-5.5 stroke-[2.3]" />
                  ) : (
                    <Lock className="h-4.5 w-4.5 text-slate-400" />
                  )}
                </div>
                <div>
                  <h4 className={`font-extrabold text-xs flex items-center gap-1.5 ${b.unlocked ? 'text-slate-900' : 'text-slate-400'}`}>
                    {b.title}
                    {b.unlocked ? (
                      <span className="text-[8px] bg-emerald-50 text-emerald-800 border border-emerald-100 font-extrabold px-1.5 py-0.5 rounded-full uppercase tracking-wider">
                        Earned
                      </span>
                    ) : (
                      <span className="text-[8px] bg-slate-100 text-slate-500 border border-slate-200 font-extrabold px-1.5 py-0.5 rounded-full uppercase tracking-wider">
                        Locked
                      </span>
                    )}
                  </h4>
                  <p className="text-[10px] text-slate-400 font-bold mt-1 leading-normal">{b.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}