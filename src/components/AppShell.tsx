"use client";

import { NavBar } from "./NavBar";
import { EventTicker } from "./EventTicker";

export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <>
      <NavBar />
      <main className="max-w-7xl mx-auto px-4 py-6 flex-1">{children}</main>
      <EventTicker />
    </>
  );
}
