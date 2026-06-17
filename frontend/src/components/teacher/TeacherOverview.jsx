import { useEffect, useState } from "react";
import { useApp } from "../../context/AppContext";
import { apiFetch } from "../../utils/api";

export default function TeacherOverview() {
  const { groups, setGroups, showToast } = useApp();
  const [selectedLeaders, setSelectedLeaders] = useState({});
  const [fairnessMap, setFairnessMap] = useState({}); // key: `${groupId}-${memberId}` -> fairness result

  useEffect(() => {
    let cancelled = false;

    async function loadFairness() {
      const entries = await Promise.all(
        groups.flatMap((g) =>
          g.members.map(async (m) => {
            try {
              const data = await apiFetch(`/fairness/student/${m.id}/group/${g.id}`);
              return [`${g.id}-${m.id}`, data];
            } catch {
              return [`${g.id}-${m.id}`, null];
            }
          })
        )
      );
      if (!cancelled) {
        setFairnessMap(Object.fromEntries(entries));
      }
    }

    if (groups.length) loadFairness();
    return () => { cancelled = true; };
  }, [groups]);

  async function assignLeader(gid) {
    const mid = selectedLeaders[gid];
    if (!mid) { showToast("Please select a member.", "e"); return; }
    try {
      await apiFetch(`/groups/${gid}/leader`, {
        method: "PUT",
        body: JSON.stringify({ studentId: mid }),
      });
      setGroups(prev =>
        prev.map(g =>
          g.id !== gid ? g : {
            ...g,
            members: g.members.map(m => ({ ...m, isLeader: m.id === mid })),
          }
        )
      );
      const g = groups.find(x => x.id === gid);
      const m = g?.members.find(x => x.id === mid);
      showToast(`${m?.name} assigned as Team Leader!`);
    } catch (err) {
      showToast(err.message || "Unable to assign leader.", "e");
    }
  }

  if (!groups.length) return <div style={s.empty}>No supervised groups yet.</div>;

  return (
    <div>
      <div style={s.sectionHead}>
        <div style={s.shTitle}>Supervised Groups</div>
        <div style={s.shSub}>All active FYP groups under your supervision.</div>
        <div style={s.shLine} />
      </div>
      <div style={s.grid}>
        {groups.map(g => (
          <div key={g.id} style={s.gc}>
            <div style={s.gcHead}>
              <div>
                <div style={s.gcName}>{g.name}</div>
                <div style={s.gcProj}>Project: {g.project}</div>
              </div>
              <div style={s.gcMeta}>
                <span style={s.gcId}>{g.gid}</span>
                <span style={s.gcMc}>{g.members.length} members</span>
              </div>
            </div>

            <div>
              <div style={s.memLabel}>Group Members</div>
              {g.members.map(m => {
                const fairness = fairnessMap[`${g.id}-${m.id}`];
                return (
                <div key={m.id} style={{ ...s.memRow, ...(m.isLeader ? s.memRowLead : s.memRowMem) }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <div style={{ ...s.memAva, ...(m.isLeader ? s.memAvaLead : s.memAvaMem) }}>
                      {m.name.charAt(0)}
                    </div>
                    <div>
                      <div style={s.memName}>{m.name}</div>
                      <div style={s.memLid}>{m.lid}</div>
                    </div>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                    {fairness && (
                      <span style={{ ...s.badgeFair, ...(fairness.finalFairnessIndex >= 70 ? s.badgeFairGood : fairness.finalFairnessIndex >= 40 ? s.badgeFairMid : s.badgeFairLow) }}>
                        {fairness.finalFairnessIndex}% · {fairness.suggestedGradeRecommendation}
                      </span>
                    )}
                    {m.isLeader
                      ? <span style={s.badgeLead}>👑 Leader</span>
                      : <span style={s.badgeMem}>Member</span>}
                  </div>
                </div>
                );
              })}
            </div>

            <div style={s.assignSection}>
              <div style={s.memLabel}>Assign / Change Leader</div>
              <div style={s.assignRow}>
                <select
                  style={s.fi}
                  value={selectedLeaders[g.id] || ""}
                  onChange={e => setSelectedLeaders(p => ({ ...p, [g.id]: e.target.value }))}
                >
                  <option value="">Select member...</option>
                  {g.members.map(m => (
                    <option key={m.id} value={m.id}>{m.name}</option>
                  ))}
                </select>
                <button style={s.assignBtn} onClick={() => assignLeader(g.id)}>Assign</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

const s = {
  sectionHead: { marginBottom: 14 },
  shTitle: { fontSize: 15, fontWeight: 900, color: "#0f172a", textTransform: "uppercase", letterSpacing: ".04em" },
  shSub: { fontSize: 10, color: "#94a3b8", fontWeight: 500, marginTop: 3 },
  shLine: { height: 2, width: 36, background: "#06b6d4", borderRadius: 2, marginTop: 8 },
  grid: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 },
  gc: { background: "#fff", border: "1px solid #e2e8f0", borderRadius: 22, padding: 18, display: "flex", flexDirection: "column", gap: 14 },
  gcHead: { display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 8 },
  gcName: { fontSize: 14, fontWeight: 900, color: "#0f172a" },
  gcProj: { fontSize: 10, color: "#94a3b8", fontWeight: 600, marginTop: 2 },
  gcMeta: { textAlign: "right", flexShrink: 0, display: "flex", flexDirection: "column", gap: 4 },
  gcId: { fontSize: 9, fontWeight: 900, background: "#ecfeff", color: "#0e7490", padding: "3px 9px", borderRadius: 20, textTransform: "uppercase" },
  gcMc: { fontSize: 9, fontWeight: 700, background: "#f8fafd", color: "#64748b", padding: "3px 9px", borderRadius: 20 },
  memLabel: { fontSize: 9, fontWeight: 900, color: "#94a3b8", textTransform: "uppercase", letterSpacing: ".08em", marginBottom: 6 },
  memRow: { display: "flex", justifyContent: "space-between", alignItems: "center", padding: "7px 10px", borderRadius: 10, fontSize: 11, marginBottom: 5 },
  memRowLead: { background: "#fffbeb", border: "1px solid #fde68a" },
  memRowMem: { background: "#f8fafd", border: "1px solid #f1f5f9" },
  memAva: { width: 24, height: 24, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 900, fontSize: 10, flexShrink: 0 },
  memAvaLead: { background: "#f59e0b", color: "#fff" },
  memAvaMem: { background: "#e2e8f0", color: "#475569" },
  memName: { fontWeight: 700, fontSize: 11, color: "#0f172a" },
  memLid: { fontSize: 9, color: "#94a3b8", fontFamily: "monospace" },
  badgeLead: { fontSize: 9, background: "#f59e0b", color: "#fff", fontWeight: 800, padding: "2px 8px", borderRadius: 20, textTransform: "uppercase" },
  badgeMem: { fontSize: 9, background: "#fff", border: "1px solid #e2e8f0", color: "#64748b", fontWeight: 700, padding: "2px 8px", borderRadius: 20, textTransform: "uppercase" },
  badgeFair: { fontSize: 9, fontWeight: 900, padding: "2px 8px", borderRadius: 20, textTransform: "uppercase", whiteSpace: "nowrap" },
  badgeFairGood: { background: "#ecfdf5", color: "#047857", border: "1px solid #a7f3d0" },
  badgeFairMid: { background: "#fffbeb", color: "#b45309", border: "1px solid #fde68a" },
  badgeFairLow: { background: "#fef2f2", color: "#b91c1c", border: "1px solid #fecaca" },
  assignSection: { borderTop: "1px solid #f1f5f9", paddingTop: 12 },
  assignRow: { display: "flex", gap: 8, alignItems: "center" },
  fi: { flex: 1, padding: "7px 10px", background: "#f8fafd", border: "1px solid #e2e8f0", borderRadius: 10, fontSize: 12, color: "#0f172a", outline: "none", fontFamily: "inherit" },
  assignBtn: { background: "#06b6d4", color: "#0f172a", border: "none", padding: "7px 14px", borderRadius: 9, fontSize: 11, fontWeight: 800, cursor: "pointer", whiteSpace: "nowrap", fontFamily: "inherit" },
  empty: { textAlign: "center", padding: 40, color: "#94a3b8", fontSize: 12 },
};
