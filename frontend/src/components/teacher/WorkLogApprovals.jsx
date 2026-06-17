import { useState } from "react";
import { useApp } from "../../context/AppContext";
import { apiFetch } from "../../utils/api";

export default function WorkLogApprovals({ onReviewed }) {
  const { pendingLogs, setPendingLogs, showToast } = useApp();
  const [search, setSearch] = useState("");
  const [feedback, setFeedback] = useState({});

  const filtered = pendingLogs.filter(l =>
    l.taskTitle.toLowerCase().includes(search.toLowerCase()) ||
    l.student.name.toLowerCase().includes(search.toLowerCase())
  );

  async function reviewLog(id, status) {
    try {
      await apiFetch(`/worklogs/${id}/review`, {
        method: "PUT",
        body: JSON.stringify({ status, feedback: feedback[id] || "" }),
      });
      setPendingLogs(prev => prev.filter(l => l.id !== id));
      showToast(`Work log ${status}!`, status === "approved" ? "s" : "e");
      onReviewed?.();
    } catch (err) {
      showToast(err.message || "Work log review failed.", "e");
    }
  }

  return (
    <div>
      <div style={s.sectionHead}>
        <div style={s.shTitle}>Student Work Log Approvals</div>
        <div style={s.shSub}>Review task submissions. Approved logs count toward the Fairness Index.</div>
        <div style={s.shLine} />
      </div>

      {!pendingLogs.length ? (
        <div style={s.card}>
          <div style={s.empty}>✅ All caught up! No pending work logs.</div>
        </div>
      ) : (
        <div style={s.card}>
          <div style={s.cardHeader}>
            <div style={s.ctitle}>Pending Submissions ({pendingLogs.length})</div>
            <input
              style={s.srch}
              placeholder="Search logs..."
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
          </div>
          <div style={{ overflowX: "auto" }}>
            <table style={s.table}>
              <thead>
                <tr>
                  {["Task", "Student", "Week", "Hours", "Evidence", "Action"].map(h => (
                    <th key={h} style={s.th}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filtered.map(l => (
                  <tr key={l.id}>
                    <td style={{ ...s.td, fontWeight: 700, color: "#0f172a" }}>{l.taskTitle}</td>
                    <td style={s.td}>
                      <div style={{ fontWeight: 700, fontSize: 11 }}>{l.student.name}</div>
                      <div style={{ fontSize: 9, color: "#94a3b8", fontFamily: "monospace" }}>{l.student.lid}</div>
                    </td>
                    <td style={s.td}><span style={s.bcyan}>Week {l.week}</span></td>
                    <td style={s.td}><span style={{ fontWeight: 900, fontSize: 13 }}>{l.hours}</span><span style={{ fontSize: 10, fontWeight: 600, color: "#94a3b8" }}> hrs</span></td>
                    <td style={s.td}>
                      <a href={`https://${l.link}`} target="_blank" rel="noreferrer" style={{ color: "#06b6d4", fontSize: 12 }}>🔗</a>
                    </td>
                    <td style={s.td}>
                      <input
                        placeholder="Feedback..."
                        style={s.feedbackInput}
                        value={feedback[l.id] || ""}
                        onChange={e => setFeedback(p => ({ ...p, [l.id]: e.target.value }))}
                      />
                      <div style={{ display: "flex", gap: 5 }}>
                        <button style={s.btnApprove} onClick={() => reviewLog(l.id, "approved")}>✓ Approve</button>
                        <button style={s.btnReject} onClick={() => reviewLog(l.id, "rejected")}>✗ Reject</button>
                      </div>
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
  bcyan: { background: "#cffafe", color: "#0e7490", fontSize: 9, fontWeight: 800, padding: "3px 9px", borderRadius: 20, textTransform: "uppercase" },
  feedbackInput: { width: 140, padding: "5px 8px", background: "#f8fafd", border: "1px solid #e2e8f0", borderRadius: 7, fontSize: 10, outline: "none", marginBottom: 5, fontFamily: "inherit", display: "block" },
  btnApprove: { flex: 1, background: "#10b981", color: "#fff", border: "none", padding: "5px 8px", borderRadius: 7, fontSize: 10, fontWeight: 700, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: 3 },
  btnReject: { flex: 1, background: "#f43f5e", color: "#fff", border: "none", padding: "5px 8px", borderRadius: 7, fontSize: 10, fontWeight: 700, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: 3 },
  empty: { textAlign: "center", padding: 40, color: "#94a3b8", fontSize: 12 },
};
