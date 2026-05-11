import { useState, useRef, useEffect } from "react";
import { motion } from "motion/react";
import QRCode from "qrcode";
import {
  ArrowLeft,
  QrCode,
  Download,
  Share2,
  Copy,
  CheckCircle,
} from "lucide-react";

interface QRGeneratorProps {
  onBack: () => void;
}

export function QRGenerator({ onBack }: QRGeneratorProps) {
  const [formData, setFormData] = useState({
    name: "",
    department: "",
    accessLevel: "Level 1",
    validUntil: "",
  });
  const [generated, setGenerated] = useState(false);
  const [qrData, setQrData] = useState<any>(null);
  const [copied, setCopied] = useState(false);
  const [qrCodeUrl, setQrCodeUrl] = useState("");
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const handleGenerate = async () => {
    if (!formData.name || !formData.department || !formData.validUntil) {
      alert("Please fill all required fields");
      return;
    }

    const data = {
      id: "QR-" + Math.random().toString(36).substr(2, 9).toUpperCase(),
      ...formData,
      timestamp: new Date().toISOString(),
      secureTag: "NEXQR-VERIFIED-" + Date.now(),
    };

    setQrData(data);

    try {
      const qrString = JSON.stringify(data);
      const url = await QRCode.toDataURL(qrString, {
        width: 400,
        margin: 2,
        color: {
          dark: "#1f493d",
          light: "#ffffff",
        },
      });
      setQrCodeUrl(url);
      setGenerated(true);
    } catch (err) {
      console.error("Error generating QR code:", err);
    }
  };

  const handleDownload = () => {
    if (qrCodeUrl) {
      const link = document.createElement("a");
      link.download = `nexqr-${qrData.id}.png`;
      link.href = qrCodeUrl;
      link.click();
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(qrData.id);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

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
        <div className="flex items-center gap-4 mb-8">
          <div className="bg-emerald-100 p-3 rounded-2xl">
            <QrCode className="w-8 h-8 text-[#1f493d]" />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-gray-800">
              Generate QR Code
            </h1>
            <p className="text-gray-600">Create a secure QR code</p>
          </div>
        </div>

        {!generated ? (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Name *
              </label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1f493d]"
                placeholder="Enter name"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Department *
              </label>
              <input
                type="text"
                value={formData.department}
                onChange={(e) =>
                  setFormData({ ...formData, department: e.target.value })
                }
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1f493d]"
                placeholder="Enter department"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Access Level *
              </label>
              <select
                value={formData.accessLevel}
                onChange={(e) =>
                  setFormData({ ...formData, accessLevel: e.target.value })
                }
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1f493d]"
              >
                <option>Level 1</option>
                <option>Level 2</option>
                <option>Level 3</option>
                <option>Level 4</option>
                <option>Admin</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Valid Until *
              </label>
              <input
                type="date"
                value={formData.validUntil}
                onChange={(e) =>
                  setFormData({ ...formData, validUntil: e.target.value })
                }
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1f493d]"
              />
            </div>

            <button
              onClick={handleGenerate}
              className="w-full bg-[#1f493d] hover:bg-[#2d5f4f] text-white font-semibold py-4 rounded-xl transition-colors mt-6"
            >
              Generate QR Code
            </button>
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
          >
            <div className="flex justify-center mb-6">
              <div className="bg-white p-4 rounded-2xl border-4 border-[#1f493d]">
                {qrCodeUrl && (
                  <img
                    src={qrCodeUrl}
                    alt="Generated QR Code"
                    className="w-64 h-64"
                  />
                )}
              </div>
            </div>

            <div className="bg-emerald-50 border-2 border-emerald-200 rounded-2xl p-4 mb-6 flex items-center gap-3">
              <CheckCircle className="w-6 h-6 text-[#1f493d]" />
              <div>
                <p className="font-semibold text-[#1f493d]">
                  QR Code Generated Successfully
                </p>
                <p className="text-sm text-emerald-700">
                  Secure and ready to use
                </p>
              </div>
            </div>

            <div className="space-y-3 mb-6">
              <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                <span className="text-sm text-gray-600">QR Code ID</span>
                <div className="flex items-center gap-2">
                  <span className="font-semibold text-gray-800">
                    {qrData.id}
                  </span>
                  <button
                    onClick={handleCopy}
                    className="p-1 hover:bg-gray-200 rounded"
                  >
                    {copied ? (
                      <CheckCircle className="w-4 h-4 text-green-600" />
                    ) : (
                      <Copy className="w-4 h-4 text-gray-600" />
                    )}
                  </button>
                </div>
              </div>
              <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                <span className="text-sm text-gray-600">Name</span>
                <span className="font-semibold text-gray-800">
                  {qrData.name}
                </span>
              </div>
              <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                <span className="text-sm text-gray-600">Department</span>
                <span className="font-semibold text-gray-800">
                  {qrData.department}
                </span>
              </div>
              <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                <span className="text-sm text-gray-600">Access Level</span>
                <span className="font-semibold text-[#1f493d]">
                  {qrData.accessLevel}
                </span>
              </div>
              <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                <span className="text-sm text-gray-600">Valid Until</span>
                <span className="font-semibold text-gray-800">
                  {qrData.validUntil}
                </span>
              </div>
              <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                <span className="text-sm text-gray-600">Generated</span>
                <span className="font-semibold text-gray-800">
                  {new Date(qrData.timestamp).toLocaleString()}
                </span>
              </div>
              <div className="p-4 bg-emerald-50 rounded-xl">
                <span className="text-sm text-gray-600 block mb-1">
                  Secure Tag
                </span>
                <span className="font-mono text-xs text-[#1f493d]">
                  {qrData.secureTag}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 mb-4">
              <button
                onClick={handleDownload}
                className="flex items-center justify-center gap-2 p-4 bg-emerald-50 hover:bg-emerald-100 rounded-xl transition-colors"
              >
                <Download className="w-5 h-5 text-[#1f493d]" />
                <span className="font-medium text-[#1f493d]">Download</span>
              </button>
              <button className="flex items-center justify-center gap-2 p-4 bg-teal-50 hover:bg-teal-100 rounded-xl transition-colors">
                <Share2 className="w-5 h-5 text-[#1f493d]" />
                <span className="font-medium text-[#1f493d]">Share</span>
              </button>
            </div>

            <button
              onClick={() => setGenerated(false)}
              className="w-full bg-gray-800 hover:bg-gray-900 text-white font-semibold py-4 rounded-xl transition-colors"
            >
              Generate Another
            </button>
          </motion.div>
        )}
      </motion.div>
    </div>
  );
}
