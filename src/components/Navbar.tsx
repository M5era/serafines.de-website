"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";

const navLinks = [
  { label: "Leistungen", href: "/#leistungen" },
  { label: "Arbeitsweise", href: "/#arbeitsweise" },
  { label: "Team", href: "/#team" },
  { label: "Kontakt", href: "/#kontakt" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const pathname = usePathname();

  useEffect(() => {
    // 1. Maintain height variable for CSS
    const updateHeaderHeight = () => {
      const header = document.getElementById("main-header");
      if (header) {
        document.documentElement.style.setProperty("--header-height", `${header.getBoundingClientRect().height}px`);
      }
    };
    
    updateHeaderHeight();
    window.addEventListener("resize", updateHeaderHeight);
    const timeout = setTimeout(updateHeaderHeight, 100);
    
    // 2. ScrollSpy logic
    const handleScroll = () => {
      const header = document.getElementById("main-header");
      const headerHeight = header ? header.getBoundingClientRect().height : 0;
      const scrollPosition = window.scrollY + headerHeight + 10; // 10px buffer
      
      // Get all sections
      const sections = navLinks
        .map(link => link.href.replace("/#", ""))
        .map(id => document.getElementById(id))
        .filter((el): el is HTMLElement => el !== null);

      let currentActiveId = "";

      for (let i = sections.length - 1; i >= 0; i--) {
        const section = sections[i];
        const sectionTop = section.offsetTop;
        
        if (scrollPosition >= sectionTop) {
          currentActiveId = section.id;
          break;
        }
      }

      // If at absolute top, clear active section
      if (window.scrollY < 50) {
        currentActiveId = "";
      }

      setActiveSection(currentActiveId);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    // Trigger once on mount
    handleScroll();
    
    return () => {
      window.removeEventListener("resize", updateHeaderHeight);
      window.removeEventListener("scroll", handleScroll);
      clearTimeout(timeout);
    };
  }, [open]);

  // Arriving from another page with #section: jump there once the page has mounted.
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (!id) return;
    const timer = setTimeout(() => {
      const el = document.getElementById(id);
      const header = document.getElementById("main-header");
      if (!el) return;
      const top = el.getBoundingClientRect().top + window.scrollY - (header?.offsetHeight ?? 0);
      window.scrollTo({ top, behavior: "instant" });
    }, 100);
    return () => clearTimeout(timer);
  }, [pathname]);

  const handleHashClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    if (href.startsWith("/#")) {
      e.preventDefault();
      const id = href.replace("/#", "");
      setActiveSection(id); // Set instantly for snappy UI
      
      const el = document.getElementById(id);
      if (el) {
        const header = document.getElementById("main-header");
        const headerHeight = header ? header.getBoundingClientRect().height : 0;
        
        const rect = el.getBoundingClientRect();
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        const targetPosition = rect.top + scrollTop - headerHeight;
        
        window.scrollTo({
          top: targetPosition,
          behavior: "smooth"
        });
      } else {
        window.location.href = href;
      }
      setOpen(false);
    }
  };

  const scrollToTop = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (pathname === "/") {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
      setActiveSection("");
      setOpen(false);
    }
  };

  return (
    <header id="main-header" className="sticky top-0 z-50 bg-white border-b border-stone-200 shadow-sm">
      <div className="max-w-5xl mx-auto px-6 h-16 md:h-20 flex items-center justify-between">
        
        {/* Logo - Acts as Home */}
        <Link href="/" onClick={scrollToTop} className="flex-shrink-0">
          <Image
            src="/logo.jpeg"
            alt="Serafines Consult"
            width={240}
            height={72}
            className="h-10 md:h-12 w-auto -ml-4 object-contain cursor-pointer"
            priority
          />
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex gap-8 items-center h-full text-sm font-medium text-stone-700">
          {navLinks.map((link) => {
            const linkId = link.href.replace("/#", "");
            const isActive = activeSection === linkId;
            
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleHashClick(e, link.href)}
                className={`flex items-center h-full relative transition-colors hover:text-[#EE802F] ${
                  isActive
                    ? "text-[#EE802F] after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-full after:h-[3px] after:bg-[#EE802F] after:rounded-t-sm"
                    : "text-stone-700"
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        {/* Mobile Hamburger */}
        <div className="md:hidden flex items-center">
          <button
            onClick={() => setOpen(!open)}
            className="p-2 text-stone-700 hover:bg-stone-100 rounded"
            aria-label="Menü"
          >
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden absolute top-full left-0 w-full bg-white border-b border-stone-200 px-6 py-4 flex flex-col gap-5 shadow-lg">
          {navLinks.map((link) => {
            const linkId = link.href.replace("/#", "");
            const isActive = activeSection === linkId;
            
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleHashClick(e, link.href)}
                className={`text-base font-semibold ${isActive ? "text-[#EE802F]" : "text-stone-700"}`}
              >
                {link.label}
              </a>
            );
          })}
        </div>
      )}
    </header>
  );
}
