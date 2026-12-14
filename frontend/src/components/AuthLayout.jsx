import NavbarHome from "./NavbarHome.jsx";
import ThemeBackdrop from "./ThemeBackdrop.jsx";
import Footer from "./Footer.jsx";

export default function AuthLayout({ children }) {
  return (
    <div className="min-h-dvh md:h-dvh md:overflow-hidden flex flex-col bg-slate-950">
      <NavbarHome />

      <main className="relative isolate flex-1 min-h-0 flex items-center justify-center overflow-hidden px-4 sm:px-6 py-4">
        <ThemeBackdrop />

        <div className="w-full flex items-center justify-center">
          {children}
        </div>
      </main>

      <Footer />
    </div>
  );
}
