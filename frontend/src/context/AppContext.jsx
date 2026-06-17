import { createContext, useContext, useState } from "react";

const AppContext = createContext();

export function AppProvider({ children }) {
  const [groups, setGroups] = useState([]);

  const [pendingGroups, setPendingGroups] = useState([]);

  const [pendingLogs, setPendingLogs] = useState([]);

  const [activeDisputes, setActiveDisputes] = useState([]);

  const [deliverables, setDeliverables] = useState([]);

  const [warnings, setWarnings] = useState([]);

  const [toast, setToast] = useState({ show: false, msg: "", type: "s" });

  function showToast(msg, type = "s") {
    setToast({ show: true, msg, type });
    setTimeout(() => setToast({ show: false, msg: "", type: "s" }), 3000);
  }

  return (
    <AppContext.Provider value={{
      groups, setGroups,
      pendingGroups, setPendingGroups,
      pendingLogs, setPendingLogs,
      activeDisputes, setActiveDisputes,
      deliverables, setDeliverables,
      warnings, setWarnings,
      toast, showToast,
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  return useContext(AppContext);
}
