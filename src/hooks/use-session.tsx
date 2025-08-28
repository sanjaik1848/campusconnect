
"use client";

import React, { createContext, useContext, useState, useEffect } from 'react';

type Role = 'student' | 'teacher' | 'admin';

interface SessionContextType {
  role: Role | null;
  setRole: (role: Role) => void;
}

const SessionContext = createContext<SessionContextType>({
  role: null,
  setRole: () => {},
});

export const useSession = () => useContext(SessionContext);

export const SessionProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [role, setRoleState] = useState<Role | null>(() => {
    if (typeof window === 'undefined') return null;
    return (localStorage.getItem('userRole') as Role) || null;
  });

  useEffect(() => {
    if (typeof window !== 'undefined') {
        const storedRole = localStorage.getItem('userRole') as Role | null;
        if (storedRole) {
            setRoleState(storedRole);
        }
    }
  }, []);

  const setRole = (newRole: Role) => {
    setRoleState(newRole);
    if (typeof window !== 'undefined') {
        localStorage.setItem('userRole', newRole);
    }
  };

  return (
    <SessionContext.Provider value={{ role, setRole }}>
      {children}
    </SessionContext.Provider>
  );
};
