import { useState } from "react";
import { useAuth } from "@clerk/react";
import NavbarHome from "../components/NavbarHome.jsx";
import NavbarDashboard from "../components/NavbarDashboard.jsx";
import ThemeBackdrop from "../components/ThemeBackdrop.jsx";

const SUPPORT_TOPICS = [
  {
    title: "Onboarding & Profile Setup",
    description: "Assistance with account activation, lawyer profile details, and BAR registration.",
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5 text-amber-300 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z" />
      </svg>
    ),
  },
  {
    title: "Workspace Support",
    description: "Questions about managing cases, client records, and upcoming court hearings.",
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5 text-sky-300 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5.586a1 1 0 0 1 .707.293l5.414 5.414a1 1 0 0 1 .293.707V19a2 2 0 0 1-2 2z" />
      </svg>
    ),
  },
  {
    title: "General Inquiries",
    description: "Reach out with feedback, feature requests, or questions about EasyCase for your chambers.",
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5 text-emerald-300 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25m19.5 0v.243a2.25 2.25 0 0 1-1.07 1.916l-7.5 4.615a2.25 2.25 0 0 1-2.36 0L3.32 8.91a2.25 2.25 0 0 1-1.07-1.916V6.75" />
      </svg>
    ),
  },
];

const INITIAL_FORM = {
  name: "",
  email: "",
  phone: "",
  subject: "",
  message: "",
};

export default function Contact() {
  const { isSignedIn } = useAuth();
  const [form, setForm] = useState(INITIAL_FORM);
  const [submitted, setSubmitted] = useState(false);

  const onChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  };

  const onSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setForm(INITIAL_FORM);
  };

  const inputClass =
    "w-full rounded-xl border border-slate-300 bg-slate-50/70 px-4 py-2.5 text-base text-slate-900 placeholder:text-slate-400 focus:border-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-slate-900/15 transition";

  return (
    <div className="min-h-screen flex flex-col bg-slate-950">
      {isSignedIn ? <NavbarDashboard /> : <NavbarHome />}

      <main className="relative isolate flex-1 flex items-center overflow-hidden">
        <ThemeBackdrop />

        <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 py-12 lg:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left Intro & Support Topics */}
            <div className="lg:col-span-5 flex flex-col items-start">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-1.5 text-sm font-medium text-slate-100 backdrop-blur-sm">
                <span className="h-2 w-2 rounded-full bg-amber-300" />
                EasyCase Support
              </span>

              <h1 className="mt-5 text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white leading-[1.15]">
                Get in touch with our team.
              </h1>

              <p className="mt-4 text-base sm:text-lg text-slate-200/90 leading-relaxed">
                Send us your questions about onboarding, case management workflows, or your chambers workspace and we&apos;ll get back to you.
              </p>

              <div className="mt-8 hidden lg:flex w-full flex-col gap-3.5">
                {SUPPORT_TOPICS.map((topic) => (
                  <div
                    key={topic.title}
                    className="flex items-start gap-3.5 rounded-xl border border-white/12 bg-white/8 p-4 backdrop-blur-sm"
                  >
                    <div className="mt-0.5 rounded-lg bg-white/10 p-2">
                      {topic.icon}
                    </div>
                    <div>
                      <h2 className="text-base font-semibold text-white">
                        {topic.title}
                      </h2>
                      <p className="mt-0.5 text-sm text-slate-300 leading-relaxed">
                        {topic.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Contact Form Card */}
            <div className="lg:col-span-7">
              <div className="rounded-2xl border border-white/25 bg-white/95 backdrop-blur-md p-7 sm:p-9 shadow-2xl">
                <h2 className="text-2xl sm:text-[1.65rem] font-bold tracking-tight text-slate-900">
                  Send us a message
                </h2>
                <p className="mt-1 text-base text-slate-600">
                  Fill out the details below and our team will review your inquiry.
                </p>

                {submitted ? (
                  <div className="mt-8 rounded-xl border border-emerald-200 bg-emerald-50 p-6 text-center">
                    <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
                      <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2">
                        <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" />
                      </svg>
                    </div>
                    <h3 className="mt-3 text-lg font-bold text-slate-900">
                      Message received
                    </h3>
                    <p className="mt-1 text-sm sm:text-base text-slate-600">
                      Thank you for reaching out. Note that form submission is currently UI-only in this preview.
                    </p>
                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="mt-5 inline-flex items-center justify-center rounded-xl bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-slate-800 transition-colors"
                    >
                      Send another message
                    </button>
                  </div>
                ) : (
                  <form className="mt-7 space-y-5" onSubmit={onSubmit}>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="contact-name" className="block text-[0.95rem] font-medium text-slate-800 mb-1.5">
                          Full Name
                        </label>
                        <input
                          id="contact-name"
                          name="name"
                          value={form.name}
                          onChange={onChange}
                          placeholder="Your name"
                          className={inputClass}
                          required
                        />
                      </div>

                      <div>
                        <label htmlFor="contact-email" className="block text-[0.95rem] font-medium text-slate-800 mb-1.5">
                          Email
                        </label>
                        <input
                          id="contact-email"
                          type="email"
                          name="email"
                          value={form.email}
                          onChange={onChange}
                          placeholder="you@example.com"
                          className={inputClass}
                          required
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="contact-phone" className="block text-[0.95rem] font-medium text-slate-800 mb-1.5">
                          Phone <span className="text-slate-400 font-normal">(optional)</span>
                        </label>
                        <input
                          id="contact-phone"
                          name="phone"
                          value={form.phone}
                          onChange={onChange}
                          placeholder="+94 7XXXXXXXX"
                          inputMode="tel"
                          className={inputClass}
                        />
                      </div>

                      <div>
                        <label htmlFor="contact-subject" className="block text-[0.95rem] font-medium text-slate-800 mb-1.5">
                          Subject
                        </label>
                        <input
                          id="contact-subject"
                          name="subject"
                          value={form.subject}
                          onChange={onChange}
                          placeholder="How can we help?"
                          className={inputClass}
                          required
                        />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="contact-message" className="block text-[0.95rem] font-medium text-slate-800 mb-1.5">
                        Message
                      </label>
                      <textarea
                        id="contact-message"
                        name="message"
                        value={form.message}
                        onChange={onChange}
                        placeholder="Write your message..."
                        rows={5}
                        className={inputClass}
                        required
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full rounded-xl bg-slate-900 py-3 px-5 text-base font-semibold text-white shadow-md hover:bg-slate-800 transition-colors"
                    >
                      Send Message
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
