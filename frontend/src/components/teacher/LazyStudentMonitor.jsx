import { useState } from "react";
import { useApp } from "../../context/AppContext";

export default function LazyStudentMonitor() {
  const { groups, warnings, setWarnings, showToast } = useApp();
  const [form, setForm] = useState({ studentVal: "", marks: "", reason: "" });

  const allMembers = groups.flatMap(g =>
    g.members.map(m => ({ ...m, gname: g.name, gid: g.id }))
  );

  function issueWarning() {
    if (!form.studentVal || !form.marks || !form.reason.trim()) {
      showToast("Please fill all warning details.", "e");
      return;
    }
    const [sid, gid] = form.studentVal.split("|");
    const allM = groups.flatMap(g => g.members);
    const stu = allM.find(m => m.id === sid);
    const grp = groups.find(g => g.id === gid);
    setWarnings(prev => [
      { id: "w" + Date.now(), student: stu?.name || "Unknown", group: grp?.name || "Unknown", reason: form.reason, marks: parseInt(form.marks) },
      ...prev,
    ]);
    setForm({ studentVal: "", marks: "", reason: "" });
    showToast("Red flag issued!");
  }

  return (
    <div style={s.card2}>
      {/* Form */}
      <div style={s.card}>
        <div style={s.ctitle}>Issue Red Flag Warning</div>
        <div style={s.csub}>Penalize low-contributing students with marks deduction.</div>
        <div style={s.fsp}>
          <div>
            <label style={s.fl}>Select Lazy Student</label>
            <select style={s.fi} value={form.studentVal} onChange={e => setForm(p => ({ ...p, studentVal: e.target.value }))}>
              <option value="">Select student...</option>
              {allMembers.map(m => (
                <option key={m.id} value={`${m.id}|${m.gid}`}>{m.name} ({m.lid})</option>
              ))}
            </select>
          </div>
          <div>
            <label style={s.fl}>Marks Deduction Penalty</label>
            <input style={s.fi} type="number" placeholder="e.g. 5" min="1" max="20"
              value={form.marks} onChange={e => setForm(p => ({ ...p, marks: e.target.value }))} />
          </div>
          <div>
            <label style={s.fl}>Reason for Warning</label>
            <textarea style={{ ...s.fi, height: 72, resize: "none" }} rows={3}
              placeholder="e.g. Missed weekly logs twice, low contribution score"
              value={form.reason} onChange={e => setForm(p => ({ ...p, reason: e.target.value }))} />
          </div>
          <button style={s.btnRo} onClick={issueWarning}>🚨 Issue Red Flag</button>
        </div>
      </div>

      {/* List */}
      <div style={s.card}>
        <div style={{ ...s.ctitle, marginBottom: 12 }}>Issued Red Flags & Penalties</div>
        {!warnings.length ? (
          <div style={s.empty}>😊 No red flags issued yet.</div>
        ) : (
          warnings.map(w => (
            <div key={w.id} style={s.wc}>
              <div>
                <div style={s.wcName}>{w.student}</div>
                <div style={s.wcReason}>Reason: {w.reason}</div>
                <div style={s.wcGrp}>Group: {w.group}</div>
              </div>
              <span style={s.wcBadge}>-{w.marks} Marks</span>
            </div>
          ))
        )}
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
  btnRo: { width: "100%", border: "none", padding: 10, borderRadius: 10, fontSize: 12, fontWeight: 800, cursor: "pointer", background: "#e11d48", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", gap: 7, fontFamily: "inherit" },
  wc: { padding: "12px 14px", background: "#fff1f2", border: "1px solid #fecdd3", borderRadius: 14, display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 },
  wcName: { fontSize: 12, fontWeight: 900, color: "#881337" },
  wcReason: { fontSize: 10, color: "#be123c", fontWeight: 600, marginTop: 2 },
  wcGrp: { fontSize: 9, color: "#94a3b8", fontWeight: 700, textTransform: "uppercase", marginTop: 3 },
  wcBadge: { background: "#fff", border: "1px solid #fda4af", color: "#e11d48", fontSize: 11, fontWeight: 900, padding: "5px 12px", borderRadius: 20 },
  empty: { textAlign: "center", padding: 40, color: "#94a3b8", fontSize: 12 },
};