import React, { useState, useEffect, useCallback } from 'react';
import { Check, Award, AlertCircle, Loader } from 'lucide-react';
import { apiFetch } from '../../utils/api';

const CURRENT_WEEK = Math.ceil((new Date() - new Date(new Date().getFullYear(), 0, 1)) / (7 * 24 * 60 * 60 * 1000));

export default function PeerRating({ user, success, error }) {
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState({});
  const [teammates, setTeammates] = useState([]);
  const [groupId, setGroupId] = useState(null);
  const [fetchError, setFetchError] = useState('');
  const [week, setWeek] = useState(CURRENT_WEEK);

  const [scores, setScores] = useState({});

  const loadTeammates = useCallback(async (w) => {
    setLoading(true);
    setFetchError('');
    try {
      const data = await apiFetch(`/evaluations/my-teammates?week=${w}`);
      setGroupId(data.groupId);
      setTeammates(data.teammates);
      // Init scores for each teammate not yet rated
      const init = {};
      data.teammates.forEach(m => {
        if (!m.alreadyRatedThisWeek) {
          init[m._id] = { comm: 7, quality: 7, contrib: 7, comment: '' };
        }
      });
      setScores(init);
    } catch (err) {
      setFetchError(err.message || 'Failed to load teammates.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { loadTeammates(week); }, [week, loadTeammates]);

  const handleScoreChange = (memberId, field, val) => {
    setScores(prev => ({ ...prev, [memberId]: { ...prev[memberId], [field]: val } }));
  };

  const handleSubmit = async (memberId, memberName) => {
    const s = scores[memberId];
    if (!s || !s.comment.trim()) {
      error(`Please write feedback for ${memberName}.`);
      return;
    }
    setSubmitting(prev => ({ ...prev, [memberId]: true }));
    try {
      await apiFetch('/evaluations', {
        method: 'POST',
        body: JSON.stringify({
          evaluatee: memberId,
          communicationScore: s.comm,
          qualityScore: s.quality,
          contributionScore: s.contrib,
          feedback: s.comment.trim(),
          weekNumber: week
        })
      });
      success(`Evaluation for ${memberName} submitted!`);
      // Reload so the card flips to "already rated"
      loadTeammates(week);
    } catch (err) {
      error(err.message || 'Submission failed.');
    } finally {
      setSubmitting(prev => ({ ...prev, [memberId]: false }));
    }
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-24 gap-3 text-slate-400">
        <Loader className="h-8 w-8 animate-spin text-cyan-500" />
        <p className="text-xs font-bold uppercase tracking-wider">Loading teammates...</p>
      </div>
    );
  }

  if (fetchError) {
    return (
      <div className="bg-white border border-rose-100 rounded-3xl p-8 text-center max-w-xl mx-auto space-y-3">
        <AlertCircle className="h-8 w-8 text-rose-400 mx-auto" />
        <p className="text-sm font-bold text-slate-700">{fetchError}</p>
        <p className="text-xs text-slate-400">You may not be assigned to a group yet, or no group members exist.</p>
      </div>
    );
  }

  const allRated = teammates.length > 0 && teammates.every(m => m.alreadyRatedThisWeek);

  return (
    <div className="space-y-6 text-left animate-fade-in-up">
      <div className="flex items-start justify-between flex-wrap gap-4">
        <div>
          <h3 className="font-extrabold text-slate-900 text-lg uppercase tracking-wider">
            Anonymously Evaluate Teammates
          </h3>
          <p className="text-xs text-slate-500 mt-1">
            Ratings are stored anonymously and factor into the Fairness Index calculation.
          </p>
          <div className="h-0.5 w-12 bg-cyan-500 mt-3"></div>
        </div>
        <div className="flex items-center gap-2">
          <label className="text-[10px] font-black uppercase text-slate-400">Week</label>
          <input
            type="number"
            min="1"
            max="52"
            value={week}
            onChange={e => setWeek(parseInt(e.target.value) || 1)}
            className="w-16 px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-black focus:outline-none focus:border-cyan-500 text-center"
          />
        </div>
      </div>

      {teammates.length === 0 ? (
        <div className="bg-white border border-slate-200 rounded-3xl p-12 text-center space-y-3">
          <AlertCircle className="h-8 w-8 text-slate-300 mx-auto" />
          <p className="text-sm font-semibold text-slate-500">No teammates found in your group.</p>
        </div>
      ) : (
        <>
          {allRated && (
            <div className="bg-white border border-slate-200 rounded-3xl p-8 text-center max-w-xl mx-auto space-y-4">
              <div className="h-16 w-16 bg-emerald-50 rounded-full flex items-center justify-center text-emerald-600 mx-auto border border-emerald-100">
                <Check className="h-8 w-8 stroke-[2.5]" />
              </div>
              <h3 className="text-lg font-extrabold text-slate-900 uppercase tracking-wider">Week {week} Evaluation Complete</h3>
              <p className="text-xs text-slate-500 leading-relaxed font-semibold">
                You've rated all teammates for Week {week}. Results are factored into the Fairness Index.
              </p>
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {teammates.map(tm => {
              const isRated = tm.alreadyRatedThisWeek;
              const s = scores[tm._id] || { comm: 7, quality: 7, contrib: 7, comment: '' };

              if (isRated) {
                return (
                  <div key={tm._id} className="bg-slate-50 border border-slate-200 rounded-3xl p-6 flex flex-col items-center justify-center gap-3 text-center min-h-[200px]">
                    <div className="h-10 w-10 bg-emerald-100 rounded-full flex items-center justify-center">
                      <Check className="h-5 w-5 text-emerald-600 stroke-[2.5]" />
                    </div>
                    <div>
                      <p className="font-extrabold text-slate-800 text-sm">{tm.name}</p>
                      <p className="font-mono text-[10px] text-slate-400">{tm.loginID}</p>
                    </div>
                    <span className="text-[10px] font-black uppercase tracking-widest text-emerald-700 bg-emerald-50 border border-emerald-100 px-3 py-1.5 rounded-full">
                      ✓ Rated for Week {week}
                    </span>
                  </div>
                );
              }

              return (
                <div key={tm._id} className="bg-white border border-slate-200/85 rounded-3xl p-6 shadow-sm space-y-5 flex flex-col justify-between">
                  <div className="space-y-4">
                    <div className="flex items-center gap-3 border-b border-slate-100 pb-4">
                      <div className="h-10 w-10 bg-[#1e2e3d] text-white font-black rounded-2xl flex items-center justify-center text-sm uppercase shrink-0">
                        {tm.name.split(' ').map(n => n[0]).join('')}
                      </div>
                      <div>
                        <h4 className="font-extrabold text-slate-900 text-sm">{tm.name}</h4>
                        <span className="font-mono text-[10px] text-slate-500 font-extrabold block">ID: {tm.loginID}</span>
                      </div>
                    </div>

                    <div className="space-y-3.5">
                      {[
                        { label: 'Communication Frequency', field: 'comm', val: s.comm },
                        { label: 'Quality of Deliverables', field: 'quality', val: s.quality },
                        { label: 'Workload Distribution', field: 'contrib', val: s.contrib },
                      ].map(({ label, field, val }) => (
                        <div key={field} className="space-y-1">
                          <div className="flex justify-between text-[11px] font-bold text-slate-600">
                            <span>{label}</span>
                            <span className="text-cyan-600 font-extrabold">{val} / 10</span>
                          </div>
                          <input
                            type="range" min="1" max="10" value={val}
                            onChange={e => handleScoreChange(tm._id, field, parseInt(e.target.value))}
                            className="w-full accent-cyan-600"
                          />
                        </div>
                      ))}

                      <div className="space-y-1">
                        <label className="text-[10px] uppercase font-black tracking-widest text-[#64748b] block">
                          Anonymized Feedback (required)
                        </label>
                        <textarea
                          value={s.comment}
                          onChange={e => handleScoreChange(tm._id, 'comment', e.target.value)}
                          placeholder="Comment on teammate's sprint dedication..."
                          rows={2}
                          className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold focus:outline-none focus:border-cyan-500 text-slate-800 resize-none leading-relaxed"
                        />
                      </div>
                    </div>
                  </div>

                  <button
                    type="button"
                    disabled={!!submitting[tm._id]}
                    onClick={() => handleSubmit(tm._id, tm.name)}
                    className="w-full mt-4 bg-slate-50 hover:bg-slate-100 disabled:opacity-60 border border-slate-200 text-slate-800 font-black py-2.5 rounded-xl text-xs uppercase tracking-wider transition cursor-pointer flex items-center justify-center gap-1"
                  >
                    {submitting[tm._id]
                      ? <Loader className="h-3.5 w-3.5 animate-spin text-cyan-600" />
                      : <Check className="h-3.5 w-3.5 text-cyan-600 stroke-[2.5]" />}
                    {submitting[tm._id] ? 'Submitting...' : 'Save Teammate Scores'}
                  </button>
                </div>
              );
            })}
          </div>

          {!allRated && (
            <div className="bg-slate-50 border border-slate-200 rounded-3xl p-5 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <Award className="h-5 w-5 text-cyan-500 shrink-0" />
                <p className="text-xs font-bold text-slate-700">
                  Rate each teammate individually. All scores are stored anonymously and evaluated by AI for collusion.
                </p>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
}
