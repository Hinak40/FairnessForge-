import { useEffect, useState } from "react";
import { useApp } from "../../context/AppContext";
import { apiFetch } from "../../utils/api";
import TeacherOverview from "./TeacherOverview";
import PendingGroupRequests from "./PendingGroupRequests";
import AcademicDeadlines from "./AcademicDeadlines";
import LazyStudentMonitor from "./LazyStudentMonitor";
import WorkLogApprovals from "./WorkLogApprovals";
import ResolveDisputes from "./ResolveDisputes";

function Icon({ name, size = 18, className = "" }) {
  const icons = {
    scale: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width={size} height={size} className={className}>
        <path d="M7 20l-4-8h8z"/><path d="M17 20l-4-8h8z"/><line x1="12" y1="4" x2="12" y2="12"/><circle cx="12" cy="4" r="1" fill="currentColor"/>
      </svg>
    ),
    dashboard: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width={size} height={size} className={className}>
        <rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>
      </svg>
    ),
    userPlus: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width={size} height={size} className={className}>
        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><line x1="19" y1="8" x2="19" y2="14"/><line x1="16" y1="11" x2="22" y2="11"/>
      </svg>
    ),
    clipboard: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width={size} height={size} className={className}>
        <path d="M9 2h6a1 1 0 0 1 1 1v1H8V3a1 1 0 0 1 1-1z"/><rect x="5" y="4" width="14" height="17" rx="2"/><line x1="9" y1="11" x2="15" y2="11"/><line x1="9" y1="15" x2="13" y2="15"/>
      </svg>
    ),
    shield: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width={size} height={size} className={className}>
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><line x1="12" y1="10" x2="12" y2="14"/><circle cx="12" cy="17" r="0.5" fill="currentColor"/>
      </svg>
    ),
    fileCheck: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width={size} height={size} className={className}>
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14,2 14,8 20,8"/><polyline points="9,15 11,17 15,13"/>
      </svg>
    ),
    alertTriangle: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width={size} height={size} className={className}>
        <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><circle cx="12" cy="17" r="0.5" fill="currentColor"/>
      </svg>
    ),
    settings: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width={size} height={size} className={className}>
        <circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>
      </svg>
    ),
    logout: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width={size} height={size} className={className}>
        <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16,17 21,12 16,7"/><line x1="21" y1="12" x2="9" y2="12"/>
      </svg>
    ),
    refresh: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width={size} height={size} className={className}>
        <polyline points="23,4 23,10 17,10"/><polyline points="1,20 1,14 7,14"/><path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"/>
      </svg>
    ),
    chevronRight: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width={12} height={12} className={className}>
        <polyline points="9,18 15,12 9,6"/>
      </svg>
    ),
    check: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" width={size} height={size} className={className}>
        <polyline points="20,6 9,17 4,12"/>
      </svg>
    ),
    x: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" width={size} height={size} className={className}>
        <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
      </svg>
    ),
  };
  return icons[name] || null;
}

const NAVS = [
  { id: "overview",       label: "My Groups",               icon: "dashboard" },
  { id: "group-requests", label: "Pending Group Requests",  icon: "userPlus",      ck: "pendingGroups" },
  { id: "deadlines",      label: "Assign Docs & Deadlines", icon: "clipboard" },
  { id: "warnings",       label: "Lazy Student Monitor",    icon: "shield",        ck: "warnings" },
  { id: "approvals",      label: "Work Log Approvals",      icon: "fileCheck",     ck: "pendingLogs" },
  { id: "disputes",       label: "Resolve Disputes",        icon: "alertTriangle", ck: "activeDisputes" },
];

const TAB_LABELS = {
  overview:         "My Supervised Groups",
  "group-requests": "Pending Group Requests",
  deadlines:        "Documents & Deadlines",
  warnings:         "Lazy Student Monitor",
  approvals:        "Work Log Approvals",
  disputes:         "Resolve Disputes",
};

export default function TeacherDashboard({ onLogout, onProfile }) {
  const [tab, setTab] = useState("overview");
  const {
    groups,
    setGroups,
    pendingGroups,
    setPendingGroups,
    pendingLogs,
    setPendingLogs,
    activeDisputes,
    setActiveDisputes,
    warnings,
    toast,
    showToast,
  } = useApp();
  const [loading, setLoading] = useState(false);
  const user = JSON.parse(localStorage.getItem("user") || "{}");

  const mapGroup = (group) => ({
    id: group._id,
    name: group.name,
    gid: group.baseGroupID || "Pending",
    project: group.project || group.projectTitle || group.name,
    status: group.status,
    dept: group.department || "N/A",
    section: group.section || "N/A",
    projTitle: group.projectTitle || group.project || group.name,
    members: (group.status === "pending" ? group.pendingMembers : group.members || []).map((member) => ({
      id: member._id || member.regNumber || member.email,
      name: member.name,
      email: member.email,
      reg: member.regNumber || member.loginID,
      lid: member.loginID || member.regNumber,
      isLeader: group.teamLeader?._id === member._id,
    })),
  });

  const mapLog = (log) => ({
    id: log._id,
    taskTitle: log.taskTitle,
    student: {
      name: log.student?.name || "Unknown",
      lid: log.student?.loginID || "N/A",
    },
    week: log.weekNumber,
    hours: log.hoursSpent,
    link: log.evidenceLink,
  });

  const loadTeacherData = async () => {
    setLoading(true);
    try {
      const [groupList, logList] = await Promise.all([
        apiFetch("/groups/my-supervised"),
        apiFetch("/worklogs/teacher/pending"),
      ]);
      const mapped = groupList.map(mapGroup);
      const activeGroups = mapped.filter((group) => group.status === "active");
      setGroups(activeGroups);
      setPendingGroups(mapped.filter((group) => group.status === "pending"));
      setPendingLogs(logList.map(mapLog));

      // Load disputes for all supervised groups
      const allDisputes = await Promise.all(
        activeGroups.map(g =>
          apiFetch(`/disputes/group/${g.id}`).catch(() => [])
        )
      );
      const openDisputes = allDisputes.flat()
        .filter(d => d.status !== 'resolved')
        .map(d => ({
          id: d._id,
          reason: d.reason,
          raisedBy: { name: d.raisedBy?.name || 'Unknown', lid: d.raisedBy?.loginID || '' },
          status: d.status,
          evidenceLinks: d.evidenceLinks,
          resolutionComments: d.resolutionComments
        }));
      setActiveDisputes(openDisputes);
    } catch (err) {
      showToast(err.message || "Failed to sync teacher dashboard.", "e");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadTeacherData();
  }, []);

  const counts = {
    pendingGroups:  pendingGroups.length,
    warnings:       warnings.length,
    pendingLogs:    pendingLogs.length,
    activeDisputes: activeDisputes.length,
  };
  const totalMem = groups.reduce((s, g) => s + g.members.length, 0);

  return (
    <div style={styles.root}>
      {/* ── SIDEBAR ── */}
      <aside style={styles.aside}>
        <div style={styles.asideInner}>

          {/* Logo */}
          <div style={styles.sbLogo}>
            <div style={styles.logoIco}>
              <Icon name="scale" size={20} />
            </div>
            <div>
              <div style={styles.logoN}>FairnessForge</div>
              <div style={styles.logoS}>Supervisor Portal</div>
            </div>
          </div>

          {/* Mini stats */}
          <div style={styles.sbMini}>
            <div style={styles.miniStat}>
              <div style={styles.miniN}>{groups.length}</div>
              <div style={styles.miniL}>Groups</div>
            </div>
            <div style={styles.miniStat}>
              <div style={{ ...styles.miniN, color: "#06b6d4" }}>{totalMem}</div>
              <div style={styles.miniL}>Members</div>
            </div>
          </div>

          {/* Nav */}
          <div style={styles.sbNav}>
            <div style={styles.navSec}>Menu</div>
            {NAVS.map((n) => {
              const cnt = n.ck ? counts[n.ck] : 0;
              const active = tab === n.id;
              return (
                <button
                  key={n.id}
                  onClick={() => setTab(n.id)}
                  style={{ ...styles.nb, ...(active ? styles.nbOn : {}) }}
                  onMouseEnter={(e) => { if (!active) e.currentTarget.style.background = "rgba(255,255,255,.05)"; }}
                  onMouseLeave={(e) => { if (!active) e.currentTarget.style.background = "none"; }}
                >
                  <div style={styles.nbLeft}>
                    <div style={{ ...styles.nbIco, ...(active ? styles.nbIcoOn : {}) }}>
                      <Icon name={n.icon} size={16} />
                    </div>
                    <span style={{ color: active ? "#67e8f9" : "#94a3b8" }}>{n.label}</span>
                  </div>
                  <div style={styles.nbRight}>
                    {cnt > 0 && <span style={styles.badgeRed}>{cnt}</span>}
                    {active && <Icon name="chevronRight" />}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Footer */}
        <div style={styles.sbFoot}>
          <div style={styles.sbUser}>
            <div style={styles.sbAva}>A</div>
            <div>
              <div style={styles.sbUname}>{user.name || "Supervisor"}</div>
              <div style={styles.sbUid}>{user.loginID || "Teacher"}</div>
            </div>
          </div>
          <div style={styles.sbBtns}>
            <button style={{ ...styles.sbb, ...styles.sbbProf }} onClick={onProfile}>
              <Icon name="settings" size={13} /> Profile
            </button>
            <button style={{ ...styles.sbb, ...styles.sbbOut }} onClick={onLogout}>
              <Icon name="logout" size={13} /> Logout
            </button>
          </div>
        </div>
      </aside>

      {/* ── MAIN ── */}
      <main style={styles.main}>
        <div style={styles.topHeader}>
          <div>
            <div style={styles.thTitle}>{TAB_LABELS[tab]}</div>
            <div style={styles.thSub}>FairnessForge · Supervisor Dashboard</div>
          </div>
          <button style={styles.syncBtn} onClick={loadTeacherData} disabled={loading}>
            <Icon name="refresh" size={14} /> Sync Data
          </button>
        </div>

        <div style={styles.scroll}>
          {tab === "overview"       && <TeacherOverview />}
          {tab === "group-requests" && <PendingGroupRequests onApproved={loadTeacherData} />}
          {tab === "deadlines"      && <AcademicDeadlines />}
          {tab === "warnings"       && <LazyStudentMonitor />}
          {tab === "approvals"      && <WorkLogApprovals onReviewed={loadTeacherData} />}
          {tab === "disputes"       && <ResolveDisputes />}
        </div>
      </main>

      {/* Toast */}
      {toast.show && (
        <div style={{ ...styles.toast, ...(toast.type === "s" ? styles.toastS : styles.toastE) }}>
          <Icon name={toast.type === "s" ? "check" : "x"} size={14} />
          <span>{toast.msg}</span>
        </div>
      )}
    </div>
  );
}

const styles = {
  root:       { display: "flex", height: "100vh", overflow: "hidden", fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif", background: "#f8fafd", color: "#1e293b" },
  aside:      { width: 252, minWidth: 252, background: "#0e1e27", display: "flex", flexDirection: "column", justifyContent: "space-between", boxShadow: "4px 0 24px rgba(0,0,0,.25)" },
  asideInner: { overflowY: "auto", flex: 1, display: "flex", flexDirection: "column" },
  sbLogo:     { padding: "18px 16px", display: "flex", alignItems: "center", gap: 10, borderBottom: "1px solid rgba(255,255,255,.05)" },
  logoIco:    { width: 36, height: 36, background: "linear-gradient(135deg,#06b6d4,#0891b2)", borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, color: "#fff", boxShadow: "0 4px 12px rgba(6,182,212,.35)" },
  logoN:      { fontSize: 13, fontWeight: 800, color: "#fff", lineHeight: 1.1 },
  logoS:      { fontSize: 9, color: "#06b6d4", fontWeight: 700, textTransform: "uppercase", letterSpacing: ".07em" },
  sbMini:     { padding: "10px 14px", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, borderBottom: "1px solid rgba(255,255,255,.05)" },
  miniStat:   { background: "rgba(255,255,255,.06)", borderRadius: 10, padding: 8, textAlign: "center" },
  miniN:      { fontSize: 18, fontWeight: 900, color: "#fff", lineHeight: 1 },
  miniL:      { fontSize: 9, color: "#94a3b8", fontWeight: 700, textTransform: "uppercase", letterSpacing: ".05em", marginTop: 3 },
  sbNav:      { padding: "10px", flex: 1, overflowY: "auto" },
  navSec:     { fontSize: 9, fontWeight: 900, color: "#64748b", textTransform: "uppercase", letterSpacing: ".1em", padding: "8px 10px 4px" },
  nb:         { width: "100%", display: "flex", alignItems: "center", justifyContent: "space-between", padding: "9px 10px", borderRadius: 10, background: "none", border: "none", cursor: "pointer", fontSize: 11.5, fontWeight: 600, color: "#94a3b8", transition: "all .15s", marginBottom: 2, textAlign: "left" },
  nbOn:       { background: "rgba(6,182,212,.18)", color: "#67e8f9" },
  nbLeft:     { display: "flex", alignItems: "center", gap: 9 },
  nbIco:      { width: 28, height: 28, borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", background: "rgba(255,255,255,.06)", flexShrink: 0, transition: "background .15s", color: "#94a3b8" },
  nbIcoOn:    { background: "rgba(6,182,212,.25)", color: "#67e8f9" },
  nbRight:    { display: "flex", alignItems: "center", gap: 5, color: "#06b6d4" },
  badgeRed:   { background: "#f43f5e", color: "#fff", fontSize: 9, fontWeight: 900, padding: "2px 6px", borderRadius: 20 },
  sbFoot:     { padding: 12, borderTop: "1px solid rgba(255,255,255,.05)" },
  sbUser:     { display: "flex", alignItems: "center", gap: 10, padding: "8px 10px", background: "rgba(255,255,255,.06)", borderRadius: 12, marginBottom: 8 },
  sbAva:      { width: 36, height: 36, background: "linear-gradient(135deg,#06b6d4,#0891b2)", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 900, fontSize: 14, color: "#fff", flexShrink: 0 },
  sbUname:    { fontSize: 11, fontWeight: 800, color: "#fff" },
  sbUid:      { fontSize: 9, color: "#06b6d4", fontWeight: 700, textTransform: "uppercase", letterSpacing: ".04em" },
  sbBtns:     { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 6 },
  sbb:        { border: "none", padding: 7, borderRadius: 9, fontSize: 10.5, fontWeight: 700, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: 5, transition: "all .15s", fontFamily: "inherit" },
  sbbProf:    { background: "rgba(255,255,255,.07)", color: "#cbd5e1" },
  sbbOut:     { background: "rgba(244,63,94,.12)", color: "#fb7185" },
  main:       { flex: 1, display: "flex", flexDirection: "column", overflow: "hidden", minWidth: 0 },
  topHeader:  { background: "#fff", borderBottom: "1px solid #e2e8f0", padding: "14px 24px", display: "flex", alignItems: "center", justifyContent: "space-between", flexShrink: 0, boxShadow: "0 1px 4px rgba(0,0,0,.04)" },
  thTitle:    { fontSize: 16, fontWeight: 900, color: "#0f172a" },
  thSub:      { fontSize: 10, color: "#94a3b8", fontWeight: 500, marginTop: 1 },
  syncBtn:    { display: "flex", alignItems: "center", gap: 6, background: "#f8fafd", border: "1px solid #e2e8f0", color: "#475569", padding: "7px 14px", borderRadius: 10, fontSize: 11, fontWeight: 700, cursor: "pointer", fontFamily: "inherit" },
  scroll:     { flex: 1, overflowY: "auto", padding: "20px 22px" },
  toast:      { position: "fixed", bottom: 16, right: 16, background: "#0f172a", color: "#fff", padding: "11px 16px", borderRadius: 12, fontSize: 12, fontWeight: 600, zIndex: 9999, display: "flex", alignItems: "center", gap: 8 },
  toastS:     { borderLeft: "3px solid #10b981" },
  toastE:     { borderLeft: "3px solid #f43f5e" },
};
