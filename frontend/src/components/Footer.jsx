import { Link } from "react-router-dom";
import { useAuth } from "@clerk/react";

export default function Footer() {
  const { isSignedIn } = useAuth();
  const year = new Date().getFullYear();

  return (
    <footer className="mt-auto border-t border-slate-200/80 bg-white/95 backdrop-blur-md">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2.5">
          <Link to={isSignedIn ? "/dashboard" : "/"} className="flex items-center gap-2">
            <img
              src="/easy-case-logo.png"
              alt="EasyCase logo"
              className="h-7 w-7 object-contain"
            />
            <span className="text-base font-bold tracking-tight text-slate-900">
              EasyCase
            </span>
          </Link>
          <span className="text-slate-300" aria-hidden="true">
            |
          </span>
          <span className="text-sm text-slate-500">
            © {year} EasyCase. All rights reserved.
          </span>
        </div>

        <nav className="flex flex-wrap items-center justify-center gap-6 text-sm font-medium text-slate-600">
          {!isSignedIn ? (
            <>
              <Link to="/" className="hover:text-slate-900 transition-colors">
                Home
              </Link>
              <Link to="/contact" className="hover:text-slate-900 transition-colors">
                Contact Us
              </Link>
              <Link to="/login" className="hover:text-slate-900 transition-colors">
                Log in
              </Link>
              <Link to="/signup" className="hover:text-slate-900 transition-colors">
                Sign up
              </Link>
            </>
          ) : (
            <>
              <Link to="/dashboard" className="hover:text-slate-900 transition-colors">
                Dashboard
              </Link>
              <Link to="/cases" className="hover:text-slate-900 transition-colors">
                Cases
              </Link>
              <Link to="/clients" className="hover:text-slate-900 transition-colors">
                Clients
              </Link>
              <Link to="/contact" className="hover:text-slate-900 transition-colors">
                Support
              </Link>
            </>
          )}
        </nav>
      </div>
    </footer>
  );
}
