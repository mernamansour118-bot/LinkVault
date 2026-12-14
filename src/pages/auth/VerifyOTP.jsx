import { useEffect, useRef, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  FiShield,
  FiMail,
  FiCheckCircle,
  FiArrowRight,
  FiArrowLeft,
} from "react-icons/fi";

import authService from "../../services/authService";
import { validateOTP } from "../../utils/validation";

function VerifyOTP() {
  const [otp, setOtp] = useState(["", "", "", ""]);
  const [countdown, setCountdown] = useState(0);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [isVerifying, setIsVerifying] = useState(false);
  const [isResending, setIsResending] = useState(false);
  const [remainingAttempts, setRemainingAttempts] = useState(null);

  const inputRefs = useRef([]);
  const navigate = useNavigate();
  const location = useLocation();

const email =
  location.state?.email ||
  new URLSearchParams(location.search).get("email") ||
  sessionStorage.getItem("pendingVerificationEmail");

  useEffect(() => {
    if (!email) {
      navigate("/register", { replace: true });
    }
  }, [email, navigate]);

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
    setSuccess("");

    if (digit && index < 3) {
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

    if (e.key === "ArrowRight" && index < 3) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handlePaste = (e) => {
    e.preventDefault();

    const pastedCode = e.clipboardData
      .getData("text")
      .replace(/\D/g, "")
      .slice(0, 4);

    if (!pastedCode) return;

    const newOtp = Array(4).fill("");

    pastedCode.split("").forEach((digit, index) => {
      newOtp[index] = digit;
    });

    setOtp(newOtp);
    setError("");
    setSuccess("");

    const nextIndex = Math.min(pastedCode.length, 3);
    inputRefs.current[nextIndex]?.focus();
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const code = otp.join("");

    if (!validateOTP(code)) {
      setError("Please enter the complete 4-digit security code.");
      return;
    }

    setError("");
    setSuccess("");
    setIsVerifying(true);

    try {
      await authService.verifyOTP({
        email,
        otp: code,
      });

      navigate("/login", {
        replace: true,
        state: {
          email,
          message: "Your email has been verified successfully. Please log in.",
        },
      });
    } catch (error) {
      const message =
        error.response?.data?.message ||
        "Verification failed. Please check your code and try again.";

      setError(Array.isArray(message) ? message.join(" ") : message);
    } finally {
      setIsVerifying(false);
    }
  };

  const handleResend = async () => {
    if (countdown > 0 || isResending) return;

    setError("");
    setSuccess("");
    setIsResending(true);

    try {
      const response = await authService.resendOTP({ email });

      setOtp(["", "", "", ""]);
      setCountdown(36);

      if (typeof response.remainingAttempts === "number") {
        setRemainingAttempts(response.remainingAttempts);
      }

      setSuccess("A new verification code has been requested.");
      inputRefs.current[0]?.focus();
    } catch (error) {
      const status = error.response?.status;
      const message =
        error.response?.data?.message ||
        "Unable to resend the code. Please try again.";

      setError(Array.isArray(message) ? message.join(" ") : message);

      if (status === 429) {
        setCountdown(3600);
      }
    } finally {
      setIsResending(false);
    }
  };

  if (!email) return null;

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
          We sent a 4-digit confirmation code to your email. Enter it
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
            to="/register"
            className="text-[9px] text-vault-primary-light hover:text-vault-primary-soft transition ml-2"
          >
            Change
          </Link>
        </div>

        <form onSubmit={handleSubmit}>
          {/* OTP Label */}
          <label className="block text-center text-[9px] font-medium tracking-wider text-slate-300 mb-2">
            4-DIGIT SECURITY CODE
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

          {/* Success Message */}
          {success && (
            <p className="text-green-400 text-[9px] text-center mb-3">
              {success}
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
                disabled={isResending}
                className="text-[9px] font-semibold text-vault-primary-light hover:text-vault-primary-soft transition disabled:opacity-50"
              >
                {isResending ? "Sending..." : "Resend Code"}
              </button>
            )}

            {remainingAttempts !== null && (
              <p className="text-[9px] text-slate-500 mt-1">
                {remainingAttempts} resend attempts remaining
              </p>
            )}
          </div>

          {/* Verify Button */}
          <button
            type="submit"
            disabled={isVerifying}
            className="w-full flex items-center justify-center gap-2 bg-slate-100 hover:bg-white text-slate-950 font-semibold text-[10px] py-2.5 rounded-lg transition duration-200 disabled:opacity-60 disabled:cursor-not-allowed"
          >
            <FiCheckCircle size={12} />
            {isVerifying ? "Verifying..." : "Verify & Continue"}
            {!isVerifying && <FiArrowRight size={12} />}
          </button>
        </form>

        {/* Back Link */}
        <div className="text-center mt-6">
          <Link
            to="/register"
            className="inline-flex items-center gap-1.5 text-[9px] text-slate-400 hover:text-white transition"
          >
            <FiArrowLeft size={10} />
            Back to Register
          </Link>
        </div>
      </div>
    </div>
  );
}

export default VerifyOTP;