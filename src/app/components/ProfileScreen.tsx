import { motion } from "motion/react";
import {
  ArrowLeft,
  User,
  Mail,
  Shield,
  Bell,
  Lock,
  Settings,
  LogOut,
} from "lucide-react";

interface ProfileScreenProps {
  onBack: () => void;
  email: string;
  onLogout: () => void;
}

export function ProfileScreen({ onBack, email, onLogout }: ProfileScreenProps) {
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
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-3xl shadow-2xl p-8 max-w-2xl mx-auto"
      >
        <div className="flex justify-center mb-6">
          <div className="bg-gradient-to-br from-[#1f493d] to-[#2d5f4f] p-6 rounded-full">
            <User className="w-16 h-16 text-white" />
          </div>
        </div>

        <h1 className="text-3xl font-bold text-center text-gray-800 mb-2">
          Profile
        </h1>
        <p className="text-center text-gray-600 mb-8">
          Manage your account settings
        </p>

        <div className="space-y-4 mb-8">
          <div className="p-4 bg-gray-50 rounded-xl">
            <div className="flex items-center gap-3 mb-2">
              <Mail className="w-5 h-5 text-gray-600" />
              <span className="text-sm text-gray-600">Email</span>
            </div>
            <p className="font-semibold text-gray-800 ml-8">{email}</p>
          </div>

          <div className="p-4 bg-gray-50 rounded-xl">
            <div className="flex items-center gap-3 mb-2">
              <User className="w-5 h-5 text-gray-600" />
              <span className="text-sm text-gray-600">Account Type</span>
            </div>
            <p className="font-semibold text-gray-800 ml-8">Premium User</p>
          </div>

          <div className="p-4 bg-gray-50 rounded-xl">
            <div className="flex items-center gap-3 mb-2">
              <Shield className="w-5 h-5 text-gray-600" />
              <span className="text-sm text-gray-600">Security Status</span>
            </div>
            <div className="flex items-center gap-2 ml-8">
              <div className="w-2 h-2 bg-emerald-500 rounded-full"></div>
              <p className="font-semibold text-emerald-600">Active & Secure</p>
            </div>
          </div>
        </div>

        <div className="space-y-3 mb-8">
          <button className="w-full flex items-center gap-3 p-4 bg-gray-50 hover:bg-gray-100 rounded-xl transition-colors text-left">
            <Settings className="w-5 h-5 text-gray-600" />
            <span className="font-medium text-gray-800">
              Account Settings
            </span>
          </button>

          <button className="w-full flex items-center gap-3 p-4 bg-gray-50 hover:bg-gray-100 rounded-xl transition-colors text-left">
            <Lock className="w-5 h-5 text-gray-600" />
            <span className="font-medium text-gray-800">
              Security & Privacy
            </span>
          </button>

          <button className="w-full flex items-center gap-3 p-4 bg-gray-50 hover:bg-gray-100 rounded-xl transition-colors text-left">
            <Bell className="w-5 h-5 text-gray-600" />
            <span className="font-medium text-gray-800">Notifications</span>
          </button>
        </div>

        <button
          onClick={onLogout}
          className="w-full flex items-center justify-center gap-3 p-4 bg-red-600 hover:bg-red-700 text-white font-semibold rounded-xl transition-colors"
        >
          <LogOut className="w-5 h-5" />
          <span>Logout</span>
        </button>
      </motion.div>
    </div>
  );
}
