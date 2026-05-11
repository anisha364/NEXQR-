import { useState } from "react";
import { motion } from "motion/react";
import { Mail, Lock, Shield, AlertCircle } from "lucide-react";

interface LoginScreenProps {
  onLoginSuccess: (email: string) => void;
  onSignupClick: () => void;
}

const VALID_EMAILS = [
  "admin@nexqr.com",
  "user@nexqr.com",
  "demo@nexqr.com",
  "test@nexqr.com",
];

export function LoginScreen({ onLoginSuccess, onSignupClick }: LoginScreenProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [emailError, setEmailError] = useState("");
  const [passwordError, setPasswordError] = useState("");

  const validateEmail = (email: string) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const handleSendOTP = () => {
    setEmailError("");
    setPasswordError("");

    if (!email) {
      setEmailError("Email is required");
      return;
    }

    if (!validateEmail(email)) {
      setEmailError("Please enter a valid email address");
      return;
    }

    if (!VALID_EMAILS.includes(email.toLowerCase())) {
      setEmailError("This email is not registered in the system");
      return;
    }

    if (!password) {
      setPasswordError("Password is required");
      return;
    }

    if (password.length < 6) {
      setPasswordError("Password must be at least 6 characters");
      return;
    }

    onLoginSuccess(email);
  };

  return (
    <div className="h-screen w-full bg-gradient-to-br from-emerald-50 to-teal-50 flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-3xl shadow-2xl p-8 w-full max-w-md"
      >
        <div className="bg-[#1f493d] text-white py-3 px-6 rounded-2xl mb-6 text-center">
          <h2 className="text-lg font-bold">NexQR Generation</h2>
        </div>

        <div className="flex justify-center mb-6">
          <div className="bg-emerald-100 p-4 rounded-2xl">
            <Shield className="w-12 h-12 text-[#1f493d]" />
          </div>
        </div>

        <h1 className="text-3xl font-bold text-center text-gray-800 mb-2">
          Welcome Back
        </h1>
        <p className="text-center text-gray-600 mb-8">
          Sign in to access NexQR
        </p>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Email Address
            </label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setEmailError("");
                }}
                className={`w-full pl-12 pr-4 py-3 border ${
                  emailError ? "border-red-500" : "border-gray-300"
                } rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1f493d]`}
                placeholder="your.email@example.com"
              />
            </div>
            {emailError && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-center gap-2 mt-2 text-red-600 text-sm"
              >
                <AlertCircle className="w-4 h-4" />
                {emailError}
              </motion.div>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Password
            </label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="password"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  setPasswordError("");
                }}
                className={`w-full pl-12 pr-4 py-3 border ${
                  passwordError ? "border-red-500" : "border-gray-300"
                } rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1f493d]`}
                placeholder="Enter your password"
              />
            </div>
            {passwordError && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-center gap-2 mt-2 text-red-600 text-sm"
              >
                <AlertCircle className="w-4 h-4" />
                {passwordError}
              </motion.div>
            )}
          </div>

          <button
            onClick={handleSendOTP}
            className="w-full bg-[#1f493d] hover:bg-[#2d5f4f] text-white font-semibold py-3 rounded-xl transition-colors mt-6"
          >
            Send OTP
          </button>

          <div className="mt-6 p-4 bg-emerald-50 rounded-xl">
            <p className="text-sm text-gray-600 text-center mb-2">
              <strong>Demo Accounts:</strong>
            </p>
            <p className="text-xs text-gray-600 text-center">
              admin@nexqr.com • user@nexqr.com • demo@nexqr.com
            </p>
          </div>

          <p className="text-center text-sm text-gray-600 mt-4">
            Don't have an account?{" "}
            <button
              onClick={onSignupClick}
              className="text-[#1f493d] font-semibold hover:underline"
            >
              Sign up
            </button>
          </p>
        </div>
      </motion.div>
    </div>
  );
}
