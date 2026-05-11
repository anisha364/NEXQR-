import { useState, useEffect } from "react";
import { motion } from "motion/react";
import { Mail, CheckCircle, AlertCircle } from "lucide-react";

interface OTPScreenProps {
  email: string;
  onVerifySuccess: () => void;
}

export function OTPScreen({ email, onVerifySuccess }: OTPScreenProps) {
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [error, setError] = useState("");
  const [resendTimer, setResendTimer] = useState(30);

  useEffect(() => {
    if (resendTimer > 0) {
      const timer = setTimeout(() => setResendTimer(resendTimer - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [resendTimer]);

  const handleOtpChange = (index: number, value: string) => {
    if (value.length > 1) return;
    if (value && !/^\d+$/.test(value)) return;

    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);
    setError("");

    if (value && index < 5) {
      const nextInput = document.getElementById(`otp-${index + 1}`);
      nextInput?.focus();
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      const prevInput = document.getElementById(`otp-${index - 1}`);
      prevInput?.focus();
    }
  };

  const handleVerify = () => {
    const otpValue = otp.join("");
    if (otpValue.length !== 6) {
      setError("Please enter complete OTP");
      return;
    }

    if (otpValue === "123456") {
      onVerifySuccess();
    } else {
      setError("Invalid OTP. Please try again.");
    }
  };

  const handleResend = () => {
    setResendTimer(30);
    setOtp(["", "", "", "", "", ""]);
    setError("");
  };

  return (
    <div className="h-screen w-full bg-gradient-to-br from-emerald-50 to-teal-50 flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-white rounded-3xl shadow-2xl p-8 w-full max-w-md"
      >
        <div className="flex justify-center mb-6">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: "spring" }}
            className="bg-emerald-100 p-4 rounded-2xl"
          >
            <Mail className="w-12 h-12 text-[#1f493d]" />
          </motion.div>
        </div>

        <h1 className="text-3xl font-bold text-center text-gray-800 mb-2">
          Verify OTP
        </h1>
        <p className="text-center text-gray-600 mb-2">
          Enter the code sent to
        </p>
        <p className="text-center text-[#1f493d] font-semibold mb-8">{email}</p>

        <div className="flex justify-center gap-3 mb-6">
          {otp.map((digit, index) => (
            <input
              key={index}
              id={`otp-${index}`}
              type="text"
              maxLength={1}
              value={digit}
              onChange={(e) => handleOtpChange(index, e.target.value)}
              onKeyDown={(e) => handleKeyDown(index, e)}
              className="w-12 h-14 text-center text-2xl font-bold border-2 border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1f493d] focus:border-[#1f493d]"
            />
          ))}
        </div>

        {error && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center justify-center gap-2 mb-4 text-red-600 text-sm"
          >
            <AlertCircle className="w-4 h-4" />
            {error}
          </motion.div>
        )}

        <button
          onClick={handleVerify}
          className="w-full bg-[#1f493d] hover:bg-[#2d5f4f] text-white font-semibold py-3 rounded-xl transition-colors mb-4"
        >
          Verify OTP
        </button>

        <div className="text-center">
          {resendTimer > 0 ? (
            <p className="text-sm text-gray-600">
              Resend code in{" "}
              <span className="font-semibold text-[#1f493d]">
                {resendTimer}s
              </span>
            </p>
          ) : (
            <button
              onClick={handleResend}
              className="text-sm text-[#1f493d] font-semibold hover:underline"
            >
              Resend OTP
            </button>
          )}
        </div>

        <div className="mt-6 p-4 bg-emerald-50 rounded-xl">
          <p className="text-sm text-gray-600 text-center">
            <CheckCircle className="w-4 h-4 inline text-[#1f493d] mr-1" />
            For demo purposes, use OTP:{" "}
            <span className="font-bold text-[#1f493d]">123456</span>
          </p>
        </div>
      </motion.div>
    </div>
  );
}
