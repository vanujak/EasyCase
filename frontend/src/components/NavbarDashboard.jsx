import { Link, NavLink } from "react-router-dom";
import { useState } from "react";
import AppUserButton from "./AppUserButton.jsx";
import { useLawyerProfile } from "../context/AuthContext.jsx";

const NAV_ITEMS = [
  {
    to: "/dashboard",
    label: "Dashboard",
    icon: (
      <svg viewBox="0 0 24 24" className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.9">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M3 10.5 12 3l9 7.5M5 9.5V19a1 1 0 0 0 1 1h4.5v-5.5h3V20H18a1 1 0 0 0 1-1V9.5"
        />
      </svg>
    ),
  },
  {
    to: "/cases",
    label: "Cases",
    icon: (
      <svg viewBox="0 0 24 24" className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.9">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M9 6V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v1m-9 0h12a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2Z"
        />
      </svg>
    ),
  },
  {
    to: "/clients",
    label: "Clients",
    icon: (
      <svg viewBox="0 0 24 24" className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.9">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M17 20h4v-2a3 3 0 0 0-5.2-2.04M17 20H7m10 0v-2c0-.66-.13-1.29-.36-1.86M7 20H3v-2a3 3 0 0 1 5.2-2.04M7 20v-2c0-.66.13-1.29.36-1.86m0 0a5 5 0 0 1 9.28 0M15 7a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"
        />
      </svg>
    ),
  },
];

export default function NavbarDashboard() {
  const [open, setOpen] = useState(false);
  const { profile } = useLawyerProfile();

  const desktopLinkClass = ({ isActive }) =>
    `inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-sm transition-all ${
      isActive
        ? "bg-white text-slate-900 font-semibold shadow-xs"
        : "text-slate-600 hover:text-slate-900 hover:bg-white/60 font-medium"
    }`;

  const mobileLinkClass = ({ isActive }) =>
    `flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-sm transition-colors ${
      isActive
        ? "bg-slate-900 text-white font-semibold"
        : "text-slate-700 hover:bg-slate-100 font-medium"
    }`;

  return (
    <header className="border-b border-slate-200/80 bg-white/95 backdrop-blur-md">
      <nav className="mx-auto max-w-6xl h-16 px-4 sm:px-6 flex items-center justify-between gap-4">
        {/* Brand */}
        <Link to="/dashboard" className="flex items-center gap-2.5 group shrink-0">
          <img
            src="/easy-case-logo.png"
            alt="EasyCase logo"
            className="h-11 w-11 object-contain transition-transform duration-200 group-hover:scale-105"
          />
          <div className="flex items-center gap-2">
            <span className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900">
              EasyCase
            </span>
            <span className="hidden sm:inline-flex items-center rounded-full bg-slate-100 border border-slate-200 px-2.5 py-0.5 text-[11px] font-semibold text-slate-600">
              Workspace
            </span>
          </div>
        </Link>

        {/* Desktop Segmented Navigation */}
        <div className="hidden md:flex items-center gap-1 rounded-xl bg-slate-100/90 p-1 border border-slate-200/70">
          {NAV_ITEMS.map(({ to, label, icon }) => (
            <NavLink key={to} to={to} className={desktopLinkClass}>
              {icon}
              <span>{label}</span>
            </NavLink>
          ))}
        </div>

        {/* Desktop Account Area */}
        <div className="hidden md:flex items-center gap-3 shrink-0">
          {profile?.name && (
            <div className="hidden lg:flex flex-col items-end leading-tight">
              <span className="text-sm font-semibold text-slate-800 max-w-[160px] truncate">
                {profile.name}
              </span>
              {profile.barRegNo && (
                <span className="text-[11px] font-medium text-slate-500">
                  {profile.barRegNo}
                </span>
              )}
            </div>
          )}
          <div className="pl-1">
            <AppUserButton afterSignOutUrl="/login" />
          </div>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          className="md:hidden p-2 rounded-xl text-slate-700 hover:bg-slate-100 transition-colors"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          <svg className="w-6 h-6 fill-current" viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg">
            <rect
              className={`origin-center transition-all duration-300 ease-out ${
                open ? "translate-y-0 rotate-45" : "-translate-y-[5px]"
              }`}
              y="7"
              width="16"
              height="2"
              rx="1"
            />
            <rect
              className={`origin-center transition-all duration-300 ease-out ${
                open ? "opacity-0 scale-0" : "opacity-100 scale-100"
              }`}
              y="7"
              width="16"
              height="2"
              rx="1"
            />
            <rect
              className={`origin-center transition-all duration-300 ease-out ${
                open ? "translate-y-0 -rotate-45" : "translate-y-[5px]"
              }`}
              y="7"
              width="16"
              height="2"
              rx="1"
            />
          </svg>
        </button>
      </nav>

      {/* Mobile Menu */}
      <div
        className={`md:hidden border-t border-slate-200/80 bg-white overflow-hidden transition-all duration-300 ease-in-out ${
          open ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="mx-auto max-w-6xl px-4 py-3 flex flex-col gap-1.5">
          {NAV_ITEMS.map(({ to, label, icon }) => (
            <NavLink
              key={to}
              to={to}
              onClick={() => setOpen(false)}
              className={mobileLinkClass}
            >
              {icon}
              <span>{label}</span>
            </NavLink>
          ))}

          <div className="mt-2 pt-3 flex items-center justify-between border-t border-slate-100">
            <div className="flex flex-col leading-tight">
              <span className="text-sm font-semibold text-slate-800">
                {profile?.name || "Account"}
              </span>
              {profile?.barRegNo && (
                <span className="text-xs text-slate-500">{profile.barRegNo}</span>
              )}
            </div>
            <AppUserButton afterSignOutUrl="/login" />
          </div>
        </div>
      </div>
    </header>
  );
}
