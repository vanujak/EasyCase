import { Link, NavLink, useLocation } from "react-router-dom";
import { useState } from "react";
import { useAuth } from "@clerk/react";
import AppUserButton from "./AppUserButton.jsx";
import {
  getNavLinkClass,
  getMobileNavLinkClass,
  NAV_ACTION_SECONDARY,
  NAV_ACTION_PRIMARY,
} from "../constants/navStyles.js";

export default function NavbarHome() {
  const [open, setOpen] = useState(false);
  const { isSignedIn } = useAuth();
  const { pathname, hash } = useLocation();

  const isHomeActive = pathname === "/" && !hash;
  const isFeaturesActive = pathname === "/" && hash === "#features";
  const isWorkflowActive = pathname === "/" && hash === "#how-it-works";

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/95 backdrop-blur-md">
      <nav className="mx-auto max-w-6xl h-16 px-4 sm:px-6 flex items-center justify-between gap-4">
        {/* Brand */}
        <Link to="/" className="flex items-center gap-2.5 group shrink-0">
          <img
            src="/easy-case-logo.png"
            alt="EasyCase logo"
            className="h-11 w-11 object-contain transition-transform duration-200 group-hover:scale-105"
          />
          <div className="flex flex-col leading-none">
            <span className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900">
              EasyCase
            </span>
            <span className="hidden sm:block text-[10px] font-semibold uppercase tracking-widest text-slate-400 mt-0.5">
              Legal Workspace
            </span>
          </div>
        </Link>

        {/* Desktop Links (uniform spacing & consistent pill buttons) */}
        <div className="hidden lg:flex items-center gap-2">
          <Link to="/" className={getNavLinkClass(isHomeActive)}>
            Home
          </Link>
          <Link to="/#features" className={getNavLinkClass(isFeaturesActive)}>
            Features
          </Link>
          <Link to="/#how-it-works" className={getNavLinkClass(isWorkflowActive)}>
            How It Works
          </Link>
          <NavLink to="/contact" className={({ isActive }) => getNavLinkClass(isActive)}>
            Contact Us
          </NavLink>
        </div>

        {/* Desktop Actions */}
        <div className="hidden lg:flex items-center gap-2 shrink-0">
          {!isSignedIn ? (
            <>
              <NavLink
                to="/login"
                className={({ isActive }) =>
                  `${NAV_ACTION_SECONDARY} ${
                    isActive ? "!border-slate-900 !bg-slate-100 !text-slate-900" : ""
                  }`
                }
              >
                Log in
              </NavLink>
              <NavLink
                to="/signup"
                className={({ isActive }) =>
                  `${NAV_ACTION_PRIMARY} ${isActive ? "ring-2 ring-slate-900/20" : ""}`
                }
              >
                Sign up
              </NavLink>
            </>
          ) : (
            <>
              <NavLink to="/dashboard" className={NAV_ACTION_PRIMARY}>
                <span>Dashboard</span>
                <svg viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4 opacity-85">
                  <path
                    fillRule="evenodd"
                    d="M3 10a.75.75 0 0 1 .75-.75h10.638L10.23 5.29a.75.75 0 1 1 1.04-1.08l5.5 5.25a.75.75 0 0 1 0 1.08l-5.5 5.25a.75.75 0 1 1-1.04-1.08l4.158-3.96H3.75A.75.75 0 0 1 3 10Z"
                    clipRule="evenodd"
                  />
                </svg>
              </NavLink>
              <div className="pl-1">
                <AppUserButton afterSignOutUrl="/" />
              </div>
            </>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          className="lg:hidden p-2 rounded-xl text-slate-700 hover:bg-slate-100 transition-colors"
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
        className={`lg:hidden border-t border-slate-200/80 bg-white overflow-hidden transition-all duration-300 ease-in-out ${
          open ? "max-h-[28rem] opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="mx-auto max-w-6xl px-4 py-3 flex flex-col gap-2">
          <Link
            to="/"
            onClick={() => setOpen(false)}
            className={getMobileNavLinkClass(isHomeActive)}
          >
            Home
          </Link>
          <Link
            to="/#features"
            onClick={() => setOpen(false)}
            className={getMobileNavLinkClass(isFeaturesActive)}
          >
            Features
          </Link>
          <Link
            to="/#how-it-works"
            onClick={() => setOpen(false)}
            className={getMobileNavLinkClass(isWorkflowActive)}
          >
            How It Works
          </Link>
          <NavLink
            to="/contact"
            onClick={() => setOpen(false)}
            className={({ isActive }) => getMobileNavLinkClass(isActive)}
          >
            Contact Us
          </NavLink>

          <div className="mt-1 pt-3 border-t border-slate-100 flex flex-col gap-2">
            {!isSignedIn ? (
              <div className="grid grid-cols-2 gap-2">
                <NavLink
                  to="/login"
                  onClick={() => setOpen(false)}
                  className={`${NAV_ACTION_SECONDARY} w-full py-2.5`}
                >
                  Log in
                </NavLink>
                <NavLink
                  to="/signup"
                  onClick={() => setOpen(false)}
                  className={`${NAV_ACTION_PRIMARY} w-full py-2.5`}
                >
                  Sign up
                </NavLink>
              </div>
            ) : (
              <div className="flex items-center justify-between gap-2">
                <NavLink
                  to="/dashboard"
                  onClick={() => setOpen(false)}
                  className={`${NAV_ACTION_PRIMARY} flex-1 py-2.5`}
                >
                  Go to Dashboard
                </NavLink>
                <AppUserButton afterSignOutUrl="/" />
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
