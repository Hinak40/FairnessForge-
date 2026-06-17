import React, { useState } from 'react';
import { Plus, Trash2, CheckCircle, Clock } from 'lucide-react';
import DataTable from '../common/DataTable';
import { apiFetch } from '../../utils/api';

export default function WorkLogs({ user, worklogs, setWorklogs, reloadWorklogs, success, error }) {
  const [taskTitle, setTaskTitle] = useState('');
  const [weekNum, setWeekNum] = useState(3);
  const [hoursSpent, setHoursSpent] = useState(6);
  const [githubLink, setGithubLink] = useState('');
  const [description, setDescription] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!taskTitle.trim()) {
      error('Please write a task description.');
      return;
    }

    try {
      await apiFetch('/worklogs', {
        method: 'POST',
        body: JSON.stringify({
          taskTitle: taskTitle.trim(),
          weekNumber: Number(weekNum),
          hoursSpent: Number(hoursSpent),
          evidenceLink: githubLink.trim() || 'https://github.com/fyp-fairnessforge',
          description: description.trim() || 'Configured project milestone contribution.',
        }),
      });

      await reloadWorklogs?.();

      // Reset fields
      setTaskTitle('');
      setGithubLink('');
      setDescription('');
      success('Contribution worklog logged! Pending supervisor approval.');
    } catch (err) {
      error(err.message || 'Unable to submit worklog.');
    }
  };

  const handleRemoveLog = (id) => {
    const updated = worklogs.filter((log) => log._id !== id);
    setWorklogs(updated);
    success('Worklog removed from this view. Database delete endpoint is not enabled yet.');
  };

  const myLogs = worklogs.filter((log) => log.studentId === user.loginID);

  const columns = [
    {
      key: 'taskDescription',
      label: 'Contribution Task Description',
      render: (value, log) => (
        <div className="space-y-1 text-left">
          <p className="font-extrabold text-slate-800 text-sm leading-tight">{value}</p>
          <span className="text-[10px] font-mono text-slate-400 block break-words">Evidence: {log.evidenceLinks || 'N/A'}</span>
        </div>
      ),
    },
    {
      key: 'weekNo',
      label: 'Week',
      render: (val) => (
        <span className="bg-slate-100 text-slate-800 font-bold px-2.5 py-1.5 rounded-xl text-xs">
          Wk {val || 3}
        </span>
      ),
    },
    {
      key: 'hoursSpent',
      label: 'Duration',
      render: (val) => (
        <span className="font-extrabold text-slate-900 flex items-center gap-1">
          <Clock className="h-3 w-3 text-slate-400" /> {val} hrs
        </span>
      ),
    },
    {
      key: 'status',
      label: 'Status',
      render: (value) => (
        <span
          className={`text-[9.5px] font-black px-3 py-1.5 rounded-full uppercase tracking-wider border ${
            value === 'approved'
              ? 'bg-emerald-50 text-emerald-800 border-emerald-100'
              : value === 'rejected'
                ? 'bg-rose-50 text-rose-800 border-rose-100'
                : 'bg-amber-50 text-amber-800 border-amber-100'
          }`}
        >
          {value}
        </span>
      ),
    },
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start animate-fade-in-up">
      <div className="lg:col-span-5 bg-white border border-slate-200/85 rounded-3xl p-6 shadow-sm space-y-5">
        <div>
          <h3 className="font-extrabold text-[#111a22] text-sm uppercase tracking-wider">Log a Contribution</h3>
          <p className="text-xs text-slate-500 mt-1">Formulate weekly deliverables completed for COMSATS FYP audit.</p>
          <div className="h-0.5 w-12 bg-cyan-500 mt-3"></div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1">
            <label className="text-[10px] uppercase font-black tracking-widest text-[#64748b] block">Task Title</label>
            <input
              type="text"
              placeholder="e.g. Integrated responsive frontend panels"
              value={taskTitle}
              onChange={(e) => setTaskTitle(e.target.value)}
              className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold focus:outline-none focus:border-cyan-500"
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-[10px] uppercase font-black tracking-widest text-[#64748b] block">Week No.</label>
              <input
                type="number"
                min={1}
                max={20}
                value={weekNum}
                onChange={(e) => setWeekNum(Math.max(1, parseInt(e.target.value, 10)) || 3)}
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold focus:outline-none focus:border-cyan-500"
                required
              />
            </div>
            <div className="space-y-1">
              <label className="text-[10px] uppercase font-black tracking-widest text-[#64748b] block">Hours</label>
              <input
                type="number"
                min={1}
                max={40}
                value={hoursSpent}
                onChange={(e) => setHoursSpent(Math.max(1, parseInt(e.target.value, 10)) || 6)}
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold focus:outline-none focus:border-cyan-500"
                required
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-[10px] uppercase font-black tracking-widest text-[#64748b] block">GitHub Link / Evidence</label>
            <input
              type="text"
              placeholder="https://github.com/fyp-group/commits"
              value={githubLink}
              onChange={(e) => setGithubLink(e.target.value)}
              className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold focus:outline-none focus:border-cyan-500"
            />
          </div>

          <div className="space-y-1">
            <label className="text-[10px] uppercase font-black tracking-widest text-[#64748b] block">Detailed Description</label>
            <textarea
              placeholder="Write short retrospective notes..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={3}
              className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold focus:outline-none focus:border-cyan-500 resize-none"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-[#1e2e3d] hover:bg-slate-800 text-[#00b4d8] font-black py-4 rounded-xl transition shadow-md text-xs uppercase cursor-pointer"
          >
            ✓ Save Contribution
          </button>
        </form>
      </div>

      <div className="lg:col-span-7 bg-white border border-slate-200/85 rounded-3xl p-6 shadow-sm space-y-5">
        <div>
          <h3 className="font-extrabold text-[#111a22] text-sm uppercase tracking-wider">My Submissions ({myLogs.length})</h3>
          <p className="text-xs text-slate-500 mt-1">Review validation and status tracking sheets of your logged work.</p>
          <div className="h-0.5 w-12 bg-cyan-500 mt-3"></div>
        </div>

        <DataTable
          columns={columns}
          data={myLogs}
          searchableFields={['taskDescription', 'evidenceLinks', 'status']}
          itemsPerPage={5}
          rowActions={(log) =>
            log.status === 'pending' ? (
              <button
                onClick={() => handleRemoveLog(log._id)}
                className="p-2 bg-rose-50 border border-rose-100 rounded-xl text-rose-600 hover:bg-rose-100 transition cursor-pointer"
                title="Delete submission"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            ) : (
              <CheckCircle className="h-5 w-5 text-emerald-500" />
            )
          }
        />
      </div>
    </div>
  );
}
