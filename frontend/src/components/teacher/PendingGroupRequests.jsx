import { useApp } from "../../context/AppContext";
import { apiFetch } from "../../utils/api";

export default function PendingGroupRequests({ onApproved }) {
  const { pendingGroups, setPendingGroups, showToast } = useApp();

  async function approveGroup(id, name) {
    try {
      const data = await apiFetch(`/groups/${id}/approve`, {
        method: "PUT",
      });
      setPendingGroups(prev => prev.filter(g => g.id !== id));
      const ids = (data.credentials || []).map((student) => student.loginID).join(", ");
      showToast(`${name} approved. IDs generated: ${ids || data.group?.baseGroupID}`);
      onApproved?.();
    } catch (err) {
      showToast(err.message || "Group approval failed.", "e");
    }
  }

  return (
    <div>
      <div style={s.sectionHead}>
        <div style={s.shTitle}>Pending Group Requests</div>
        <div style={s.shSub}>Review and approve student group formations. System auto-onboards upon approval.</div>
        <div style={s.shLine} />
      </div>

      {!pendingGroups.length ? (
        <div style={s.card}>
          <div style={s.empty}>😊 No pending group requests at this moment.</div>
        </div>
      ) : (
        <div style={s.grid}>
          {pendingGroups.map(pg => (
            <div key={pg.id} style={s.pgc}>
              <div>
                <span style={s.pgcTag}>Pending Approval</span>
                <div style={s.pgcName}>{pg.name}</div>
              </div>
              <div style={s.pgcMeta}>
                <div><div style={s.pgcMl}>Department</div><div style={s.pgcMv}>{pg.dept}</div></div>
                <div><div style={s.pgcMl}>Section</div><div style={s.pgcMv}>{pg.section}</div></div>
                <div><div style={s.pgcMl}>Project Title</div><div style={{ ...s.pgcMv, fontSize: 10 }}>{pg.projTitle}</div></div>
              </div>
              <div>
                <div style={s.memLabel}>Requested Members</div>
                {pg.members.map((m, i) => (
                  <div key={i} style={s.pgcMem}>
                    <span style={{ fontWeight: 700, color: "#1e293b" }}>{m.name}</span>
                    <span style={{ color: "#94a3b8", fontFamily: "monospace", fontSize: 10 }}>Reg: {m.reg}</span>
                  </div>
                ))}
              </div>
              <div style={{ borderTop: "1px solid #fecdd3", paddingTop: 12 }}>
                <button style={s.approveBtn} onClick={() => approveGroup(pg.id, pg.name)}>
                  ✓ Approve & Auto-Onboard Group
                </button>
              </div>
            </div>
          ))}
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
  empty: { textAlign: "center", padding: 40, color: "#94a3b8", fontSize: 12 },
  grid: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 },
  pgc: { background: "#fff", border: "2px solid #fecdd3", borderRadius: 22, padding: 18, display: "flex", flexDirection: "column", gap: 12 },
  pgcTag: { fontSize: 9, background: "rgba(239,68,68,.1)", color: "#dc2626", fontWeight: 700, padding: "3px 10px", borderRadius: 20, textTransform: "uppercase", display: "inline-block" },
  pgcName: { fontSize: 15, fontWeight: 900, color: "#0f172a", marginTop: 6 },
  pgcMeta: { display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 6, background: "#f8fafd", padding: 10, borderRadius: 12, border: "1px solid #f1f5f9" },
  pgcMl: { fontSize: 8, fontWeight: 700, color: "#94a3b8", textTransform: "uppercase" },
  pgcMv: { fontSize: 11, fontWeight: 700, color: "#0f172a" },
  memLabel: { fontSize: 9, fontWeight: 900, color: "#94a3b8", textTransform: "uppercase", letterSpacing: ".08em", marginBottom: 6 },
  pgcMem: { padding: "7px 10px", background: "#f8fafd", border: "1px solid #f1f5f9", borderRadius: 9, display: "flex", justifyContent: "space-between", fontSize: 11, marginBottom: 4 },
  approveBtn: { width: "100%", border: "none", padding: 10, borderRadius: 10, fontSize: 12, fontWeight: 800, cursor: "pointer", background: "#06b6d4", color: "#0f172a", display: "flex", alignItems: "center", justifyContent: "center", gap: 7, fontFamily: "inherit" },
};
