"use client";

import React, { useState } from "react";
import { useAdmin } from "@/context/AdminContext";
import { Unlock, LogOut, Edit3, X, Lock } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

export function EditModeToggle() {
  const { isAdmin, isEditMode, toggleEditMode, login, logout } = useAdmin();
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [password, setPassword] = useState("");
  const [error, setError] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (login(password)) {
      setIsLoginOpen(false);
      setPassword("");
      setError(false);
    } else {
      setError(true);
    }
  };

  return (
    <>
      <div className="fixed bottom-8 right-8 z-[100] flex flex-col items-end space-y-4">
        <AnimatePresence>
          {isAdmin && (
            <motion.button
              initial={{ opacity: 0, scale: 0.8, x: 20 }}
              animate={{ opacity: 1, scale: 1, x: 0 }}
              exit={{ opacity: 0, scale: 0.8, x: 20 }}
              onClick={toggleEditMode}
              className={cn(
                "flex items-center space-x-3 px-6 py-4 rounded-full shadow-2xl transition-all duration-500 font-bold uppercase tracking-widest text-[10px]",
                isEditMode 
                  ? "bg-[#B89B72] text-white ring-4 ring-[#B89B72]/20" 
                  : "bg-[#4A3728] text-white hover:bg-[#5D4632]"
              )}
            >
              <Edit3 size={16} className={isEditMode ? "animate-pulse" : ""} />
              <span>{isEditMode ? "Exit Editor" : "Live Editor"}</span>
            </motion.button>
          )}
        </AnimatePresence>

        <button
          onClick={() => isAdmin ? logout() : setIsLoginOpen(true)}
          className="bg-white/90 backdrop-blur-md border border-[#4A3728]/10 px-6 py-4 rounded-full shadow-lg text-[#4A3728] hover:bg-white transition-all group flex items-center space-x-3"
        >
          {isAdmin ? <LogOut size={20} className="group-hover:text-red-500 transition-colors" /> : <Lock size={20} />}
          <span className="text-[9px] font-black uppercase tracking-[0.2em]">{isAdmin ? "Logout" : "Staff Access"}</span>
        </button>
      </div>

      <AnimatePresence>
        {isLoginOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[110] bg-[#4A3728]/60 backdrop-blur-sm flex items-center justify-center p-6"
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="bg-white rounded-3xl p-8 max-w-sm w-full shadow-2xl relative"
            >
              <button 
                onClick={() => setIsLoginOpen(false)}
                className="absolute top-6 right-6 text-[#4A3728]/40 hover:text-[#4A3728]"
              >
                <X size={20} />
              </button>
              
              <div className="text-center space-y-4 mb-8">
                <div className="w-16 h-16 bg-[#B89B72]/10 rounded-full flex items-center justify-center mx-auto text-[#B89B72]">
                  <Unlock size={28} />
                </div>
                <h2 className="text-2xl font-bold text-[#4A3728]">Atelier Login</h2>
                <p className="text-[#4A3728]/60 text-sm">Enter password to enable live editing mode.</p>
              </div>

              <form onSubmit={handleLogin} className="space-y-4">
                <input
                  type="password"
                  placeholder="Enter Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className={cn(
                    "w-full bg-[#FDFBF9] border rounded-2xl py-4 px-6 outline-none transition-all",
                    error ? "border-red-500 ring-2 ring-red-500/10" : "border-[#4A3728]/10 focus:border-[#B89B72]"
                  )}
                  autoFocus
                />
                {error && <p className="text-red-500 text-[10px] font-bold uppercase text-center">Invalid Credentials</p>}
                <button 
                  type="submit"
                  className="w-full bg-[#4A3728] text-white py-4 rounded-2xl font-bold uppercase tracking-widest text-[10px] hover:bg-[#5D4632] transition-all shadow-xl shadow-[#4A3728]/20"
                >
                  Unlock Editor
                </button>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
