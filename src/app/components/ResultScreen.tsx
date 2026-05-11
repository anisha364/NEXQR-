import { motion } from "motion/react";
import {
  CheckCircle,
  XCircle,
  Share2,
  Download,
  Eye,
  ArrowLeft,
  Shield,
  AlertTriangle,
} from "lucide-react";

interface ResultScreenProps {
  isValid: boolean;
  data?: any;
  onBack: () => void;
  onSaveToHistory: (scanData: any) => void;
}

export function ResultScreen({
  isValid,
  data,
  onBack,
  onSaveToHistory,
}: ResultScreenProps) {
  const handleSave = () => {
    onSaveToHistory({
      id: Date.now(),
      timestamp: new Date().toISOString(),
      isValid,
      data,
    });
    onBack();
  };

  if (!isValid) {
    return (
      <div className="min-h-screen w-full bg-gradient-to-br from-red-50 to-red-100 p-6">
        <button
          onClick={onBack}
          className="mb-6 flex items-center gap-2 text-gray-700 hover:text-gray-900"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>Back to Dashboard</span>
        </button>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white rounded-3xl shadow-2xl p-8 max-w-2xl mx-auto"
        >
          <div className="flex justify-center mb-6">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", delay: 0.2 }}
              className="bg-red-100 p-6 rounded-full"
            >
              <XCircle className="w-20 h-20 text-red-600" />
            </motion.div>
          </div>

          <h1 className="text-3xl font-bold text-center text-gray-800 mb-3">
            Unauthorized QR Code
          </h1>
          <p className="text-center text-gray-600 mb-8">
            This QR code failed security validation
          </p>

          <div className="bg-red-50 border-2 border-red-200 rounded-2xl p-6 mb-6">
            <div className="flex items-start gap-3">
              <AlertTriangle className="w-6 h-6 text-red-600 flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-bold text-red-900 mb-2">Security Alert</h3>
                <p className="text-sm text-red-800">
                  This QR code may be fake, expired, or tampered with. Do not
                  proceed with any actions.
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-3 mb-6">
            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
              <span className="text-sm text-gray-600">Verification Status</span>
              <span className="font-semibold text-red-600">Failed</span>
            </div>
            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
              <span className="text-sm text-gray-600">Security Level</span>
              <span className="font-semibold text-red-600">High Risk</span>
            </div>
            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
              <span className="text-sm text-gray-600">Scan Time</span>
              <span className="font-semibold text-gray-800">
                {new Date().toLocaleTimeString()}
              </span>
            </div>
          </div>

          <button
            onClick={handleSave}
            className="w-full bg-gray-800 hover:bg-gray-900 text-white font-semibold py-4 rounded-xl transition-colors"
          >
            Save to History & Return
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-emerald-50 to-teal-50 p-6">
      <button
        onClick={onBack}
        className="mb-6 flex items-center gap-2 text-gray-700 hover:text-gray-900"
      >
        <ArrowLeft className="w-5 h-5" />
        <span>Back to Dashboard</span>
      </button>

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-white rounded-3xl shadow-2xl p-8 max-w-2xl mx-auto"
      >
        <div className="flex justify-center mb-6">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", delay: 0.2 }}
            className="bg-green-100 p-6 rounded-full"
          >
            <CheckCircle className="w-20 h-20 text-green-600" />
          </motion.div>
        </div>

        <h1 className="text-3xl font-bold text-center text-gray-800 mb-3">
          Verified QR Code
        </h1>
        <p className="text-center text-gray-600 mb-8">
          This QR code has been successfully verified and authenticated
        </p>

        <div className="bg-emerald-50 border-2 border-emerald-200 rounded-2xl p-4 mb-6 flex items-center gap-3">
          <Shield className="w-6 h-6 text-[#1f493d]" />
          <div>
            <p className="font-semibold text-[#1f493d]">Secure & Verified</p>
            <p className="text-sm text-emerald-700">
              All security checks passed
            </p>
          </div>
        </div>

        <div className="space-y-3 mb-6">
          <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
            <span className="text-sm text-gray-600">QR Code ID</span>
            <span className="font-semibold text-gray-800">{data?.id}</span>
          </div>
          <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
            <span className="text-sm text-gray-600">Type</span>
            <span className="font-semibold text-gray-800">{data?.type}</span>
          </div>
          <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
            <span className="text-sm text-gray-600">User</span>
            <span className="font-semibold text-gray-800">{data?.user}</span>
          </div>
          <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
            <span className="text-sm text-gray-600">Department</span>
            <span className="font-semibold text-gray-800">
              {data?.department}
            </span>
          </div>
          <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
            <span className="text-sm text-gray-600">Access Level</span>
            <span className="font-semibold text-[#1f493d]">
              {data?.accessLevel}
            </span>
          </div>
          <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
            <span className="text-sm text-gray-600">Valid Until</span>
            <span className="font-semibold text-gray-800">
              {data?.validUntil}
            </span>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-3 mb-6">
          <button className="flex flex-col items-center gap-2 p-4 bg-emerald-50 hover:bg-emerald-100 rounded-xl transition-colors">
            <Eye className="w-6 h-6 text-[#1f493d]" />
            <span className="text-sm font-medium text-[#1f493d]">View</span>
          </button>
          <button className="flex flex-col items-center gap-2 p-4 bg-teal-50 hover:bg-teal-100 rounded-xl transition-colors">
            <Download className="w-6 h-6 text-[#1f493d]" />
            <span className="text-sm font-medium text-[#1f493d]">Save</span>
          </button>
          <button className="flex flex-col items-center gap-2 p-4 bg-cyan-50 hover:bg-cyan-100 rounded-xl transition-colors">
            <Share2 className="w-6 h-6 text-[#1f493d]" />
            <span className="text-sm font-medium text-[#1f493d]">Share</span>
          </button>
        </div>

        <button
          onClick={handleSave}
          className="w-full bg-[#1f493d] hover:bg-[#2d5f4f] text-white font-semibold py-4 rounded-xl transition-colors"
        >
          Save to History & Return
        </button>
      </motion.div>
    </div>
  );
}
