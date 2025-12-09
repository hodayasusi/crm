import React from "react";
import SignInForm from "@/components/features/auth/SignInForm.jsx";
import Logo from "@/components/ui/Logo";
// עמוד ההתחברות הראשי - מציג לוגו, כותרת וטופס התחברות

export default function SignIn() {
  return (
    <div
      dir="rtl"
      className="min-h-screen bg-white flex items-center justify-center p-4"
    >
      <div className="w-full max-w-md">
        <div className="login-card">
          <Logo />
          <h1 className="text-2xl font-bold text-gray-800 mb-8 text-center">
            התחברות למערכת
          </h1>
          <SignInForm />
        </div>
      </div>
    </div>
  );
}
