import { useState } from "react";
import { useApp } from "../../context/AppContext";

export default function AcademicDeadlines() {
  const { groups, deliverables, setDeliverables, showToast } = useApp();
  const [form, setForm] = useState({ groupId: "", title: "", deadline: "" });
  const [docFeedback, setDocFeedback] = useState({});

  function addDeadline() {
    if (!form.groupId || !form.title || !form.deadline) {
      showToast("Please fill all deadline fields.", "e");
      return;
    }
    const g = groups.find(x => x.id === form.groupId);
    setDeliverables(prev => [
      { id: "d" + Date.now(), group: g?.name || "Unknown", title: form.title, deadline: form.deadline, status: "pending_submission" },
      ...prev,
    ]);
    setForm({ groupId: "", title: "", deadline: "" });
    showToast("Deadline assigned!");
  }

  function reviewDoc(id, status) {
    setDeliverables(prev => prev.map(d => d.id === id ? { ...d, status } : d));
    showToast(`Document marked as ${status.replace("_", " ")}.`);
  }

  function statusBadge(status) {
    const map = {
      approved: { bg: "#d1fae5", color: "#065f46", label: "Approved" },
      under_review: { bg: "#dbeafe", color: "#1e40af", label: "Under Review" },
      pending_submission: { bg: "#fef3c7", color: "#92400e", label: "Pending" },
      requires_improvement: { bg: "#ffe4e6", color: "#9f1239", label: "Needs Improvement" },
    };
    const b = map[status] || map.pending_submission;
    return <span style={{ ...s.badge, background: b.bg, color: b.color }}>{b.label}</span>;
  }

  return (
    <div style={s.card2}>
      {/* Left: Form */}
      <div style={s.card}>
        <div style={s.ctitle}>Configure FYP Deadlines</div>
        <div style={s.csub}>Assign deliverables and due dates for each group.</div>
        <div style={s.fsp}>
          <div>
            <label style={s.fl}>Select Group</label>
            <select style={s.fi} value={form.groupId} onChange={e => setForm(p => ({ ...p, groupId: e.target.value }))}>
              <option value="">Select group...</option>
              {groups.map(g => <option key={g.id} value={g.id}>{g.name}</option>)}
            </select>
          </div>
          <div>
            <label style={s.fl}>Deliverable Name</label>
            <input style={s.fi} type="text" placeholder="e.g. SRS, Architecture, Slides"
              value={form.title} onChange={e => setForm(p => ({ ...p, title: e.target.value }))} />
          </div>
          <div>
            <label style={s.fl}>Set Due Date</label>
            <input style={s.fi} type="date" value={form.deadline}
              onChange={e => setForm(p => ({ ...p, deadline: e.target.value }))} />
          </div>
          <button style={s.btnCy} onClick={addDeadline}>📋 Assign Deadline</button>
        </div>
      </div>

      {/* Right: Table */}
      <div style={s.card}>
        <div style={{ ...s.ctitle, marginBottom: 14 }}>Group Submissions & Deadlines</div>
        <div style={{ overflowX: "auto" }}>
          <table style={s.table}>
            <thead>
              <tr>
                {["Group & Doc", "Deadline", "Status", "Action"].map(h => (
                  <th key={h} style={s.th}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {!deliverables.length ? (
                <tr><td colSpan={4} style={s.empty}>No deliverables assigned yet.</td></tr>
              ) : (
                deliverables.map(d => (
                  <tr key={d.id}>
                    <td style={s.td}>
                      <div style={{ fontWeight: 800, fontSize: 12, color: "#0f172a" }}>{d.group}</div>
                      <span style={s.bcyan}>{d.title}</span>
                    </td>
                    <td style={{ ...s.td, fontSize: 11, fontWeight: 600, color: "#64748b" }}>{d.deadline}</td>
                    <td style={s.td}>{statusBadge(d.status)}</td>
                    <td style={s.td}>
                      <input
                        placeholder="Feedback..."
                        style={s.feedbackInput}
                        value={docFeedback[d.id] || ""}
                        onChange={e => setDocFeedback(p => ({ ...p, [d.id]: e.target.value }))}
                      />
                      <div style={{ display: "flex", gap: 5 }}>
                        <button style={s.btnApprove} onClick={() => reviewDoc(d.id, "approved")}>Approve</button>
                        <button style={s.btnSuggest} onClick={() => reviewDoc(d.id, "requires_improvement")}>Suggest</button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

const s = {
  card2: { display: "grid", gridTemplateColumns: "5fr 7fr", gap: 14, alignItems: "start" },
  card: { background: "#fff", borderRadius: 20, border: "1px solid #f1f5f9", padding: 18 },
  ctitle: { fontSize: 10, fontWeight: 800, color: "#0f172a", textTransform: "uppercase", letterSpacing: ".07em", marginBottom: 2 },
  csub: { fontSize: 10, color: "#94a3b8", fontWeight: 500, marginBottom: 14 },
  fsp: { display: "flex", flexDirection: "column", gap: 10 },
  fl: { fontSize: 10, fontWeight: 700, color: "#64748b", display: "block", marginBottom: 4 },
  fi: { width: "100%", padding: "9px 12px", background: "#f8fafd", border: "1px solid #e2e8f0", borderRadius: 10, fontSize: 12, color: "#0f172a", outline: "none", fontFamily: "inherit" },
  btnCy: { width: "100%", border: "none", padding: 10, borderRadius: 10, fontSize: 12, fontWeight: 800, cursor: "pointer", background: "#06b6d4", color: "#0f172a", display: "flex", alignItems: "center", justifyContent: "center", gap: 7, fontFamily: "inherit" },
  table: { width: "100%", borderCollapse: "collapse", fontSize: 11.5 },
  th: { fontSize: 9.5, fontWeight: 700, color: "#94a3b8", textTransform: "uppercase", letterSpacing: ".05em", padding: "8px 10px", borderBottom: "1px solid #f1f5f9", textAlign: "left" },
  td: { padding: 10, borderBottom: "1px solid #f8fafd", color: "#475569", verticalAlign: "middle" },
  badge: { fontSize: 9, fontWeight: 800, padding: "3px 9px", borderRadius: 20, textTransform: "uppercase" },
  bcyan: { background: "#cffafe", color: "#0e7490", fontSize: 9, fontWeight: 800, padding: "3px 9px", borderRadius: 20, textTransform: "uppercase" },
  feedbackInput: { width: "100%", padding: "5px 8px", background: "#f8fafd", border: "1px solid #e2e8f0", borderRadius: 7, fontSize: 10, outline: "none", marginBottom: 5, fontFamily: "inherit", display: "block" },
  btnApprove: { flex: 1, background: "#10b981", color: "#fff", border: "none", padding: 5, borderRadius: 7, fontSize: 10, fontWeight: 700, cursor: "pointer" },
  btnSuggest: { flex: 1, background: "#f43f5e", color: "#fff", border: "none", padding: 5, borderRadius: 7, fontSize: 10, fontWeight: 700, cursor: "pointer" },
  empty: { textAlign: "center", padding: 40, color: "#94a3b8", fontSize: 12 },
};