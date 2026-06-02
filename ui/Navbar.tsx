"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";
import { useAuthStore } from "@/lib/stores/useAuthStore";
import { useRouter } from "next/dist/client/components/navigation";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const user = useAuthStore((state) => state.user);
  const router = useRouter();

  const navLinks = [
    { href: "/home", label: "HOME" },
    { href: "/events", label: "MANAGE EVENTS" },
    { href: "/guest", label: "GUEST" },
    { href: "/tasks", label: "TASKS" },
  ];
  return (
    <nav className="bg-secondary shadow-md">
      <div className="container text-black mx-auto px-4 py-3 flex justify-between items-center">
        {/* Logo */}
        <div className="navbar-links text-2xl">Need events?</div>

        {/* Desktop Menu */}
        <div className="hidden md:flex space-x-6">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => {
                router.push(link.href);
                // e.preventDefault();
                // const sectionId = link.href.slice(1);
                // const element = document.getElementById(sectionId);
                // if (element) {
                //   element.scrollIntoView({ behavior: "smooth" });
                // }
                // window.history.pushState(null, "", link.href);
                // setIsOpen(false);
              }}
              className="navbar-links block"
            >
              {link.label}
            </a>
          ))}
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
                // e.preventDefault();
                // const sectionId = link.href.slice(1);
                // const element = document.getElementById(sectionId);
                // if (element) {
                //   element.scrollIntoView({ behavior: "smooth" });
                // }
                // window.history.pushState(null, "", link.href);
                // setIsOpen(false);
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
