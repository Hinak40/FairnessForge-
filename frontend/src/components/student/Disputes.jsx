import React, { useState, useEffect, useCallback } from 'react';
import { Send, AlertTriangle, Loader } from 'lucide-react';
import DataTable from '../common/DataTable';
import { apiFetch } from '../../utils/api';

export default function Disputes({ user, success, error }) {
  const [appealReason, setAppealReason] = useState('');
  const [evidenceUrl, setEvidenceUrl] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [disputesList, setDisputesList] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadMyDisputes = useCallback(async () => {
    setLoading(true);
    try {
      const data = await apiFetch('/disputes/my');
      setDisputesList(Array.isArray(data) ? data : []);
    } catch (err) {
      // If no group assigned yet, show empty list gracefully
      setDisputesList([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { loadMyDisputes(); }, [loadMyDisputes]);

  const handleSubmitDispute = async (e) => {
    e.preventDefault();
    if (!appealReason.trim() || !evidenceUrl.trim()) {
      error('Please fill in the dispute description and provide an evidence link.');
      return;
    }
    setSubmitting(true);
    try {
      await apiFetch('/disputes', {
        method: 'POST',
        body: JSON.stringify({
          reason: appealReason.trim(),
          evidenceLinks: evidenceUrl.trim()
        })
      });
      setAppealReason('');
      setEvidenceUrl('');
      await loadMyDisputes();
      success('Dispute Appeal Registered! Escalated immediately to your supervisor and HOD audit desk.');
    } catch (err) {
      error(err.message || 'Failed to submit dispute. Make sure you are assigned to a group.');
    } finally {
      setSubmitting(false);
    }
  };

  const columns = [
    {
      key: 'reason',
      label: 'Grievance Subject',
      render: (value) => (
        <p className="font-bold text-slate-800 text-xs leading-relaxed max-w-sm">{value}</p>
      ),
    },
    {
      key: 'evidenceLinks',
      label: 'Evidence Link',
      render: (value) => (
        <span className="font-mono text-[11px] text-[#00b4d8] select-all block break-words">
          {value || 'None supplied'}
        </span>
      ),
    },
    {
      key: 'status',
      label: 'Arbitration Status',
      render: (value) => (
        <span className={`text-[9.5px] font-black px-3 py-1.5 rounded-full uppercase tracking-wider border ${
          value === 'resolved'
            ? 'bg-emerald-50 text-emerald-800 border-emerald-100'
            : value === 'under_review'
              ? 'bg-amber-50 text-amber-800 border-amber-100'
              : 'bg-rose-50 text-rose-800 border-rose-100'
        }`}>
          {value === 'open' ? 'Escalated to supervisor' : value.replace('_', ' ')}
        </span>
      ),
    },
    {
      key: 'resolutionComments',
      label: 'Resolution Note',
      render: (value) => (
        <p className="text-[11px] text-slate-500 italic max-w-xs">
          {value || '—'}
        </p>
      ),
    },
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start animate-fade-in-up">
      <div className="lg:col-span-5 bg-white border border-slate-200/85 rounded-3xl p-6 shadow-sm space-y-5">
        <div>
          <h3 className="font-extrabold text-slate-900 text-sm uppercase tracking-wider">Raise a Dispute</h3>
          <p className="text-xs text-slate-500 mt-1">Escalate grading, peer mark imbalances, or task credits to the HOD.</p>
          <div className="h-0.5 w-12 bg-cyan-500 mt-3"></div>
        </div>

        <form onSubmit={handleSubmitDispute} className="space-y-4">
          <div className="space-y-1">
            <label className="text-[10px] uppercase font-black tracking-widest text-[#64748b] block">Grievance / Appeal Reason</label>
            <textarea
              placeholder="e.g. Peer ratings do not reflect my 75% commit contributions..."
              value={appealReason}
              onChange={e => setAppealReason(e.target.value)}
              rows={4}
              className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold focus:outline-none focus:border-cyan-500 text-slate-800 leading-normal resize-none"
              required
            />
          </div>
          <div className="space-y-1">
            <label className="text-[10px] uppercase font-black tracking-widest text-[#64748b] block">Supporting Repository / Evidence URL</label>
            <input
              type="text"
              placeholder="e.g. github.com/fyp-commit-proofs"
              value={evidenceUrl}
              onChange={e => setEvidenceUrl(e.target.value)}
              className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold focus:outline-none focus:border-cyan-500"
              required
            />
          </div>
          <button
            type="submit"
            disabled={submitting}
            className="w-full bg-[#1e2e3d] hover:bg-slate-800 disabled:opacity-60 text-[#00b4d8] font-black py-4 rounded-xl transition shadow-md text-xs uppercase cursor-pointer flex items-center justify-center gap-1.5"
          >
            {submitting
              ? <Loader className="h-4 w-4 animate-spin" />
              : <Send className="h-4 w-4" />}
            {submitting ? 'Submitting...' : 'Submit Appeal To HOD'}
          </button>
        </form>
      </div>

      <div className="lg:col-span-7 bg-white border border-slate-200/85 rounded-3xl p-6 shadow-sm space-y-5">
        <div>
          <h3 className="font-extrabold text-slate-900 text-sm uppercase tracking-wider">
            My Dispute History ({loading ? '...' : disputesList.length})
          </h3>
          <p className="text-xs text-slate-500 mt-1">Review active hearing transcripts and arbitration resolutions of your filed appeals.</p>
          <div className="h-0.5 w-12 bg-cyan-500 mt-3"></div>
        </div>

        {loading ? (
          <div className="flex items-center justify-center py-12 text-slate-400 gap-2">
            <Loader className="h-5 w-5 animate-spin text-cyan-500" />
            <span className="text-xs font-semibold">Loading disputes...</span>
          </div>
        ) : disputesList.length === 0 ? (
          <div className="py-12 text-center bg-slate-50/50 rounded-2xl border border-dashed border-slate-200 text-slate-400 font-semibold text-xs flex flex-col gap-2 items-center justify-center">
            <AlertTriangle className="h-6 w-6 text-slate-300" />
            No active escalated disputes or grievance cases are registered by you.
          </div>
        ) : (
          <DataTable
            columns={columns}
            data={disputesList}
            searchableFields={['reason', 'evidenceLinks', 'status']}
            itemsPerPage={4}
          />
        )}
      </div>
    </div>
  );
}
