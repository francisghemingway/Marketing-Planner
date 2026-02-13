import { createContext, useContext, useState, useEffect, useCallback } from "react";

interface DepartmentContextValue {
  selectedDeptId: string | null;
  selectDepartment: (id: string) => void;
  clearDepartment: () => void;
  isAdmin: boolean;
  setAdminMode: (admin: boolean) => void;
}

const DepartmentContext = createContext<DepartmentContextValue>({
  selectedDeptId: null,
  selectDepartment: () => {},
  clearDepartment: () => {},
  isAdmin: false,
  setAdminMode: () => {},
});

const STORAGE_KEY = "an-planning-dept-id";
const ADMIN_KEY = "an-planning-admin";

export function DepartmentProvider({ children }: { children: React.ReactNode }) {
  const [selectedDeptId, setSelectedDeptId] = useState<string | null>(() => {
    try {
      return localStorage.getItem(STORAGE_KEY);
    } catch {
      return null;
    }
  });

  const [isAdmin, setIsAdmin] = useState<boolean>(() => {
    try {
      return localStorage.getItem(ADMIN_KEY) === "true";
    } catch {
      return false;
    }
  });

  const selectDepartment = useCallback((id: string) => {
    setSelectedDeptId(id);
    try {
      localStorage.setItem(STORAGE_KEY, id);
    } catch {}
  }, []);

  const clearDepartment = useCallback(() => {
    setSelectedDeptId(null);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {}
  }, []);

  const setAdminMode = useCallback((admin: boolean) => {
    setIsAdmin(admin);
    try {
      if (admin) {
        localStorage.setItem(ADMIN_KEY, "true");
      } else {
        localStorage.removeItem(ADMIN_KEY);
      }
    } catch {}
  }, []);

  return (
    <DepartmentContext.Provider value={{ selectedDeptId, selectDepartment, clearDepartment, isAdmin, setAdminMode }}>
      {children}
    </DepartmentContext.Provider>
  );
}

export function useDepartment() {
  return useContext(DepartmentContext);
}
