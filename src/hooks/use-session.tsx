
"use client";

import React, { createContext, useContext, useState, useEffect } from 'react';

type Role = 'student' | 'teacher' | 'admin';

interface SessionContextType {
  role: Role | null;
  setRole: (role: Role) => void;
  isLoading: boolean;
}

const SessionContext = createContext<SessionContextType>({
  role: null,
  setRole: () => {},
  isLoading: true,
});

export const useSession = () => useContext(SessionContext);

export const SessionProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [role, setRoleState] = useState<Role | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // This effect runs once on the client after the component mounts.
    // It checks localStorage for the role and updates the state.
    try {
        const storedRole = localStorage.getItem('userRole') as Role | null;
        if (storedRole) {
            setRoleState(storedRole);
        }
    } catch (e) {
        console.error("Could not access localStorage:", e);
    } finally {
        setIsLoading(false); // End loading state after checking.
    }
  }, []);

  const setRole = (newRole: Role) => {
    try {
        localStorage.setItem('userRole', newRole);
    } catch (e) {
        console.error("Could not access localStorage:", e);
    }
    setRoleState(newRole);
  };

  return (
    <SessionContext.Provider value={{ role, setRole, isLoading }}>
      {children}
    </SessionContext.Provider>
  );
};
