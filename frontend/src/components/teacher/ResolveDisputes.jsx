import { useState, useEffect, useCallback } from "react";
import { useApp } from "../../context/AppContext";
import { apiFetch } from "../../utils/api";

export default function ResolveDisputes() {
  const { groups, showToast } = useApp();
  const [disputes, setDisputes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [resolutions, setResolutions] = useState({});
  const [resolving, setResolving] = useState({});
  const [search, setSearch] = useState("");

  const loadDisputes = useCallback(async () => {
    if (!groups.length) { setLoading(false); return; }
    setLoading(true);
    try {
      const all = await Promise.all(
        groups.map(g => apiFetch(`/disputes/group/${g.id}`).catch(() => []))
      );
      setDisputes(all.flat());
    } catch {
      setDisputes([]);
    } finally {
      setLoading(false);
    }
  }, [groups]);

  useEffect(() => { loadDisputes(); }, [loadDisputes]);

  const filtered = disputes.filter(d =>
    (d.reason || '').toLowerCase().includes(search.toLowerCase()) ||
    (d.raisedBy?.name || '').toLowerCase().includes(search.toLowerCase())
  );

  async function resolveDispute(id) {
    const r = resolutions[id];
    if (!r || !r.trim()) { showToast("Please write resolution remarks.", "e"); return; }
    setResolving(prev => ({ ...prev, [id]: true }));
    try {
      await apiFetch(`/disputes/${id}/resolve`, {
        method: "PUT",
        body: JSON.stringify({ status: "resolved", resolutionComments: r.trim() })
      });
      showToast("Dispute resolved successfully!");
      loadDisputes();
    } catch (err) {
      showToast(err.message || "Failed to resolve dispute.", "e");
    } finally {
      setResolving(prev => ({ ...prev, [id]: false }));
    }
  }

  async function markUnderReview(id) {
    try {
      await apiFetch(`/disputes/${id}/resolve`, {
        method: "PUT",
        body: JSON.stringify({ status: "under_review", resolutionComments: "Under review by supervisor." })
      });
      showToast("Marked as under review.");
      loadDisputes();
    } catch (err) {
      showToast(err.message || "Failed.", "e");
    }
  }

  return (
    <div>
      <div style={s.sectionHead}>
        <div style={s.shTitle}>Resolve Dispute Appeals</div>
        <div style={s.shSub}>Review peer evaluation disputes from your groups and enter your resolution verdict.</div>
        <div style={s.shLine} />
      </div>

      {loading ? (
        <div style={{ ...s.card, ...s.empty }}>Loading disputes...</div>
      ) : !disputes.length ? (
        <div style={s.card}>
          <div style={s.empty}>😊 No active disputes pending resolution.</div>
        </div>
      ) : (
        <div style={s.card}>
          <div style={s.cardHeader}>
            <div style={s.ctitle}>Disputes ({disputes.length})</div>
            <input
              style={s.srch}
              placeholder="Search disputes..."
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
          </div>
          <div style={{ overflowX: "auto" }}>
            <table style={s.table}>
              <thead>
                <tr>
                  {["Reason", "Raised By", "Evidence", "Status", "Resolution"].map(h => (
                    <th key={h} style={s.th}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filtered.map(d => (
                  <tr key={d._id}>
                    <td style={{ ...s.td, fontWeight: 700, color: "#0f172a", maxWidth: 180 }}>{d.reason}</td>
                    <td style={s.td}>
                      <div style={{ fontWeight: 700, fontSize: 11 }}>{d.raisedBy?.name || "Unknown"}</div>
                      <div style={{ fontSize: 9, color: "#94a3b8", fontFamily: "monospace" }}>{d.raisedBy?.loginID}</div>
                    </td>
                    <td style={s.td}>
                      {d.evidenceLinks ? (
                        <a href={d.evidenceLinks.startsWith('http') ? d.evidenceLinks : `https://${d.evidenceLinks}`}
                          target="_blank" rel="noreferrer" style={{ color: "#06b6d4", fontSize: 11, fontWeight: 700 }}>🔗 View</a>
                      ) : <span style={{ color: "#94a3b8", fontSize: 10 }}>None</span>}
                    </td>
                    <td style={s.td}>
                      <span style={d.status === 'resolved' ? s.bgr : d.status === 'under_review' ? s.bga : s.bro}>
                        {d.status.replace('_', ' ')}
                      </span>
                    </td>
                    <td style={s.td}>
                      {d.status !== 'resolved' ? (
                        <div style={s.resolveRow}>
                          <input
                            style={s.ri}
                            placeholder="Enter resolution verdict..."
                            value={resolutions[d._id] || ""}
                            onChange={e => setResolutions(p => ({ ...p, [d._id]: e.target.value }))}
                          />
                          <button style={s.rba} onClick={() => markUnderReview(d._id)} title="Mark under review">🔍</button>
                          <button
                            style={{ ...s.rb, opacity: resolving[d._id] ? 0.6 : 1 }}
                            disabled={resolving[d._id]}
                            onClick={() => resolveDispute(d._id)}
                          >
                            {resolving[d._id] ? "..." : "Resolve"}
                          </button>
                        </div>
                      ) : (
                        <span style={{ fontSize: 10, color: "#64748b", fontStyle: "italic" }}>
                          {d.resolutionComments || "Resolved"}
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}

const s = {
  sectionHead: { marginBottom: 14 },
  shTitle: { fontSize: 15, fontWeight: 900, color: "#0f172a", textTransform: "uppercase", letterSpacing: ".04em" },
  shSub: { fontSize: 10, color: "#94a3b8", fontWeight: 500, marginTop: 3 },
  shLine: { height: 2, width: 36, background: "#06b6d4", borderRadius: 2, marginTop: 8 },
  card: { background: "#fff", borderRadius: 20, border: "1px solid #f1f5f9", padding: 18 },
  cardHeader: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 },
  ctitle: { fontSize: 10, fontWeight: 800, color: "#0f172a", textTransform: "uppercase", letterSpacing: ".07em" },
  srch: { padding: "7px 12px", border: "1px solid #e2e8f0", borderRadius: 8, fontSize: 11, background: "#f8fafd", outline: "none", width: 180, fontFamily: "inherit" },
  table: { width: "100%", borderCollapse: "collapse", fontSize: 11.5 },
  th: { fontSize: 9.5, fontWeight: 700, color: "#94a3b8", textTransform: "uppercase", letterSpacing: ".05em", padding: "8px 10px", borderBottom: "1px solid #f1f5f9", textAlign: "left" },
  td: { padding: 10, borderBottom: "1px solid #f8fafd", color: "#475569", verticalAlign: "middle" },
  bro: { background: "#ffe4e6", color: "#9f1239", fontSize: 9, fontWeight: 800, padding: "3px 9px", borderRadius: 20, textTransform: "uppercase" },
  bga: { background: "#fef9c3", color: "#854d0e", fontSize: 9, fontWeight: 800, padding: "3px 9px", borderRadius: 20, textTransform: "uppercase" },
  bgr: { background: "#dcfce7", color: "#166534", fontSize: 9, fontWeight: 800, padding: "3px 9px", borderRadius: 20, textTransform: "uppercase" },
  resolveRow: { display: "flex", gap: 5, minWidth: 260 },
  ri: { flex: 1, padding: "7px 10px", background: "#f8fafd", border: "1px solid #e2e8f0", borderRadius: 9, fontSize: 11, outline: "none", fontFamily: "inherit" },
  rb: { padding: "7px 14px", background: "#0f172a", color: "#fff", border: "none", borderRadius: 9, fontSize: 11, fontWeight: 700, cursor: "pointer", whiteSpace: "nowrap", fontFamily: "inherit" },
  rba: { padding: "7px 10px", background: "#f1f5f9", color: "#0f172a", border: "none", borderRadius: 9, fontSize: 11, cursor: "pointer", fontFamily: "inherit" },
  empty: { textAlign: "center", padding: 40, color: "#94a3b8", fontSize: 12 },
};
