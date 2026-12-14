// src/App.jsx
import { Routes, Route, Navigate } from "react-router-dom";
import { SignIn, SignUp } from "@clerk/react";
import Home from "./pages/Home.jsx";
import Contact from "./pages/Contact.jsx";
import Onboarding from "./pages/auth/Onboarding.jsx";
import Dashboard from "./pages/dashboard/Dashboard.jsx";
import Clients from "./pages/dashboard/Clients.jsx";
import Cases from "./pages/dashboard/Cases.jsx";
import ProtectedRoute from "./components/ProtectedRoute.jsx";
import AuthLayout from "./components/AuthLayout.jsx";
import { authAppearance } from "./constants/clerkAppearance.js";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/contact" element={<Contact />} />

      {/* Clerk Authentication Routes */}
      <Route
        path="/login/*"
        element={
          <AuthLayout mode="login">
            <SignIn
              routing="path"
              path="/login"
              signUpUrl="/signup"
              fallbackRedirectUrl="/dashboard"
              appearance={authAppearance}
            />
          </AuthLayout>
        }
      />
      <Route
        path="/signup/*"
        element={
          <AuthLayout mode="signup">
            <SignUp
              routing="path"
              path="/signup"
              signInUrl="/login"
              fallbackRedirectUrl="/onboarding"
              appearance={authAppearance}
            />
          </AuthLayout>
        }
      />

      {/* Post-Signup Onboarding */}
      <Route
        path="/onboarding"
        element={
          <ProtectedRoute>
            <Onboarding />
          </ProtectedRoute>
        }
      />

      {/* Protected Workspace Routes */}
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        }
      />
      <Route
        path="/clients"
        element={
          <ProtectedRoute>
            <Clients />
          </ProtectedRoute>
        }
      />
      <Route
        path="/cases"
        element={
          <ProtectedRoute>
            <Cases />
          </ProtectedRoute>
        }
      />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
