import React, { useState } from "react";
import { 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword, 
  sendPasswordResetEmail, 
  signInWithPopup, 
  googleProvider,
  auth
} from "../lib/firebase";
import { Heart, Mail, Lock, User, ArrowRight, ShieldCheck, AlertCircle, CheckCircle2, Sparkles } from "lucide-react";

interface AuthViewProps {
  onSuccess?: () => void;
}

export function AuthView({ onSuccess }: AuthViewProps) {
  const [mode, setMode] = useState<"login" | "register" | "forgot">("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  const formatAuthError = (err: any) => {
    const code = err?.code || "";
    if (code === "auth/user-not-found" || code === "auth/wrong-password" || code === "auth/invalid-credential") {
      return "Incorrect email or password. Please check your details and try again.";
    }
    if (code === "auth/email-already-in-use") {
      return "An account with this email already exists. Please log in instead.";
    }
    if (code === "auth/weak-password") {
      return "Password should be at least 6 characters long.";
    }
    if (code === "auth/invalid-email") {
      return "Please enter a valid email address.";
    }
    if (code === "auth/popup-closed-by-user") {
      return "Google sign-in popup was closed before completing.";
    }
    return err?.message || "An unexpected error occurred. Please try again.";
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setSuccessMsg(null);

    if (!email.trim()) {
      setErrorMsg("Please enter your email address.");
      return;
    }

    if (mode === "forgot") {
      setLoading(true);
      try {
        await sendPasswordResetEmail(auth, email.trim());
        setSuccessMsg("Password reset email sent! Check your inbox.");
        setLoading(false);
      } catch (err: any) {
        setErrorMsg(formatAuthError(err));
        setLoading(false);
      }
      return;
    }

    if (!password) {
      setErrorMsg("Please enter your password.");
      return;
    }

    if (mode === "register") {
      if (password.length < 6) {
        setErrorMsg("Password must be at least 6 characters long.");
        return;
      }
      if (password !== confirmPassword) {
        setErrorMsg("Passwords do not match. Please check and try again.");
        return;
      }
    }

    setLoading(true);
    try {
      if (mode === "register") {
        await createUserWithEmailAndPassword(auth, email.trim(), password);
      } else {
        await signInWithEmailAndPassword(auth, email.trim(), password);
      }
      if (onSuccess) onSuccess();
    } catch (err: any) {
      setErrorMsg(formatAuthError(err));
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleSignIn = async () => {
    setErrorMsg(null);
    setSuccessMsg(null);
    setLoading(true);
    try {
      await signInWithPopup(auth, googleProvider);
      if (onSuccess) onSuccess();
    } catch (err: any) {
      setErrorMsg(formatAuthError(err));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF9F6] dark:bg-[#1E1C1A] text-[#2D2D2D] dark:text-[#FAF9F6] flex flex-col justify-center items-center p-4">
      <div className="w-full max-w-md bg-white dark:bg-[#262320] rounded-[32px] border border-[#F0EDE9] dark:border-[#3A3530] shadow-xl p-6 sm:p-8 space-y-6 animate-fadeIn">
        
        {/* App Branding Header */}
        <div className="text-center space-y-2">
          <div className="w-14 h-14 rounded-full bg-[#C05E41] flex items-center justify-center text-white mx-auto shadow-md">
            <Heart className="w-7 h-7 fill-white" />
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-[#2D2D2D] dark:text-[#FAF9F6]">
            Akoma Health
          </h1>
          <p className="text-xs text-[#7D7872] dark:text-[#A8A29E] max-w-xs mx-auto">
            {mode === "login" && "Sign in to access your private cycle data and wellness insights."}
            {mode === "register" && "Create your private account to start tracking your cycle securely."}
            {mode === "forgot" && "Reset your password securely via your email address."}
          </p>
        </div>

        {/* Feedback messages */}
        {errorMsg && (
          <div className="p-3.5 rounded-2xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-900 text-xs text-rose-700 dark:text-rose-300 flex items-start space-x-2.5">
            <AlertCircle className="w-4 h-4 text-rose-600 flex-shrink-0 mt-0.5" />
            <span className="leading-relaxed">{errorMsg}</span>
          </div>
        )}

        {successMsg && (
          <div className="p-3.5 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-900 text-xs text-emerald-700 dark:text-emerald-300 flex items-start space-x-2.5">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
            <span className="leading-relaxed">{successMsg}</span>
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {mode === "register" && (
            <div>
              <label className="block text-xs font-semibold text-[#7D7872] dark:text-[#A8A29E] mb-1">
                Preferred Name or Nickname
              </label>
              <div className="relative">
                <User className="w-4 h-4 text-[#9A948C] absolute left-3.5 top-3.5" />
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Abena"
                  className="w-full pl-10 pr-4 py-3 rounded-2xl border border-[#E8E4DE] dark:border-[#3A3530] bg-[#FAF9F6] dark:bg-[#1E1C1A] text-xs text-[#2D2D2D] dark:text-[#FAF9F6] focus:outline-none focus:ring-2 focus:ring-[#C05E41]"
                />
              </div>
            </div>
          )}

          <div>
            <label className="block text-xs font-semibold text-[#7D7872] dark:text-[#A8A29E] mb-1">
              Email Address
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 text-[#9A948C] absolute left-3.5 top-3.5" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@example.com"
                required
                className="w-full pl-10 pr-4 py-3 rounded-2xl border border-[#E8E4DE] dark:border-[#3A3530] bg-[#FAF9F6] dark:bg-[#1E1C1A] text-xs text-[#2D2D2D] dark:text-[#FAF9F6] focus:outline-none focus:ring-2 focus:ring-[#C05E41]"
              />
            </div>
          </div>

          {mode !== "forgot" && (
            <div>
              <div className="flex justify-between items-center mb-1">
                <label className="block text-xs font-semibold text-[#7D7872] dark:text-[#A8A29E]">
                  Password
                </label>
                {mode === "login" && (
                  <button
                    type="button"
                    onClick={() => {
                      setMode("forgot");
                      setErrorMsg(null);
                      setSuccessMsg(null);
                    }}
                    className="text-[11px] text-[#C05E41] hover:underline font-medium"
                  >
                    Forgot password?
                  </button>
                )}
              </div>
              <div className="relative">
                <Lock className="w-4 h-4 text-[#9A948C] absolute left-3.5 top-3.5" />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  required
                  className="w-full pl-10 pr-4 py-3 rounded-2xl border border-[#E8E4DE] dark:border-[#3A3530] bg-[#FAF9F6] dark:bg-[#1E1C1A] text-xs text-[#2D2D2D] dark:text-[#FAF9F6] focus:outline-none focus:ring-2 focus:ring-[#C05E41]"
                />
              </div>
            </div>
          )}

          {mode === "register" && (
            <div>
              <label className="block text-xs font-semibold text-[#7D7872] dark:text-[#A8A29E] mb-1">
                Confirm Password
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-[#9A948C] absolute left-3.5 top-3.5" />
                <input
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="••••••••"
                  required
                  className="w-full pl-10 pr-4 py-3 rounded-2xl border border-[#E8E4DE] dark:border-[#3A3530] bg-[#FAF9F6] dark:bg-[#1E1C1A] text-xs text-[#2D2D2D] dark:text-[#FAF9F6] focus:outline-none focus:ring-2 focus:ring-[#C05E41]"
                />
              </div>
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3.5 rounded-2xl bg-[#C05E41] hover:bg-[#A34A31] text-white font-bold text-xs shadow-md flex items-center justify-center space-x-2 transition-all disabled:opacity-60 cursor-pointer mt-2"
          >
            {loading ? (
              <span className="inline-block w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
            ) : (
              <>
                <span>
                  {mode === "login" && "Sign In"}
                  {mode === "register" && "Create Private Account"}
                  {mode === "forgot" && "Send Reset Link"}
                </span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </form>

        {/* Divider */}
        {mode !== "forgot" && (
          <div className="space-y-4">
            <div className="relative flex items-center justify-center">
              <div className="border-t border-[#E8E4DE] dark:border-[#3A3530] w-full"></div>
              <span className="bg-white dark:bg-[#262320] px-3 text-[11px] text-[#9A948C] uppercase font-bold tracking-wider absolute">
                or
              </span>
            </div>

            <button
              type="button"
              onClick={handleGoogleSignIn}
              disabled={loading}
              className="w-full py-3 rounded-2xl border border-[#E8E4DE] dark:border-[#3A3530] bg-[#FAF9F6] dark:bg-[#1E1C1A] hover:bg-[#F5F2EF] dark:hover:bg-[#322E2A] text-[#2D2D2D] dark:text-[#FAF9F6] font-bold text-xs flex items-center justify-center space-x-2.5 transition-all"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24">
                <path
                  fill="#4285F4"
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                />
                <path
                  fill="#34A853"
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                />
                <path
                  fill="#FBBC05"
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
                />
                <path
                  fill="#EA4335"
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
                />
              </svg>
              <span>Continue with Google</span>
            </button>
          </div>
        )}

        {/* Mode Toggles */}
        <div className="text-center pt-2 text-xs">
          {mode === "login" && (
            <p className="text-[#7D7872] dark:text-[#A8A29E]">
              Don't have an account?{" "}
              <button
                onClick={() => {
                  setMode("register");
                  setErrorMsg(null);
                  setSuccessMsg(null);
                }}
                className="text-[#C05E41] font-bold hover:underline"
              >
                Sign up
              </button>
            </p>
          )}

          {mode === "register" && (
            <p className="text-[#7D7872] dark:text-[#A8A29E]">
              Already have an account?{" "}
              <button
                onClick={() => {
                  setMode("login");
                  setErrorMsg(null);
                  setSuccessMsg(null);
                }}
                className="text-[#C05E41] font-bold hover:underline"
              >
                Log in
              </button>
            </p>
          )}

          {mode === "forgot" && (
            <button
              onClick={() => {
                setMode("login");
                setErrorMsg(null);
                setSuccessMsg(null);
              }}
              className="text-[#C05E41] font-bold hover:underline"
            >
              Back to Login
            </button>
          )}
        </div>

        {/* Privacy Notice */}
        <div className="pt-2 border-t border-[#F0EDE9] dark:border-[#3A3530] text-center">
          <span className="text-[10px] text-[#9A948C] flex items-center justify-center space-x-1">
            <ShieldCheck className="w-3.5 h-3.5 text-[#C05E41]" />
            <span>Encrypted User Data Isolation Active</span>
          </span>
        </div>

      </div>
    </div>
  );
}
