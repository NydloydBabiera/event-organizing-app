"use client";

import NavBar from "@/ui/Navbar";
import Notification from "@/ui/Notification";


export default function ProtectedMain({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <main className="app-content">
      <NavBar />
      {children}
      <Notification />
    </main>
  );
}
