"use client";

import React from "react";
import { useAppStore } from "@/components/AppProviders";
import { AdminDashboard } from "@/components/AdminDashboard";
import { AdminLoginView } from "@/components/AdminLoginView";
import { ChronosBackdrop } from "@/components/ChronosBackdrop";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { SprintRulesModal } from "@/components/SprintRulesModal";

export default function AdminPage() {
  const { isAdminAuthenticated, authChecked, hydrated } = useAppStore();

  return (
    <div className="relative flex min-h-screen flex-col">
      <ChronosBackdrop />
      <Navbar />

      <main className="relative z-10 flex flex-1 flex-col">
        {!hydrated || !authChecked ? (
          <div className="flex flex-1 items-center justify-center py-20 font-mono text-xs tracking-widest text-[var(--chrono-brass)] uppercase">
            SYNCHRONIZING TIMEKEEPER&apos;S LOG...
          </div>
        ) : isAdminAuthenticated ? (
          <AdminDashboard />
        ) : (
          <AdminLoginView />
        )}
      </main>

      <Footer />
      <SprintRulesModal />
    </div>
  );
}
