import { motion } from "motion/react";
import { Camera, AlertCircle } from "lucide-react";

interface CameraPermissionProps {
  onAllow: () => void;
  onDeny: () => void;
}

export function CameraPermission({ onAllow, onDeny }: CameraPermissionProps) {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-white rounded-2xl shadow-2xl p-6 w-full max-w-sm"
      >
        <div className="flex items-center gap-3 mb-4">
          <div className="bg-emerald-100 p-2 rounded-lg">
            <Camera className="w-6 h-6 text-[#1f493d]" />
          </div>
          <h2 className="text-xl font-bold text-gray-800">Camera Access</h2>
        </div>

        <p className="text-gray-600 mb-6">
          NexQR needs access to your camera to scan QR codes. Your privacy is
          protected and data is encrypted.
        </p>

        <div className="flex items-start gap-2 mb-6 p-3 bg-yellow-50 rounded-lg">
          <AlertCircle className="w-5 h-5 text-yellow-600 flex-shrink-0 mt-0.5" />
          <p className="text-sm text-yellow-800">
            Camera access is required for QR code scanning functionality
          </p>
        </div>

        <div className="flex gap-3">
          <button
            onClick={onDeny}
            className="flex-1 border-2 border-gray-300 text-gray-700 font-semibold py-3 rounded-xl hover:bg-gray-50 transition-colors"
          >
            Deny
          </button>
          <button
            onClick={onAllow}
            className="flex-1 bg-[#1f493d] hover:bg-[#2d5f4f] text-white font-semibold py-3 rounded-xl transition-colors"
          >
            Allow
          </button>
        </div>
      </motion.div>
    </div>
  );
}
