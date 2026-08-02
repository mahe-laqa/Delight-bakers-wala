"use client";

import React, { createContext, useContext, useState, useEffect } from "react";

interface AdminContextType {
  isAdmin: boolean;
  isEditMode: boolean;
  setIsAdmin: (val: boolean) => void;
  toggleEditMode: () => void;
  login: (password: string) => boolean;
  logout: () => void;
}

const AdminContext = createContext<AdminContextType | undefined>(undefined);

export function AdminProvider({ children }: { children: React.ReactNode }) {
  const [isAdmin, setIsAdmin] = useState(false);
  const [isEditMode, setIsEditMode] = useState(false);

  // Load auth state from session storage (not local so it resets on close)
  useEffect(() => {
    const savedAdmin = sessionStorage.getItem("bd_is_admin");
    if (savedAdmin === "true") {
      setIsAdmin(true);
    }
  }, []);

  const login = (password: string) => {
    // Basic password for the Atelier experience
    if (password === "admin123") {
      setIsAdmin(true);
      sessionStorage.setItem("bd_is_admin", "true");
      return true;
    }
    return false;
  };

  const logout = () => {
    setIsAdmin(false);
    setIsEditMode(false);
    sessionStorage.removeItem("bd_is_admin");
  };

  const toggleEditMode = () => {
    if (isAdmin) {
      setIsEditMode(!isEditMode);
    }
  };

  return (
    <AdminContext.Provider value={{ isAdmin, isEditMode, setIsAdmin, toggleEditMode, login, logout }}>
      {children}
    </AdminContext.Provider>
  );
}

export function useAdmin() {
  const context = useContext(AdminContext);
  if (context === undefined) {
    throw new Error("useAdmin must be used within an AdminProvider");
  }
  return context;
}
