import { motion } from "motion/react";
import {
  ArrowLeft,
  History,
  CheckCircle,
  XCircle,
  Calendar,
  Filter,
} from "lucide-react";
import { useState } from "react";

interface HistoryScreenProps {
  onBack: () => void;
  scanHistory: any[];
}

export function HistoryScreen({ onBack, scanHistory }: HistoryScreenProps) {
  const [filter, setFilter] = useState<"all" | "valid" | "fake">("all");

  const filteredHistory = scanHistory.filter((item) => {
    if (filter === "all") return true;
    if (filter === "valid") return item.isValid;
    if (filter === "fake") return !item.isValid;
    return true;
  });

  const validCount = scanHistory.filter((item) => item.isValid).length;
  const fakeCount = scanHistory.filter((item) => !item.isValid).length;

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
        className="bg-white rounded-3xl shadow-2xl p-8 max-w-4xl mx-auto"
      >
        <div className="flex items-center gap-4 mb-8">
          <div className="bg-emerald-100 p-3 rounded-2xl">
            <History className="w-8 h-8 text-[#1f493d]" />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-gray-800">Scan History</h1>
            <p className="text-gray-600">View all your scanned QR codes</p>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-4 mb-6">
          <div className="bg-gradient-to-br from-[#1f493d] to-[#2d5f4f] rounded-2xl p-4 text-white">
            <p className="text-sm text-emerald-100 mb-1">Total Scans</p>
            <p className="text-3xl font-bold">{scanHistory.length}</p>
          </div>
          <div className="bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-2xl p-4 text-white">
            <p className="text-sm text-emerald-100 mb-1">Valid</p>
            <p className="text-3xl font-bold">{validCount}</p>
          </div>
          <div className="bg-gradient-to-br from-red-500 to-red-600 rounded-2xl p-4 text-white">
            <p className="text-sm text-red-100 mb-1">Fake Detected</p>
            <p className="text-3xl font-bold">{fakeCount}</p>
          </div>
        </div>

        <div className="flex items-center gap-3 mb-6">
          <Filter className="w-5 h-5 text-gray-600" />
          <div className="flex gap-2">
            <button
              onClick={() => setFilter("all")}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                filter === "all"
                  ? "bg-[#1f493d] text-white"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              All
            </button>
            <button
              onClick={() => setFilter("valid")}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                filter === "valid"
                  ? "bg-emerald-600 text-white"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              Valid
            </button>
            <button
              onClick={() => setFilter("fake")}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                filter === "fake"
                  ? "bg-red-600 text-white"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              Fake
            </button>
          </div>
        </div>

        <div className="space-y-3 max-h-96 overflow-y-auto">
          {filteredHistory.length === 0 ? (
            <div className="text-center py-12">
              <History className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <p className="text-gray-500">No scan history found</p>
            </div>
          ) : (
            filteredHistory
              .slice()
              .reverse()
              .map((item, index) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className={`p-4 rounded-xl border-2 ${
                    item.isValid
                      ? "bg-green-50 border-green-200"
                      : "bg-red-50 border-red-200"
                  }`}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex items-start gap-3 flex-1">
                      {item.isValid ? (
                        <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
                      ) : (
                        <XCircle className="w-6 h-6 text-red-600 flex-shrink-0 mt-1" />
                      )}
                      <div className="flex-1">
                        <h3
                          className={`font-semibold mb-1 ${
                            item.isValid ? "text-green-900" : "text-red-900"
                          }`}
                        >
                          {item.isValid
                            ? "Verified QR Code"
                            : "Fake QR Detected"}
                        </h3>
                        {item.isValid && item.data && (
                          <div className="space-y-1 text-sm">
                            <p className="text-gray-700">
                              <span className="font-medium">ID:</span>{" "}
                              {item.data.id}
                            </p>
                            <p className="text-gray-700">
                              <span className="font-medium">User:</span>{" "}
                              {item.data.user}
                            </p>
                            <p className="text-gray-700">
                              <span className="font-medium">Department:</span>{" "}
                              {item.data.department}
                            </p>
                          </div>
                        )}
                        <div className="flex items-center gap-2 mt-2 text-sm text-gray-600">
                          <Calendar className="w-4 h-4" />
                          <span>
                            {new Date(item.timestamp).toLocaleString()}
                          </span>
                        </div>
                      </div>
                    </div>
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        item.isValid
                          ? "bg-green-200 text-green-800"
                          : "bg-red-200 text-red-800"
                      }`}
                    >
                      {item.isValid ? "Valid" : "Fake"}
                    </span>
                  </div>
                </motion.div>
              ))
          )}
        </div>
      </motion.div>
    </div>
  );
}
