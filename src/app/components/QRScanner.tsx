import { useState, useEffect } from "react";
import { motion } from "motion/react";
import { X, Camera, Flashlight, AlertCircle } from "lucide-react";

interface QRScannerProps {
  onClose: () => void;
  onScanComplete: (isValid: boolean, data?: any) => void;
}

export function QRScanner({ onClose, onScanComplete }: QRScannerProps) {
  const [scanning, setScanning] = useState(true);
  const [flashOn, setFlashOn] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setScanning(false);
      const isValid = Math.random() > 0.3;
      if (isValid) {
        onScanComplete(true, {
          id: "QR-" + Math.random().toString(36).substr(2, 9).toUpperCase(),
          type: "Access Card",
          user: "John Doe",
          department: "Engineering",
          validUntil: "2026-12-31",
          accessLevel: "Level 3",
          timestamp: new Date().toISOString(),
        });
      } else {
        onScanComplete(false);
      }
    }, 3000);

    return () => clearTimeout(timer);
  }, [onScanComplete]);

  return (
    <div className="fixed inset-0 bg-black z-50">
      <div className="relative h-full w-full">
        <div className="absolute inset-0 bg-gradient-to-b from-gray-900 to-gray-800">
          <div className="flex items-center justify-center h-full">
            <Camera className="w-32 h-32 text-gray-600 opacity-50" />
          </div>
        </div>

        <div className="absolute top-0 left-0 right-0 p-6 flex justify-between items-center z-10">
          <h2 className="text-white text-xl font-bold">Scan QR Code</h2>
          <div className="flex gap-3">
            <button
              onClick={() => setFlashOn(!flashOn)}
              className={`p-3 rounded-xl ${
                flashOn ? "bg-yellow-500" : "bg-gray-700"
              } transition-colors`}
            >
              <Flashlight className="w-6 h-6 text-white" />
            </button>
            <button
              onClick={onClose}
              className="p-3 bg-gray-700 rounded-xl hover:bg-gray-600 transition-colors"
            >
              <X className="w-6 h-6 text-white" />
            </button>
          </div>
        </div>

        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-72 h-72">
          <div className="relative w-full h-full">
            <div className="absolute top-0 left-0 w-16 h-16 border-t-4 border-l-4 border-emerald-500 rounded-tl-2xl"></div>
            <div className="absolute top-0 right-0 w-16 h-16 border-t-4 border-r-4 border-emerald-500 rounded-tr-2xl"></div>
            <div className="absolute bottom-0 left-0 w-16 h-16 border-b-4 border-l-4 border-emerald-500 rounded-bl-2xl"></div>
            <div className="absolute bottom-0 right-0 w-16 h-16 border-b-4 border-r-4 border-emerald-500 rounded-br-2xl"></div>

            {scanning && (
              <motion.div
                animate={{ y: [0, 256, 0] }}
                transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                className="absolute left-0 right-0 h-1 bg-emerald-500 shadow-lg shadow-emerald-500/50"
              />
            )}
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black to-transparent">
          <div className="bg-gray-800 bg-opacity-90 rounded-2xl p-4">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
              <p className="text-white font-semibold">
                {scanning ? "Scanning..." : "Processing QR Code"}
              </p>
            </div>
            <div className="flex items-start gap-2">
              <AlertCircle className="w-5 h-5 text-emerald-400 flex-shrink-0 mt-0.5" />
              <p className="text-sm text-gray-300">
                Position the QR code within the frame. Ensure good lighting for
                best results.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
