"use client";

import { useState } from "react";
import { FolderKanban, Home, ListTodo, LogOut, Menu, Users, X } from "lucide-react";
import { useAuthStore } from "@/lib/stores/useAuthStore";
import { useRouter } from "next/dist/client/components/navigation";
import Button from "./Button";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const user = useAuthStore((state) => state.user);
  const router = useRouter();
  
  const handleLogout = () => {
  document.cookie = "token=; path=/; max-age=0; SameSite=Lax";

  useAuthStore.getState().clearUser;

  router.push("/login");
};

  const navLinks = [
    { href: "/home", label: "HOME", icon: Home },
    { href: "/events", label: "MANAGE EVENTS", icon: FolderKanban},
    { href: "/guest", label: "GUEST", icon: Users },
    { href: "/tasks", label: "TASKS", icon: ListTodo },
  ];
  return (
    <nav className="bg-secondary shadow-md">
      <div className="container text-black mx-auto px-4 py-3 flex justify-between items-center">
        {/* Logo */}
        <div className="navbar-links text-2xl">Need events?</div>

        {/* Desktop Menu */}
        <div className="hidden md:flex space-x-6">
          {navLinks.map((link) => {
            const Icon = link.icon as React.ElementType;;

            return (
              <a
                key={link.href}
                href={link.href}
                className="navbar-links"
              >
                <Icon size={18} />
                <span>{link.label}</span>
              </a>
            );
          })}
          <Button className="navbar-links" onClick={handleLogout} icon={<LogOut />}>Logout</Button>
        </div>

        {/* Mobile Button */}
        <button
          className="md:hidden text-gray-700"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden px-4 pb-4 space-y-3">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => {
                router.push(link.href);
              }}
              className="navbar-links block"
            >
              {link.label}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
}
