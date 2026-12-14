import NavbarHome from "./NavbarHome.jsx";
import BackgroundSlideshow from "./BackgroundSlideshow.jsx";

const HIGHLIGHTS = [
  {
    title: "Case & Docket Management",
    description: "Organize case files, court numbers, and active matters in one place.",
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5 text-amber-300 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5.586a1 1 0 0 1 .707.293l5.414 5.414a1 1 0 0 1 .293.707V19a2 2 0 0 1-2 2z" />
      </svg>
    ),
  },
  {
    title: "Client Directory",
    description: "Maintain structured client profiles, contacts, and representation history.",
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5 text-sky-300 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 0 0-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 0 1 5.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 0 1 9.288 0M15 7a3 3 0 1 1-6 0 3 3 0 0 1 6 0z" />
      </svg>
    ),
  },
  {
    title: "Hearing Schedules",
    description: "Stay prepared for upcoming court appearances and critical dates.",
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5 text-emerald-300 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2z" />
      </svg>
    ),
  },
];

const COPY = {
  login: {
    badge: "EasyCase Legal Workspace",
    heading: "Welcome back to your chambers.",
    subtitle: "Sign in to access your active cases, client records, and upcoming court hearings.",
  },
  signup: {
    badge: "EasyCase for Legal Professionals",
    heading: "Modernize your legal practice.",
    subtitle: "Create your account to organize clients, track court dates, and manage every case seamlessly.",
  },
};

export default function AuthLayout({ mode = "login", children }) {
  const { badge, heading, subtitle } = COPY[mode] || COPY.login;

  return (
    <div className="min-h-screen flex flex-col bg-slate-950">
      <NavbarHome />

      <main className="relative isolate flex-1 flex items-center overflow-hidden">
        <BackgroundSlideshow
          images={["/hero-1.jpg", "/hero-2.jpg", "/hero-3.jpg"]}
          interval={5500}
          fade={900}
          overlayClassName="bg-gradient-to-br from-slate-950/90 via-slate-900/78 to-blue-950/85"
        />

        {/* Subtle ambient accents */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -left-24 -z-10 h-96 w-96 rounded-full bg-blue-500/15 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 -right-24 -z-10 h-96 w-96 rounded-full bg-amber-400/10 blur-3xl"
        />

        <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8 py-10 lg:py-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Compact intro for mobile/tablet */}
            <div className="lg:hidden text-center max-w-md mx-auto">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-1 text-xs font-medium tracking-wide text-slate-100 backdrop-blur-sm">
                <span className="h-1.5 w-1.5 rounded-full bg-amber-300" />
                {badge}
              </span>
              <h1 className="mt-3 text-3xl font-bold tracking-tight text-white">
                {heading}
              </h1>
              <p className="mt-2 text-base text-slate-200/90">
                {subtitle}
              </p>
            </div>

            {/* Full legal practice showcase for desktop */}
            <div className="hidden lg:flex lg:col-span-6 flex-col items-start">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-1.5 text-sm font-medium text-slate-100 backdrop-blur-sm">
                <span className="h-2 w-2 rounded-full bg-amber-300" />
                {badge}
              </span>

              <h1 className="mt-5 text-4xl xl:text-5xl font-bold tracking-tight text-white leading-[1.15]">
                {heading}
              </h1>

              <p className="mt-4 text-lg text-slate-200/90 leading-relaxed max-w-lg">
                {subtitle}
              </p>

              <div className="mt-8 w-full max-w-lg space-y-3.5">
                {HIGHLIGHTS.map((item) => (
                  <div
                    key={item.title}
                    className="flex items-start gap-3.5 rounded-xl border border-white/12 bg-white/8 p-4 backdrop-blur-sm"
                  >
                    <div className="mt-0.5 rounded-lg bg-white/10 p-2">
                      {item.icon}
                    </div>
                    <div>
                      <h2 className="text-base font-semibold text-white">
                        {item.title}
                      </h2>
                      <p className="mt-0.5 text-sm text-slate-300 leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Clerk Auth Card */}
            <div className="lg:col-span-6 flex justify-center lg:justify-end">
              {children}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
