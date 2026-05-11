import { motion } from "motion/react";
import { Scan, QrCode, History, User, Shield, LogOut } from "lucide-react";

interface DashboardProps {
  onScanQR: () => void;
  onGenerateQR: () => void;
  onViewHistory: () => void;
  onProfile: () => void;
  onLogout: () => void;
  email: string;
}

export function Dashboard({
  onScanQR,
  onGenerateQR,
  onViewHistory,
  onProfile,
  onLogout,
  email,
}: DashboardProps) {
  const features = [
    {
      icon: Scan,
      title: "Scan QR Code",
      description: "Scan and verify QR codes",
      onClick: onScanQR,
    },
    {
      icon: QrCode,
      title: "Generate QR",
      description: "Create secure QR codes",
      onClick: onGenerateQR,
    },
    {
      icon: History,
      title: "History",
      description: "View scan history",
      onClick: onViewHistory,
    },
    {
      icon: User,
      title: "Profile",
      description: "Manage your account",
      onClick: onProfile,
    },
  ];

  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-emerald-50 to-teal-50">
      <div className="p-6">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-3xl shadow-lg p-6 mb-6"
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="bg-emerald-100 p-3 rounded-2xl">
                <Shield className="w-8 h-8 text-[#1f493d]" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-800">NexQR</h1>
                <p className="text-sm text-gray-600">{email}</p>
              </div>
            </div>
            <button
              onClick={onLogout}
              className="p-3 hover:bg-gray-100 rounded-xl transition-colors"
            >
              <LogOut className="w-6 h-6 text-gray-600" />
            </button>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          {features.map((feature, index) => (
            <motion.button
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              onClick={feature.onClick}
              className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition-all hover:scale-105"
            >
              <div className="bg-emerald-100 w-16 h-16 rounded-2xl flex items-center justify-center mb-4">
                <feature.icon className="w-8 h-8 text-[#1f493d]" />
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-2 text-left">
                {feature.title}
              </h3>
              <p className="text-gray-600 text-sm text-left">
                {feature.description}
              </p>
            </motion.button>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-gradient-to-r from-[#1f493d] to-[#2d5f4f] rounded-2xl shadow-lg p-6 text-white"
        >
          <h3 className="text-xl font-bold mb-2">Security Status</h3>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-emerald-400 rounded-full animate-pulse"></div>
            <p className="text-emerald-100">All systems operational</p>
          </div>
          <div className="mt-4 flex justify-between items-center">
            <div>
              <p className="text-sm text-emerald-200">Total Scans</p>
              <p className="text-2xl font-bold">0</p>
            </div>
            <div>
              <p className="text-sm text-emerald-200">Valid QR Codes</p>
              <p className="text-2xl font-bold">0</p>
            </div>
            <div>
              <p className="text-sm text-emerald-200">Fake Detected</p>
              <p className="text-2xl font-bold">0</p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
