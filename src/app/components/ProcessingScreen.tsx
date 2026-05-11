import { motion } from "motion/react";
import { Shield, Lock, CheckCircle } from "lucide-react";

export function ProcessingScreen() {
  return (
    <div className="h-screen w-full bg-gradient-to-br from-[#1f493d] to-[#2d5f4f] flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="text-center"
      >
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
          className="inline-block mb-6"
        >
          <Shield className="w-24 h-24 text-white" strokeWidth={1.5} />
        </motion.div>

        <h2 className="text-3xl font-bold text-white mb-4">
          Verifying QR Code
        </h2>

        <div className="space-y-3 mb-8">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="flex items-center justify-center gap-3 text-emerald-100"
          >
            <CheckCircle className="w-5 h-5" />
            <span>Decrypting data...</span>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.6 }}
            className="flex items-center justify-center gap-3 text-emerald-100"
          >
            <CheckCircle className="w-5 h-5" />
            <span>Validating authenticity...</span>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.9 }}
            className="flex items-center justify-center gap-3 text-emerald-100"
          >
            <Lock className="w-5 h-5" />
            <span>Checking security database...</span>
          </motion.div>
        </div>

        <div className="flex gap-2 justify-center">
          <motion.div
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 1, repeat: Infinity, delay: 0 }}
            className="w-3 h-3 bg-white rounded-full"
          />
          <motion.div
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 1, repeat: Infinity, delay: 0.2 }}
            className="w-3 h-3 bg-white rounded-full"
          />
          <motion.div
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 1, repeat: Infinity, delay: 0.4 }}
            className="w-3 h-3 bg-white rounded-full"
          />
        </div>
      </motion.div>
    </div>
  );
}
