"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Search, LogOut, Menu, X, Plus, Compass, BookOpen, FileCode, LayoutDashboard } from "lucide-react";
import { ThemeToggle } from "../ui/theme-toggle";
import { BrandLogo } from "../ui/brand-logo";
import { cn } from "@/lib/utils";
import { UserProfile } from "@/data/types";
import { getCurrentUser, logoutUser } from "@/data/auth";

export function TopNav() {
  const pathname = usePathname();
  const router = useRouter();
  const currentPath = pathname || "/";
  const [user, setUser] = useState<UserProfile | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);

  useEffect(() => {
    const handleGlobalKey = (e: KeyboardEvent) => {
      if (e.key !== "/" || e.metaKey || e.ctrlKey || e.altKey) return;
      const target = e.target as HTMLElement | null;
      const tag = target?.tagName?.toLowerCase();
      if (
        tag === "input" ||
        tag === "textarea" ||
        tag === "select" ||
        target?.isContentEditable ||
        target?.closest(".cm-editor")
      ) {
        return;
      }
      e.preventDefault();
      if (currentPath === "/explore") {
        document.getElementById("explore-search-input")?.focus();
      } else {
        router.push("/explore?focus=1");
      }
    };
    window.addEventListener("keydown", handleGlobalKey);
    return () => window.removeEventListener("keydown", handleGlobalKey);
  }, [currentPath, router]);

  useEffect(() => {
    getCurrentUser()
      .then(setUser)
      .catch(() => setUser(null));
  }, [pathname]);

  // Close mobile drawer on route transition
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  const handleLogout = async () => {
    await logoutUser();
    setUser(null);
  };

  const navLinks = [
    { href: "/", label: "Create Paste", exact: true, icon: Plus },
    { href: "/explore", label: "Explore", exact: false, icon: Compass },
    { href: "/blog", label: "Blog", exact: false, icon: BookOpen },
    { href: "/docs", label: "Docs", exact: false, icon: FileCode },
  ];

  if (user) {
    navLinks.push({ href: "/dashboard", label: "Dashboard", exact: false, icon: LayoutDashboard });
  }

  return (
    <header className="w-full px-space-lg md:px-margin-lg h-12 flex items-center justify-between border-b border-outline-variant sticky top-0 z-50 bg-surface-container-lowest">
      {/* Brand & Nav */}
      <div className="flex items-center gap-space-lg">
        <BrandLogo showDomain size="md" />

        {/* Center Nav Links (Desktop) */}
        <nav className="hidden md:flex items-center gap-space-md ml-space-md">
          {navLinks.map((link) => {
            const isActive = link.exact
              ? currentPath === link.href
              : currentPath.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "text-label-md transition-colors duration-150 pb-1 font-medium",
                  isActive
                    ? "text-primary border-b-2 border-primary font-semibold"
                    : "text-on-surface-variant hover:text-on-surface"
                )}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Right Controls */}
      <div className="flex items-center gap-space-sm">
        <Link
          href="/explore"
          className="hidden sm:flex items-center gap-2 px-2.5 py-1 bg-surface-container-low border border-outline-variant rounded text-on-surface-variant hover:text-on-surface hover:bg-surface-container transition-colors text-[12px] font-sans"
        >
          <Search className="w-3.5 h-3.5 text-outline" />
          <span>Search pastes</span>
          <kbd className="px-1.5 py-0.5 bg-surface-container-lowest border border-outline-variant rounded text-[10px] font-mono text-outline">
            /
          </kbd>
        </Link>

        <ThemeToggle />

        <div className="h-4 w-[1px] bg-outline-variant mx-0.5 sm:mx-1" />

        {user ? (
          <div className="flex items-center gap-1.5 sm:gap-2">
            <Link
              href="/dashboard"
              className="flex items-center gap-1.5 px-2 py-1 bg-surface-container-low border border-outline-variant rounded hover:bg-surface-container transition-colors text-body-sm font-medium"
            >
              <div className="w-5 h-5 rounded bg-primary text-on-primary flex items-center justify-center text-[10px] font-mono font-bold">
                {user.displayName.slice(0, 2).toUpperCase()}
              </div>
              <span className="font-mono text-[12px] text-on-surface hidden sm:inline">
                @{user.displayName}
              </span>
              <span className="px-1 py-0.2 bg-secondary-fixed text-on-secondary-fixed text-[9px] font-mono rounded font-semibold hidden sm:inline">
                {user.role === "admin" ? "ADMIN" : "DEV"}
              </span>
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              title="Log Out"
              className="min-w-[44px] min-h-[44px] sm:min-w-[36px] sm:min-h-[36px] flex items-center justify-center rounded text-on-surface-variant hover:text-error transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              aria-label="Log out"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        ) : (
          <div className="flex items-center gap-1 sm:gap-space-xs">
            <Link
              href="/login"
              className="px-2 sm:px-space-md py-1 text-label-md text-on-surface hover:text-primary transition-colors font-medium text-xs sm:text-sm"
            >
              Log In
            </Link>
            <Link
              href="/register"
              className="px-2.5 sm:px-space-md py-1 bg-primary text-on-primary rounded text-label-md font-medium hover:bg-primary-container active:scale-[0.99] transition-all text-xs sm:text-sm"
            >
              Sign Up
            </Link>
          </div>
        )}

        {/* Mobile Hamburger Toggle */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden min-w-[44px] min-h-[44px] flex items-center justify-center rounded text-on-surface-variant hover:text-on-surface hover:bg-surface-container transition-colors ml-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileMenuOpen}
        >
          {mobileMenuOpen ? <X className="w-5 h-5 text-primary" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Slide-Down Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-12 left-0 w-full bg-surface-container-lowest border-b border-outline-variant shadow-xl py-3 px-4 space-y-2 animate-popover z-50 max-h-[calc(100dvh-3rem)] overflow-y-auto overscroll-contain">
          <div className="space-y-1">
            {navLinks.map((link) => {
              const Icon = link.icon;
              const isActive = link.exact
                ? currentPath === link.href
                : currentPath.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={cn(
                    "flex items-center gap-3 px-3 py-2.5 min-h-[44px] rounded-lg text-sm font-medium transition-colors",
                    isActive
                      ? "bg-primary/10 text-primary font-semibold"
                      : "text-on-surface-variant hover:text-on-surface hover:bg-surface-container"
                  )}
                >
                  <Icon className="w-4 h-4 text-primary shrink-0" />
                  <span>{link.label}</span>
                </Link>
              );
            })}
          </div>

          <div className="pt-2 border-t border-outline-variant">
            <Link
              href="/explore"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-between px-3 py-2.5 min-h-[44px] rounded-lg bg-surface-container-low border border-outline-variant text-xs text-on-surface-variant hover:text-on-surface"
            >
              <div className="flex items-center gap-2">
                <Search className="w-3.5 h-3.5 text-outline" />
                <span>Quick search pastes...</span>
              </div>
              <span className="font-mono text-[10px] text-outline">Tap</span>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
