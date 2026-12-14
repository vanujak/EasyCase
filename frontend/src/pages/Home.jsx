import { useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { useAuth } from "@clerk/react";
import NavbarHome from "../components/NavbarHome.jsx";
import ThemeBackdrop from "../components/ThemeBackdrop.jsx";

const FEATURES = [
  {
    title: "Case & Docket Management",
    description:
      "Track case numbers, courts, districts, case types, and open or closed statuses in one structured workspace.",
    icon: (
      <svg viewBox="0 0 24 24" className="h-6 w-6 text-slate-900" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M9 12h6m-6 4h6m2 5H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5.586a1 1 0 0 1 .707.293l5.414 5.414a1 1 0 0 1 .293.707V19a2 2 0 0 1-2 2z"
        />
      </svg>
    ),
  },
  {
    title: "Client Directory",
    description:
      "Maintain organized client profiles with contact details and searchable records tied directly to active cases.",
    icon: (
      <svg viewBox="0 0 24 24" className="h-6 w-6 text-slate-900" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M17 20h5v-2a3 3 0 0 0-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 0 1 5.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 0 1 9.288 0M15 7a3 3 0 1 1-6 0 3 3 0 0 1 6 0z"
        />
      </svg>
    ),
  },
  {
    title: "Hearing Schedules",
    description:
      "Keep upcoming court appearances front and center on your dashboard so critical dates are never missed.",
    icon: (
      <svg viewBox="0 0 24 24" className="h-6 w-6 text-slate-900" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2z"
        />
      </svg>
    ),
  },
];

const STEPS = [
  {
    step: "01",
    title: "Create your account",
    description: "Sign up securely and get started with your private legal workspace in seconds.",
  },
  {
    step: "02",
    title: "Set up your lawyer profile",
    description: "Add your BAR Association registration and contact details to activate your chambers.",
  },
  {
    step: "03",
    title: "Manage cases & hearings",
    description: "Add clients, open case records, and monitor upcoming court dates from your dashboard.",
  },
];

export default function Home() {
  const { isSignedIn } = useAuth();
  const { hash } = useLocation();

  useEffect(() => {
    if (!hash) return;
    const target = document.getElementById(hash.slice(1));
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  }, [hash]);

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900">
      <NavbarHome />

      {/* Hero Section */}
      <section className="relative isolate overflow-hidden bg-slate-950">
        <ThemeBackdrop />

        <div className="mx-auto max-w-6xl px-4 sm:px-6 py-20 lg:py-28">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Hero Copy */}
            <div className="lg:col-span-7">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-1.5 text-sm font-medium text-slate-100 backdrop-blur-sm">
                <span className="h-2 w-2 rounded-full bg-amber-300" />
                Built for Legal Professionals
              </span>

              <h1 className="mt-6 text-4xl sm:text-5xl lg:text-[3.35rem] font-bold tracking-tight text-white leading-[1.1]">
                Manage cases, clients, and hearings with clarity.
              </h1>

              <p className="mt-5 text-lg sm:text-xl text-slate-200/90 leading-relaxed max-w-2xl">
                EasyCase brings your active dockets, client directory, and upcoming court appearances
                into one focused, reliable workspace.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                {!isSignedIn ? (
                  <>
                    <Link
                      to="/signup"
                      className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3.5 text-base font-semibold text-slate-950 shadow-lg hover:bg-slate-100 transition-colors"
                    >
                      <span>Get Started</span>
                      <svg viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5">
                        <path
                          fillRule="evenodd"
                          d="M3 10a.75.75 0 0 1 .75-.75h10.638L10.23 5.29a.75.75 0 1 1 1.04-1.08l5.5 5.25a.75.75 0 0 1 0 1.08l-5.5 5.25a.75.75 0 1 1-1.04-1.08l4.158-3.96H3.75A.75.75 0 0 1 3 10Z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </Link>
                    <Link
                      to="/login"
                      className="inline-flex items-center rounded-xl border border-white/25 bg-white/10 px-6 py-3.5 text-base font-semibold text-white backdrop-blur-sm hover:bg-white/15 transition-colors"
                    >
                      Log in
                    </Link>
                  </>
                ) : (
                  <Link
                    to="/dashboard"
                    className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3.5 text-base font-semibold text-slate-950 shadow-lg hover:bg-slate-100 transition-colors"
                  >
                    <span>Open Dashboard</span>
                    <svg viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5">
                      <path
                        fillRule="evenodd"
                        d="M3 10a.75.75 0 0 1 .75-.75h10.638L10.23 5.29a.75.75 0 1 1 1.04-1.08l5.5 5.25a.75.75 0 0 1 0 1.08l-5.5 5.25a.75.75 0 1 1-1.04-1.08l4.158-3.96H3.75A.75.75 0 0 1 3 10Z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </Link>
                )}
                <Link
                  to="/contact"
                  className="inline-flex items-center px-4 py-3.5 text-base font-medium text-slate-300 hover:text-white transition-colors"
                >
                  Contact Us →
                </Link>
              </div>
            </div>

            {/* Workspace Preview Card */}
            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-white/15 bg-white/8 p-5 sm:p-6 backdrop-blur-md shadow-2xl">
                <div className="flex items-center justify-between border-b border-white/10 pb-4">
                  <div className="flex items-center gap-2.5">
                    <div className="h-3 w-3 rounded-full bg-emerald-400" />
                    <span className="text-sm font-semibold text-white">Chambers Overview</span>
                  </div>
                  <span className="rounded-full bg-white/10 px-2.5 py-0.5 text-xs font-medium text-slate-200">
                    Workspace
                  </span>
                </div>

                <div className="mt-5 space-y-3">
                  <div className="rounded-xl border border-white/10 bg-slate-900/60 p-4">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-medium uppercase tracking-wider text-slate-400">
                        Active Dockets
                      </span>
                      <span className="text-xs font-semibold text-emerald-300">Organized</span>
                    </div>
                    <p className="mt-1.5 text-base font-semibold text-white">
                      District &amp; Magistrate Court Cases
                    </p>
                    <p className="mt-1 text-sm text-slate-300">
                      Filter by court, status, or client in seconds.
                    </p>
                  </div>

                  <div className="rounded-xl border border-white/10 bg-slate-900/60 p-4">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-medium uppercase tracking-wider text-slate-400">
                        Upcoming Hearings
                      </span>
                      <span className="text-xs font-semibold text-amber-300">Daily View</span>
                    </div>
                    <p className="mt-1.5 text-base font-semibold text-white">
                      Chronological Hearing Timeline
                    </p>
                    <p className="mt-1 text-sm text-slate-300">
                      Surface next court dates automatically from open matters.
                    </p>
                  </div>

                  <div className="rounded-xl border border-white/10 bg-slate-900/60 p-4">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-medium uppercase tracking-wider text-slate-400">
                        Client Records
                      </span>
                      <span className="text-xs font-semibold text-sky-300">Unified</span>
                    </div>
                    <p className="mt-1.5 text-base font-semibold text-white">
                      Verified Lawyer &amp; Client Profiles
                    </p>
                    <p className="mt-1 text-sm text-slate-300">
                      Keep contacts, case links, and BAR credentials in sync.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Features */}
      <section id="features" className="scroll-mt-20 py-16 sm:py-20 bg-white">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-widest text-slate-500">
              Practice Essentials
            </p>
            <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
              Everything you need to run a focused legal practice.
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
            {FEATURES.map((feature) => (
              <div
                key={feature.title}
                className="rounded-2xl border border-slate-200/90 bg-slate-50/50 p-6 hover:border-slate-300 hover:bg-white hover:shadow-md transition-all"
              >
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-slate-100 border border-slate-200">
                  {feature.icon}
                </div>
                <h3 className="mt-4 text-lg font-bold text-slate-900">{feature.title}</h3>
                <p className="mt-2 text-base text-slate-600 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="scroll-mt-20 py-16 sm:py-20 bg-slate-50 border-y border-slate-200/80">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-widest text-slate-500">
              Simple Onboarding
            </p>
            <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
              From sign-up to active chambers in minutes.
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
            {STEPS.map((item) => (
              <div
                key={item.step}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs"
              >
                <span className="inline-flex items-center rounded-lg bg-slate-900 px-2.5 py-1 text-xs font-bold tracking-wider text-white">
                  STEP {item.step}
                </span>
                <h3 className="mt-4 text-lg font-bold text-slate-900">{item.title}</h3>
                <p className="mt-2 text-base text-slate-600 leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-16 bg-white">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="rounded-2xl bg-slate-900 px-6 py-12 sm:px-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 shadow-xl">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
                Ready to streamline your case management?
              </h2>
              <p className="mt-2 text-base text-slate-300 max-w-xl">
                Start organizing clients, cases, and court dates in your EasyCase workspace today.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <Link
                to={isSignedIn ? "/dashboard" : "/signup"}
                className="rounded-xl bg-white px-5 py-3 text-sm sm:text-base font-semibold text-slate-950 hover:bg-slate-100 transition-colors"
              >
                {isSignedIn ? "Go to Dashboard" : "Create Account"}
              </Link>
              <Link
                to="/contact"
                className="rounded-xl border border-white/20 px-5 py-3 text-sm sm:text-base font-semibold text-white hover:bg-white/10 transition-colors"
              >
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="mt-auto border-t border-slate-200 bg-slate-50">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <img src="/easy-case-logo.png" alt="EasyCase logo" className="h-8 w-8 object-contain" />
            <span className="text-base font-bold text-slate-900">EasyCase</span>
            <span className="text-sm text-slate-500">
              © {new Date().getFullYear()} EasyCase
            </span>
          </div>
          <div className="flex items-center gap-5 text-sm font-medium text-slate-600">
            <Link to="/contact" className="hover:text-slate-900 transition-colors">
              Contact Us
            </Link>
            {!isSignedIn ? (
              <>
                <Link to="/login" className="hover:text-slate-900 transition-colors">
                  Log in
                </Link>
                <Link to="/signup" className="hover:text-slate-900 transition-colors">
                  Sign up
                </Link>
              </>
            ) : (
              <Link to="/dashboard" className="hover:text-slate-900 transition-colors">
                Dashboard
              </Link>
            )}
          </div>
        </div>
      </footer>
    </div>
  );
}
