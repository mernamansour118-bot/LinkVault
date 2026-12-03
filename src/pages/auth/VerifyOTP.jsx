import { useEffect, useRef, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  FiShield,
  FiMail,
  FiCheckCircle,
  FiArrowRight,
  FiArrowLeft,
} from "react-icons/fi";

function VerifyOTP() {
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [countdown, setCountdown] = useState(36);
  const [error, setError] = useState("");

  const inputRefs = useRef([]);
  const navigate = useNavigate();
  const location = useLocation();

  const email = location.state?.email || "alex@example.com";

  useEffect(() => {
    if (countdown <= 0) return;

    const timer = setTimeout(() => {
      setCountdown((prev) => prev - 1);
    }, 1000);

    return () => clearTimeout(timer);
  }, [countdown]);

  const formatTime = (seconds) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;

    return `${String(minutes).padStart(2, "0")}:${String(
      remainingSeconds
    ).padStart(2, "0")}`;
  };

  const handleChange = (value, index) => {
    if (!/^\d*$/.test(value)) return;

    const digit = value.slice(-1);
    const newOtp = [...otp];

    newOtp[index] = digit;

    setOtp(newOtp);
    setError("");

    if (digit && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (e, index) => {
    if (e.key === "Backspace") {
      if (!otp[index] && index > 0) {
        inputRefs.current[index - 1]?.focus();
      }
    }

    if (e.key === "ArrowLeft" && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }

    if (e.key === "ArrowRight" && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handlePaste = (e) => {
    e.preventDefault();

    const pastedCode = e.clipboardData
      .getData("text")
      .replace(/\D/g, "")
      .slice(0, 6);

    if (!pastedCode) return;

    const newOtp = Array(6).fill("");

    pastedCode.split("").forEach((digit, index) => {
      newOtp[index] = digit;
    });

    setOtp(newOtp);
    setError("");

    const nextIndex = Math.min(pastedCode.length, 5);
    inputRefs.current[nextIndex]?.focus();
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const code = otp.join("");

    if (code.length !== 6) {
      setError("Please enter the complete 6-digit security code.");
      return;
    }

    console.log("OTP Code:", code);

    navigate("/reset-password", {
      state: { email },
    });
  };

  const handleResend = () => {
    if (countdown > 0) return;

    console.log("Resend verification code to:", email);

    setOtp(["", "", "", "", "", ""]);
    setError("");
    setCountdown(36);

    inputRefs.current[0]?.focus();
  };

  return (
    <div className="w-full max-w-[306px] mx-auto">
      {/* Header */}
      <div className="text-center mb-5">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-vault-primary/10 border border-vault-primary/20 text-vault-primary-soft text-[9px] mb-3">
          <FiShield size={10} />
          Identity Verification
        </div>

        <h1 className="text-[21px] font-bold text-white mb-1.5">
          Enter verification code
        </h1>

        <p className="text-slate-400 text-[10px] leading-relaxed">
          We sent a 6-digit confirmation code to your email. Enter it
          below to verify your identity.
        </p>
      </div>

      {/* Verification Card */}
      <div className="bg-vault-card border border-slate-800 rounded-xl p-5">
        {/* Email */}
        <div className="flex items-center justify-between bg-slate-800/70 border border-slate-800 rounded-lg px-3 py-2.5 mb-5">
          <div className="flex items-center gap-2 min-w-0">
            <FiMail size={12} className="text-vault-primary-light shrink-0" />

            <span className="text-[9px] text-slate-200 truncate">
              {email}
            </span>
          </div>

          <Link
            to="/forgot-password"
            className="text-[9px] text-vault-primary-light hover:text-vault-primary-soft transition ml-2"
          >
            Change
          </Link>
        </div>

        <form onSubmit={handleSubmit}>
          {/* OTP Label */}
          <label className="block text-center text-[9px] font-medium tracking-wider text-slate-300 mb-2">
            6-DIGIT SECURITY CODE
          </label>

          {/* OTP Inputs */}
          <div className="flex justify-center gap-2 mb-4">
            {otp.map((digit, index) => (
              <input
                key={index}
                ref={(el) => (inputRefs.current[index] = el)}
                type="text"
                inputMode="numeric"
                autoComplete={index === 0 ? "one-time-code" : "off"}
                aria-label={`Verification digit ${index + 1}`}
                maxLength={1}
                value={digit}
                onChange={(e) => handleChange(e.target.value, index)}
                onKeyDown={(e) => handleKeyDown(e, index)}
                onPaste={handlePaste}
                className="w-8.25 h-9.5 text-center text-sm font-semibold text-white bg-slate-800 border border-slate-700 rounded-lg outline-none focus:border-vault-primary focus:ring-1 focus:ring-blue-500/30 transition"
              />
            ))}
          </div>

          {/* Error Message */}
          {error && (
            <p className="text-red-400 text-[9px] text-center mb-3">
              {error}
            </p>
          )}

          {/* Resend Code */}
          <div className="bg-slate-800/50 rounded-lg py-2.5 px-2 text-center mb-4">
            <span className="text-[9px] text-slate-400">
              Didn't get a code?{" "}
            </span>

            {countdown > 0 ? (
              <span className="text-[9px] text-slate-300">
                Resend in{" "}
                <span className="font-semibold text-white">
                  {formatTime(countdown)}
                </span>
              </span>
            ) : (
              <button
                type="button"
                onClick={handleResend}
                className="text-[9px] font-semibold text-vault-primary-light hover:text-vault-primary-soft transition"
              >
                Resend Code
              </button>
            )}
          </div>

          {/* Verify Button */}
          <button
            type="submit"
            className="w-full flex items-center justify-center gap-2 bg-slate-100 hover:bg-white text-slate-950 font-semibold text-[10px] py-2.5 rounded-lg transition duration-200"
          >
            <FiCheckCircle size={12} />
            Verify & Continue
            <FiArrowRight size={12} />
          </button>
        </form>

        {/* Back Link */}
        <div className="text-center mt-6">
          <Link
            to="/forgot-password"
            className="inline-flex items-center gap-1.5 text-[9px] text-slate-400 hover:text-white transition"
          >
            <FiArrowLeft size={10} />
            Back to Request Code
          </Link>
        </div>
      </div>
    </div>
  );
}

export default VerifyOTP;