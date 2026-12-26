"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import {
  Bot,
  BookOpen,
  ChevronRight,
  Headphones,
  LayoutDashboard,
  Menu,
  Search,
  ShieldCheck,
  Ticket,
  X,
  Bell,
  PanelLeftClose,
  PanelLeftOpen,
  MessageCircle,
} from "lucide-react";

const navGroups = [
  {
    label: "WORKSPACE",
    items: [
      { label: "Overview", href: "/", icon: LayoutDashboard },
      { label: "Knowledge Base", href: "/knowledge", icon: BookOpen },
      { label: "Conversations", href: "/conversations", icon: Headphones },
      { label: "Tickets", href: "/tickets", icon: Ticket },
      { label: "Customer Chat", href: "/chat", icon: MessageCircle },
    ],
  },
];

export default function DashboardShell({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(false);

  // Keep customer chat independent of the admin dashboard shell.
  const isChatRoute = pathname === "/chat" || pathname.startsWith("/chat/");

  if (isChatRoute) {
    return <>{children}</>;
  }

  const currentPage =
    navGroups
      .flatMap((group) => group.items)
      .find(
        (item) =>
          pathname === item.href ||
          (item.href !== "/" && pathname.startsWith(item.href + "/")),
      )?.label ?? "Admin";

  function renderSidebar(isCollapsed: boolean) {
    return (
      <aside
        className={`flex h-full flex-col bg-[#11182b] text-white ${
          isCollapsed ? "w-20" : "w-64"
        } transition-[width] duration-200`}
      >
        <div className="flex h-20 shrink-0 items-center gap-3 border-b border-white/10 px-5">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-500 shadow-lg shadow-indigo-950/30">
            <Bot size={22} />
          </div>

          {!isCollapsed && (
            <div className="min-w-0">
              <p className="text-[15px] font-bold tracking-wide">CREAREMIND</p>
              <p className="mt-1 text-[10px] font-medium tracking-[.18em] text-slate-400">
                ADMIN CONSOLE
              </p>
            </div>
          )}
        </div>

        <div className="flex-1 overflow-y-auto px-3 py-7">
          {navGroups.map((group) => (
            <div key={group.label}>
              {!isCollapsed && (
                <p className="mb-3 px-3 text-[10px] font-bold tracking-[.16em] text-slate-500">
                  {group.label}
                </p>
              )}

              <nav aria-label={group.label} className="space-y-1.5">
                {group.items.map(({ label, href, icon: Icon }) => {
                  const active =
                    pathname === href ||
                    (href !== "/" && pathname.startsWith(href + "/"));

                  return (
                    <Link
                      key={href}
                      href={href}
                      onClick={() => setMobileOpen(false)}
                      title={isCollapsed ? label : undefined}
                      aria-current={active ? "page" : undefined}
                      className={`group flex min-h-11 items-center gap-3 rounded-xl px-3 py-3 text-[13px] font-medium transition-colors ${
                        active
                          ? "bg-indigo-500/20 text-white ring-1 ring-inset ring-indigo-400/20"
                          : "text-slate-400 hover:bg-white/5 hover:text-white"
                      }`}
                    >
                      <Icon
                        size={19}
                        className={`shrink-0 ${
                          active
                            ? "text-indigo-300"
                            : "text-slate-400 group-hover:text-white"
                        }`}
                      />

                      {!isCollapsed && <span>{label}</span>}

                      {!isCollapsed && active && (
                        <span className="ml-auto h-1.5 w-1.5 rounded-full bg-indigo-300" />
                      )}
                    </Link>
                  );
                })}
              </nav>
            </div>
          ))}
        </div>

        <div className="shrink-0 px-3 pb-4">
          <div className="mb-3 rounded-xl border border-white/10 bg-white/5 p-3">
            <div className="flex items-center gap-2 text-xs font-semibold">
              <ShieldCheck size={16} className="shrink-0 text-emerald-400" />
              {!isCollapsed && "Workspace secure"}
            </div>

            {!isCollapsed && (
              <p className="mt-2 text-[11px] leading-5 text-slate-400">
                Your support workspace is protected.
              </p>
            )}
          </div>

          <button
            type="button"
            onClick={() => setCollapsed(!collapsed)}
            title={collapsed ? "Expand sidebar" : "Collapse sidebar"}
            aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
            className="hidden min-h-11 w-full items-center gap-3 rounded-xl px-3 py-3 text-left text-[13px] text-slate-400 transition hover:bg-white/5 hover:text-white lg:flex"
          >
            {collapsed ? (
              <PanelLeftOpen size={18} />
            ) : (
              <PanelLeftClose size={18} />
            )}
            {!isCollapsed && "Collapse sidebar"}
          </button>
        </div>
      </aside>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Desktop sidebar */}
      <div className="fixed inset-y-0 left-0 z-30 hidden lg:block">
        {renderSidebar(collapsed)}
      </div>

      {/* Mobile backdrop */}
      {mobileOpen && (
        <button
          type="button"
          aria-label="Close navigation menu"
          className="fixed inset-0 z-40 bg-slate-950/50 backdrop-blur-[2px] lg:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Mobile sidebar */}
      <div
        className={`fixed inset-y-0 left-0 z-50 transition-transform duration-300 ease-in-out lg:hidden ${
          mobileOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="relative h-full">
          {renderSidebar(false)}

          <button
            type="button"
            aria-label="Close navigation"
            onClick={() => setMobileOpen(false)}
            className="absolute right-3 top-5 rounded-lg p-2 text-slate-300 transition hover:bg-white/10 hover:text-white"
          >
            <X size={19} />
          </button>
        </div>
      </div>

      {/* Main content */}
      <div
        className={`min-h-screen transition-[margin] duration-200 ${
          collapsed ? "lg:ml-20" : "lg:ml-64"
        }`}
      >
        {/* Header */}
        <header className="sticky top-0 z-20 flex h-16 items-center justify-between border-b border-slate-200/80 bg-white/95 px-4 backdrop-blur-md sm:px-6 lg:px-8">
          <div className="flex min-w-0 items-center gap-3">
            <button
              type="button"
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen(true)}
              className="rounded-lg p-2 text-slate-600 transition hover:bg-slate-100 lg:hidden"
            >
              <Menu size={21} />
            </button>

            <div className="hidden items-center gap-2 text-xs sm:flex">
              <span className="text-slate-400">Workspace</span>
              <ChevronRight size={14} className="text-slate-300" />
              <span className="truncate font-semibold text-slate-700">
                {currentPage}
              </span>
            </div>

            <div className="flex items-center gap-2 text-sm font-bold text-slate-800 sm:hidden">
              <Bot size={19} className="text-indigo-600" />
              CREAREMIND
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-2 sm:gap-4">
            <button
              type="button"
              aria-label="Search"
              title="Search"
              className="hidden rounded-lg p-2 text-slate-500 transition hover:bg-slate-100 hover:text-indigo-600 sm:block"
            >
              <Search size={19} />
            </button>

            <button
              type="button"
              aria-label="Notifications"
              title="Notifications"
              className="relative rounded-lg p-2 text-slate-500 transition hover:bg-slate-100 hover:text-indigo-600"
            >
              <Bell size={19} />
              <span className="absolute right-2 top-2 h-1.5 w-1.5 rounded-full bg-rose-500 ring-2 ring-white" />
            </button>

            <div className="mx-1 h-8 w-px bg-slate-200" />

            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-indigo-100 text-xs font-bold text-indigo-700 ring-2 ring-indigo-50">
                SA
              </div>

              <div className="hidden sm:block">
                <p className="text-xs font-semibold text-slate-800">
                  Support Admin
                </p>
                <p className="mt-0.5 text-[10px] text-slate-400">
                  Administrator
                </p>
              </div>
            </div>
          </div>
        </header>

        <main className="mx-auto w-full max-w-[1600px] p-4 sm:p-6 lg:p-8">
          {children}
        </main>

        <footer className="px-4 pb-6 text-center text-[10px] text-slate-400 sm:px-6">
          CREAREMIND Admin Console · Frontend preview with sample data
        </footer>
      </div>
    </div>
  );
}
