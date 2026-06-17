import React, { useState } from 'react';
import { ExternalLink, ShieldAlert, Check, X, Scale, FileText, GitPullRequest } from 'lucide-react';
import DataTable from '../common/DataTable';

export default function DirectAppeals({ escalatedDisputes, handleResolveDisputeByHOD, loading = false }) {
  const [selectedAppeal, setSelectedAppeal] = useState(null);
  const [decreeNote, setDecreeNote] = useState('');
  const [overrideScore, setOverrideScore] = useState(85);

  const columns = [
    {
      key: 'reason',
      label: 'Appeal Subject & Description',
      render: (value) => (
        <div className="max-w-xs md:max-w-md">
          <p className="font-bold text-slate-800 text-xs leading-relaxed">{value}</p>
        </div>
      ),
    },
    {
      key: 'raisedBy.name',
      label: 'Grievant Student',
      render: (_, appeal) => (
        <div>
          <p className="font-bold text-slate-900 text-sm">{appeal.raisedBy?.name || 'Unknown'}</p>
          <span className="font-mono text-[10px] text-slate-500 font-extrabold block">
            ID: {appeal.raisedBy?.loginID || 'N/A'}
          </span>
        </div>
      ),
    },
    {
      key: 'evidenceLinks',
      label: 'Evidence Repository',
      render: (value) => {
        if (!value) return <span className="text-xs text-slate-400 italic">No repo evidence</span>;
        return (
          <a
            href={value.startsWith('http') ? value : `https://${value}`}
            target="_blank"
            rel="noreferrer"
            className="text-cyan-600 hover:text-cyan-700 font-bold underline flex items-center gap-1 text-[11px]"
          >
            Link <ExternalLink className="h-3 w-3 inline" />
          </a>
        );
      },
    },
    {
      key: 'status',
      label: 'Status',
      render: (value) => (
        <span className={`text-[9px] font-black px-2.5 py-1 rounded-full uppercase ${
          value === 'resolved' ? 'bg-emerald-50 text-emerald-800 border-emerald-100' : 'bg-rose-50 text-rose-800 border-rose-100'
        }`}>
          {value}
        </span>
      ),
    },
  ];

  const handleOpenAudit = (appeal) => {
    setSelectedAppeal(appeal);
    setDecreeNote(`HOD Audit: Resolved for ${appeal.raisedBy?.name || 'student'}, contribution score adjusted as per verified logs.`);
  };

  const handleSettleArbitration = (decisionType) => {
    if (!selectedAppeal) return;
    const finalDecisionText = decisionType === 'restore' 
      ? `Appeal Approved - Overridden score to ${overrideScore}% by HOD Alexander J. Decree: "${decreeNote}"`
      : `Appeal Dismissed - Supervisor Evaluation Upheld. Reason: "${decreeNote}"`;

    handleResolveDisputeByHOD(selectedAppeal._id, finalDecisionText);
    setSelectedAppeal(null);
  };

  return (
    <div className="space-y-6 text-left animate-fade-in-up font-sans">
      <div>
        <h3 className="font-extrabold text-slate-900 text-lg uppercase tracking-wider">Direct Student Appeals Grid</h3>
        <p className="text-xs text-slate-500 mt-1">Direct escalation desk for students requesting HOD intervention.</p>
        <div className="h-0.5 w-12 bg-cyan-500 mt-3"></div>
      </div>

      {selectedAppeal ? (
        <div className="bg-white border-2 border-[#00b4d8] rounded-3xl p-6 space-y-6 shadow-lg relative">
          <div className="absolute top-0 right-0 bg-[#00b4d8]/10 text-[#00b4d8] font-black text-[9px] uppercase tracking-widest px-4 py-2.5 rounded-bl-2xl">
            Active Arbitration Case
          </div>

          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-xl bg-cyan-50 text-[#00b4d8] flex items-center justify-center">
              <Scale className="h-5 w-5" />
            </div>
            <div>
              <h4 className="font-extrabold text-[#1e2e3d] text-sm uppercase">Independent Hearing & Audit</h4>
              <p className="text-xs text-slate-500">Case Ref: {selectedAppeal._id} • Student: {selectedAppeal.raisedBy?.name}</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-slate-50 p-5 rounded-2xl border border-slate-100">
            <div className="space-y-3">
              <h5 className="text-[10px] uppercase font-black text-[#64748b] flex items-center gap-1.5">
                <FileText className="h-3.5 w-3.5 text-[#00b4d8]" /> Grievance Report
              </h5>
              <p className="text-xs text-slate-700 italic leading-relaxed">"{selectedAppeal.reason}"</p>
            </div>

            <div className="space-y-3 border-t md:border-t-0 md:border-l border-slate-200 md:pl-6">
              <h5 className="text-[10px] uppercase font-black text-[#64748b] flex items-center gap-1.5">
                <GitPullRequest className="h-3.5 w-3.5 text-[#00b4d8]" /> Repository Code Metrics
              </h5>
              <div className="space-y-2 text-xs">
                <div className="flex justify-between font-bold text-slate-600">
                  <span>Weekly Commit Index:</span>
                  <span className="text-emerald-600 font-extrabold">94 / 100</span>
                </div>
                <div className="flex justify-between font-bold text-slate-600">
                  <span>Worklog Consistency Rate:</span>
                  <span className="text-cyan-600 font-extrabold">100% Submission</span>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <label className="text-[10px] uppercase font-black text-slate-500 block mb-1">Official Resolution Decree Note</label>
              <textarea
                value={decreeNote}
                onChange={(e) => setDecreeNote(e.target.value)}
                placeholder="Write official resolution details..."
                rows={3}
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold focus:outline-none focus:border-[#00b4d8]"
                required
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-center">
              <div>
                <label className="text-[10px] uppercase font-black text-slate-500 block mb-1">Adjust Grievant Code score</label>
                <div className="flex items-center gap-2">
                  <input
                    type="number"
                    min="50"
                    max="100"
                    value={overrideScore}
                    onChange={(e) => setOverrideScore(Math.min(100, Math.max(0, parseInt(e.target.value, 10) || 0)))}
                    className="w-20 px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs font-black focus:outline-none focus:border-[#00b4d8]"
                  />
                  <span className="text-xs text-slate-500 font-semibold">% marks</span>
                </div>
              </div>

              <div className="md:col-span-2 flex gap-2 justify-end pt-3">
                <button
                  type="button"
                  onClick={() => setSelectedAppeal(null)}
                  className="px-4 py-3 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-bold uppercase cursor-pointer"
                >
                  Cancel Hearing
                </button>
                <button
                  type="button"
                  onClick={() => handleSettleArbitration('dismiss')}
                  className="px-4 py-3 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-bold uppercase flex items-center gap-1 cursor-pointer"
                >
                  <X className="h-3.5 w-3.5" /> Dismiss Appeal
                </button>
                <button
                  type="button"
                  onClick={() => handleSettleArbitration('restore')}
                  className="px-4.5 py-3 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-black uppercase flex items-center gap-1 cursor-pointer"
                >
                  <Check className="h-3.5 w-3.5" /> Override Score
                </button>
              </div>
            </div>
          </div>
        </div>
      ) : loading ? (
        <div className="text-center py-12 bg-white border border-slate-200 rounded-3xl p-6 flex flex-col items-center justify-center gap-2">
          <p className="text-sm font-semibold text-slate-400">Loading disputes...</p>
        </div>
      ) : escalatedDisputes.length === 0 ? (
        <div className="text-center py-12 bg-white border border-slate-200 rounded-3xl p-6 flex flex-col items-center justify-center gap-2">
          <ShieldAlert className="h-8 w-8 text-slate-300" />
          <p className="text-sm font-semibold text-slate-500">No active escalated disputes found in this department.</p>
        </div>
      ) : (
        <>

          <DataTable
            columns={columns}
            data={escalatedDisputes}
            searchableFields={['reason', 'raisedBy.name', 'raisedBy.loginID', 'status']}
            itemsPerPage={5}
            rowActions={(appeal) => (
              <div className="flex gap-2 justify-end min-w-[200px]">
                <button
                  onClick={() => handleOpenAudit(appeal)}
                  className="bg-[#1e2e3d] hover:bg-slate-800 text-white text-xs font-black px-4 py-2.5 rounded-xl transition cursor-pointer flex items-center gap-1"
                >
                  <Scale className="h-3.5 w-3.5 text-cyan-400 mr-1" /> Audit case
                </button>
              </div>
            )}
          />
        </>
      )}
    </div>
  );
}