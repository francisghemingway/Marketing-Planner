"use client";

import { createContext, useContext, useState, useCallback, useEffect } from "react";

export interface SimulatedUser {
  name: string;
  email: string;
  isAdmin: boolean;
  deptName: string | null;
}

interface DepartmentContextValue {
  isHydrated: boolean;
  selectedDeptId: string | null;
  selectDepartment: (id: string) => void;
  clearDepartment: () => void;
  isAdmin: boolean;
  setAdminMode: (admin: boolean) => void;
  currentUser: SimulatedUser | null;
  login: (user: SimulatedUser) => void;
  logout: () => void;
}

const DepartmentContext = createContext<DepartmentContextValue>({
  isHydrated: false,
  selectedDeptId: null,
  selectDepartment: () => {},
  clearDepartment: () => {},
  isAdmin: false,
  setAdminMode: () => {},
  currentUser: null,
  login: () => {},
  logout: () => {},
});

const STORAGE_KEY = "an-planning-dept-id";
const ADMIN_KEY = "an-planning-admin";
const USER_KEY = "an-planning-user";

function readStorage<T>(key: string, parse: (v: string) => T, fallback: T): T {
  try {
    const v = localStorage.getItem(key);
    return v !== null ? parse(v) : fallback;
  } catch {
    return fallback;
  }
}

export function DepartmentProvider({ children }: { children: React.ReactNode }) {
  const [isHydrated, setIsHydrated] = useState(false);
  const [selectedDeptId, setSelectedDeptId] = useState<string | null>(null);
  const [isAdmin, setIsAdmin] = useState<boolean>(false);
  const [currentUser, setCurrentUser] = useState<SimulatedUser | null>(null);

  useEffect(() => {
    setSelectedDeptId(readStorage(STORAGE_KEY, (v) => v, null));
    setIsAdmin(readStorage(ADMIN_KEY, (v) => v === "true", false));
    setCurrentUser(readStorage(USER_KEY, (v) => JSON.parse(v) as SimulatedUser, null));
    setIsHydrated(true);
  }, []);

  const selectDepartment = useCallback((id: string) => {
    setSelectedDeptId(id);
    try { localStorage.setItem(STORAGE_KEY, id); } catch {}
  }, []);

  const clearDepartment = useCallback(() => {
    setSelectedDeptId(null);
    try { localStorage.removeItem(STORAGE_KEY); } catch {}
  }, []);

  const setAdminMode = useCallback((admin: boolean) => {
    setIsAdmin(admin);
    try {
      if (admin) localStorage.setItem(ADMIN_KEY, "true");
      else localStorage.removeItem(ADMIN_KEY);
    } catch {}
  }, []);

  const login = useCallback((user: SimulatedUser) => {
    setCurrentUser(user);
    setIsAdmin(user.isAdmin);
    if (!user.isAdmin) {
      setSelectedDeptId(null);
      try { localStorage.removeItem(STORAGE_KEY); } catch {}
    }
    try {
      localStorage.setItem(USER_KEY, JSON.stringify(user));
      if (user.isAdmin) localStorage.setItem(ADMIN_KEY, "true");
      else localStorage.removeItem(ADMIN_KEY);
    } catch {}
  }, []);

  const logout = useCallback(() => {
    setCurrentUser(null);
    setIsAdmin(false);
    setSelectedDeptId(null);
    try {
      localStorage.removeItem(USER_KEY);
      localStorage.removeItem(ADMIN_KEY);
      localStorage.removeItem(STORAGE_KEY);
    } catch {}
  }, []);

  return (
    <DepartmentContext.Provider value={{
      isHydrated, selectedDeptId, selectDepartment, clearDepartment,
      isAdmin, setAdminMode,
      currentUser, login, logout,
    }}>
      {children}
    </DepartmentContext.Provider>
  );
}

export function useDepartment() {
  return useContext(DepartmentContext);
}
