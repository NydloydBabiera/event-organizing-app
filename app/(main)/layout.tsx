"use client";

import NavBar from "@/ui/Navbar";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function ProtectedMain({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <main className="app-content">
      <NavBar />
      {children}
    </main>
  );
}
