import { useState } from "react";
import { useFormik } from "formik";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  FiKey,
  FiMail,
  FiShield,
  FiLock,
  FiEye,
  FiEyeOff,
} from "react-icons/fi";

import authService from "../../services/authService";
import {
  validatePassword,
  validateOTP,
  passwordsMatch,
} from "../../utils/validation";

function ResetPassword() {
  const navigate = useNavigate();
  const location = useLocation();

  const email = location.state?.email;

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const formik = useFormik({
    initialValues: {
      otp: "",
      password: "",
      confirmPassword: "",
    },

    validate: (values) => {
      const errors = {};

      if (!values.otp) {
        errors.otp = "OTP is required";
      } else if (!validateOTP(values.otp)) {
        errors.otp = "OTP must be exactly 4 digits";
      }

      if (!values.password) {
        errors.password = "Password is required";
      } else if (!validatePassword(values.password)) {
        errors.password =
          "Password must be at least 8 characters and include uppercase, lowercase, number, and special character (@$!%*?&).";
      }

      if (!values.confirmPassword) {
        errors.confirmPassword = "Please confirm your password";
      } else if (
        !passwordsMatch(values.password, values.confirmPassword)
      ) {
        errors.confirmPassword = "Passwords do not match";
      }

      return errors;
    },

    onSubmit: async (values, { setSubmitting }) => {
      setSubmitError("");

      try {
        await authService.resetPassword({
          email,
          otp: values.otp,
          newPassword: values.password,
          confirmNewPassword: values.confirmPassword,
        });

        navigate("/login", {
          state: {
            email,
            successMessage: "Password reset successfully. Please sign in.",
          },
        });
      } catch (err) {
        setSubmitError(
          err.response?.data?.message ||
            "Unable to reset password. Please check your OTP and try again."
        );
      } finally {
        setSubmitting(false);
      }
    },
  });

  if (!email) {
    navigate("/forgot-password", { replace: true });
    return null;
  }

  return (
    <div className="w-full max-w-[306px] mx-auto">
      {/* Header */}
      <div className="text-center mb-5">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-vault-primary/10 border border-vault-primary/20 text-vault-primary-soft text-[9px] mb-3">
          <FiKey size={10} />
          Security Verification
        </div>

        <h1 className="text-[21px] font-bold text-white mb-1.5">
          Reset Your Password
        </h1>

        <p className="text-slate-400 text-[10px] leading-relaxed">
          Enter your 4-digit OTP code and choose a new secure
          password for your vault.
        </p>
      </div>

      {/* Reset Password Card */}
      <div className="bg-vault-card border border-slate-800 rounded-xl p-5">
        <form onSubmit={formik.handleSubmit} className="space-y-3">
          {/* Verified Email */}
          <div className="flex items-center justify-between bg-slate-800/70 border border-slate-800 rounded-lg px-3 py-2.5">
            <div className="flex items-center gap-2 min-w-0">
              <FiMail size={12} className="text-vault-primary-light shrink-0" />

              <span className="text-[9px] text-slate-200 truncate">
                {email}
              </span>
            </div>

            <div className="flex items-center gap-1 text-emerald-400 shrink-0">
              <FiShield size={11} />
              <span className="text-[8px]">Verified Email</span>
            </div>
          </div>

          {/* OTP */}
          <div>
            <label
              htmlFor="otp"
              className="block text-[9px] font-medium tracking-wide text-slate-300 mb-1.5"
            >
              4-DIGIT OTP CODE
            </label>

            <input
              id="otp"
              type="text"
              name="otp"
              inputMode="numeric"
              maxLength={4}
              placeholder="Enter your OTP"
              value={formik.values.otp}
              onChange={(e) => {
                const value = e.target.value.replace(/\D/g, "").slice(0, 4);
                formik.setFieldValue("otp", value);
                setSubmitError("");
              }}
              onBlur={formik.handleBlur}
              className="w-full bg-slate-800/90 border border-slate-700 rounded-lg py-2.5 px-3 text-[10px] text-white placeholder:text-slate-500 outline-none focus:border-vault-primary transition"
            />

            {formik.touched.otp && formik.errors.otp && (
              <p className="text-red-400 text-[9px] mt-1">
                {formik.errors.otp}
              </p>
            )}
          </div>

          {/* New Password */}
          <div>
            <label
              htmlFor="password"
              className="block text-[9px] font-medium tracking-wide text-slate-300 mb-1.5"
            >
              NEW PASSWORD
            </label>

            <div className="relative">
              <FiLock
                size={13}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              />

              <input
                id="password"
                type={showPassword ? "text" : "password"}
                name="password"
                autoComplete="new-password"
                placeholder="At least 8 characters"
                minLength={8}
                required
                value={formik.values.password}
                onChange={(e) => {
                  setSubmitError("");
                  formik.handleChange(e);
                }}
                onBlur={formik.handleBlur}
                className="w-full bg-slate-800/90 border border-slate-700 rounded-lg py-2.5 pl-9 pr-9 text-[10px] text-white placeholder:text-slate-500 outline-none focus:border-vault-primary transition"
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                aria-label="Toggle new password visibility"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white transition"
              >
                {showPassword ? (
                  <FiEyeOff size={13} />
                ) : (
                  <FiEye size={13} />
                )}
              </button>
            </div>

            {formik.touched.password && formik.errors.password && (
              <p className="text-red-400 text-[9px] mt-1">
                {formik.errors.password}
              </p>
            )}
          </div>

          {/* Confirm Password */}
          <div>
            <label
              htmlFor="confirmPassword"
              className="block text-[9px] font-medium tracking-wide text-slate-300 mb-1.5"
            >
              CONFIRM NEW PASSWORD
            </label>

            <div className="relative">
              <FiLock
                size={13}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              />

              <input
                id="confirmPassword"
                type={showConfirmPassword ? "text" : "password"}
                name="confirmPassword"
                autoComplete="new-password"
                placeholder="Repeat your new password"
                required
                value={formik.values.confirmPassword}
                onChange={(e) => {
                  setSubmitError("");
                  formik.handleChange(e);
                }}
                onBlur={formik.handleBlur}
                className="w-full bg-slate-800/90 border border-slate-700 rounded-lg py-2.5 pl-9 pr-9 text-[10px] text-white placeholder:text-slate-500 outline-none focus:border-vault-primary transition"
              />

              <button
                type="button"
                onClick={() =>
                  setShowConfirmPassword(!showConfirmPassword)
                }
                aria-label="Toggle confirm password visibility"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white transition"
              >
                {showConfirmPassword ? (
                  <FiEyeOff size={13} />
                ) : (
                  <FiEye size={13} />
                )}
              </button>
            </div>

            {formik.touched.confirmPassword &&
              formik.errors.confirmPassword && (
                <p className="text-red-400 text-[9px] mt-1">
                  {formik.errors.confirmPassword}
                </p>
              )}
          </div>

          {/* Error Message */}
          {submitError && (
            <p className="text-red-400 text-[9px] text-center">
              {submitError}
            </p>
          )}

          {/* Reset Button */}
          <button
            type="submit"
            disabled={formik.isSubmitting}
            className="w-full flex items-center justify-center gap-2 bg-slate-100 hover:bg-white text-slate-950 font-semibold text-[10px] py-2.5 rounded-lg transition duration-200 disabled:opacity-60 disabled:cursor-not-allowed"
          >
            <FiKey size={12} />
            {formik.isSubmitting ? "Resetting..." : "Reset Password"}
          </button>
        </form>

        {/* Sign In */}
        <div className="text-center mt-4">
          <p className="text-[9px] text-slate-400">
            Remember your credentials?{" "}
            <Link
              to="/login"
              className="text-white font-medium hover:text-vault-primary-soft transition"
            >
              Sign In
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default ResetPassword;