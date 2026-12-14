import { Link, NavLink } from "react-router-dom";
import { useState } from "react";
import { useAuth } from "@clerk/react";
import AppUserButton from "./AppUserButton.jsx";

export default function NavbarHome() {
  const [open, setOpen] = useState(false);
  const { isSignedIn } = useAuth();

  const navLinkClass = ({ isActive }) =>
    `px-3.5 py-2 rounded-xl text-sm font-medium transition-colors ${
      isActive
        ? "bg-slate-100 text-slate-900 font-semibold"
        : "text-slate-600 hover:text-slate-900 hover:bg-slate-100/70"
    }`;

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

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-1.5">
          <NavLink to="/" end className={navLinkClass}>
            Home
          </NavLink>
          <NavLink to="/contact" className={navLinkClass}>
            Contact Us
          </NavLink>
        </div>

        {/* Desktop Actions */}
        <div className="hidden md:flex items-center gap-2.5 shrink-0">
          {!isSignedIn ? (
            <>
              <NavLink
                to="/login"
                className={({ isActive }) =>
                  `px-4 py-2 rounded-xl text-sm font-semibold border transition-colors ${
                    isActive
                      ? "border-slate-900 bg-slate-100 text-slate-900"
                      : "border-slate-200 text-slate-700 hover:text-slate-900 hover:border-slate-300 hover:bg-slate-50"
                  }`
                }
              >
                Log in
              </NavLink>
              <NavLink
                to="/signup"
                className={({ isActive }) =>
                  `px-4 py-2 rounded-xl text-sm font-semibold shadow-xs transition-colors ${
                    isActive
                      ? "bg-slate-800 text-white ring-2 ring-slate-900/20"
                      : "bg-slate-900 text-white hover:bg-slate-800"
                  }`
                }
              >
                Sign up
              </NavLink>
            </>
          ) : (
            <>
              <NavLink
                to="/dashboard"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-semibold bg-slate-900 text-white hover:bg-slate-800 shadow-xs transition-colors"
              >
                <span>Dashboard</span>
                <svg
                  viewBox="0 0 20 20"
                  fill="currentColor"
                  className="w-4 h-4 opacity-80"
                >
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
          <NavLink to="/" end onClick={() => setOpen(false)} className={navLinkClass}>
            Home
          </NavLink>
          <NavLink to="/contact" onClick={() => setOpen(false)} className={navLinkClass}>
            Contact Us
          </NavLink>

          <div className="mt-2 pt-3 border-t border-slate-100 flex flex-col gap-2">
            {!isSignedIn ? (
              <div className="grid grid-cols-2 gap-2">
                <NavLink
                  to="/login"
                  onClick={() => setOpen(false)}
                  className="text-center px-4 py-2.5 rounded-xl text-sm font-semibold border border-slate-200 text-slate-800 hover:bg-slate-50 transition-colors"
                >
                  Log in
                </NavLink>
                <NavLink
                  to="/signup"
                  onClick={() => setOpen(false)}
                  className="text-center px-4 py-2.5 rounded-xl text-sm font-semibold bg-slate-900 text-white hover:bg-slate-800 transition-colors"
                >
                  Sign up
                </NavLink>
              </div>
            ) : (
              <div className="flex items-center justify-between gap-3">
                <NavLink
                  to="/dashboard"
                  onClick={() => setOpen(false)}
                  className="flex-1 text-center px-4 py-2.5 rounded-xl text-sm font-semibold bg-slate-900 text-white hover:bg-slate-800 transition-colors"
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
