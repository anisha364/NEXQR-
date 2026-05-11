import { useState } from "react";
import { SplashScreen } from "./components/SplashScreen";
import { LoginScreen } from "./components/LoginScreen";
import { SignupScreen } from "./components/SignupScreen";
import { OTPScreen } from "./components/OTPScreen";
import { Dashboard } from "./components/Dashboard";
import { CameraPermission } from "./components/CameraPermission";
import { QRScanner } from "./components/QRScanner";
import { ProcessingScreen } from "./components/ProcessingScreen";
import { ResultScreen } from "./components/ResultScreen";
import { QRGenerator } from "./components/QRGenerator";
import { HistoryScreen } from "./components/HistoryScreen";
import { ProfileScreen } from "./components/ProfileScreen";

type Screen =
  | "splash"
  | "login"
  | "signup"
  | "otp"
  | "dashboard"
  | "camera-permission"
  | "scanner"
  | "processing"
  | "result"
  | "generator"
  | "history"
  | "profile";

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>("splash");
  const [userEmail, setUserEmail] = useState("");
  const [showCameraPermission, setShowCameraPermission] = useState(false);
  const [scanResult, setScanResult] = useState<{
    isValid: boolean;
    data?: any;
  } | null>(null);
  const [scanHistory, setScanHistory] = useState<any[]>([]);

  const handleSplashComplete = () => {
    setCurrentScreen("login");
  };

  const handleLoginSuccess = (email: string) => {
    setUserEmail(email);
    setCurrentScreen("otp");
  };

  const handleOTPVerified = () => {
    setCurrentScreen("dashboard");
  };

  const handleScanQR = () => {
    setCurrentScreen("scanner");
  };

  const handleCameraAllow = () => {
    setShowCameraPermission(false);
    setCurrentScreen("scanner");
  };

  const handleCameraDeny = () => {
    setShowCameraPermission(false);
  };

  const handleSignupSuccess = (email: string) => {
    setUserEmail(email);
    setCurrentScreen("otp");
  };

  const handleScanComplete = (isValid: boolean, data?: any) => {
    setScanResult({ isValid, data });
    setCurrentScreen("processing");

    setTimeout(() => {
      setCurrentScreen("result");
    }, 2000);
  };

  const handleSaveToHistory = (scanData: any) => {
    setScanHistory([...scanHistory, scanData]);
  };

  const handleBackToDashboard = () => {
    setCurrentScreen("dashboard");
    setScanResult(null);
  };

  const handleLogout = () => {
    setCurrentScreen("login");
    setUserEmail("");
    setScanHistory([]);
  };

  return (
    <div className="size-full">
      {currentScreen === "splash" && (
        <SplashScreen onComplete={handleSplashComplete} />
      )}

      {currentScreen === "login" && (
        <LoginScreen
          onLoginSuccess={handleLoginSuccess}
          onSignupClick={() => setCurrentScreen("signup")}
        />
      )}

      {currentScreen === "signup" && (
        <SignupScreen
          onSignupSuccess={handleSignupSuccess}
          onBackToLogin={() => setCurrentScreen("login")}
        />
      )}

      {currentScreen === "otp" && (
        <OTPScreen email={userEmail} onVerifySuccess={handleOTPVerified} />
      )}

      {currentScreen === "dashboard" && (
        <Dashboard
          onScanQR={handleScanQR}
          onGenerateQR={() => setCurrentScreen("generator")}
          onViewHistory={() => setCurrentScreen("history")}
          onProfile={() => setCurrentScreen("profile")}
          onLogout={handleLogout}
          email={userEmail}
        />
      )}

      {showCameraPermission && (
        <CameraPermission
          onAllow={handleCameraAllow}
          onDeny={handleCameraDeny}
        />
      )}

      {currentScreen === "scanner" && (
        <QRScanner
          onClose={handleBackToDashboard}
          onScanComplete={handleScanComplete}
        />
      )}

      {currentScreen === "processing" && <ProcessingScreen />}

      {currentScreen === "result" && scanResult && (
        <ResultScreen
          isValid={scanResult.isValid}
          data={scanResult.data}
          onBack={handleBackToDashboard}
          onSaveToHistory={handleSaveToHistory}
        />
      )}

      {currentScreen === "generator" && (
        <QRGenerator onBack={handleBackToDashboard} />
      )}

      {currentScreen === "history" && (
        <HistoryScreen
          onBack={handleBackToDashboard}
          scanHistory={scanHistory}
        />
      )}

      {currentScreen === "profile" && (
        <ProfileScreen
          onBack={handleBackToDashboard}
          email={userEmail}
          onLogout={handleLogout}
        />
      )}
    </div>
  );
}