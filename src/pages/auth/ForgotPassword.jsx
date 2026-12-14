import { useState } from "react";
import { useFormik } from "formik";
import { Link, useNavigate } from "react-router-dom";
import {
  FiKey,
  FiMail,
  FiSend,
  FiArrowLeft,
  FiArrowRight,
} from "react-icons/fi";

import authService from "../../services/authService";
import { validateEmail } from "../../utils/validation";

function ForgotPassword() {
  const navigate = useNavigate();
  const [error, setError] = useState("");

  const formik = useFormik({
    initialValues: {
      email: "",
    },

    validate: (values) => {
      const errors = {};

      if (!values.email.trim()) {
        errors.email = "Email is required";
      } else if (!validateEmail(values.email)) {
        errors.email = "Please enter a valid email address";
      }

      return errors;
    },

    onSubmit: async (values, { setSubmitting }) => {
      setError("");

      try {
        await authService.forgotPassword({
          email: values.email.trim(),
        });

        navigate("/reset-password", {
          state: { email: values.email.trim() },
        });
      } catch (err) {
        setError(
          err.response?.data?.message ||
            "Something went wrong. Please try again."
        );
      } finally {
        setSubmitting(false);
      }
    },
  });

  return (
    <div className="w-full max-w-[440px] mx-auto">
      {/* Header */}
      <div className="text-center mb-6">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-vault-primary/10 border border-vault-primary/20 text-vault-primary-soft text-[11px] mb-4">
          <FiKey size={13} />
          Password Recovery
        </div>

        <h1 className="text-[28px] font-bold text-white mb-2">
          Reset your password
        </h1>

        <p className="text-slate-400 text-sm leading-relaxed">
          Forgot your password? Enter your email address and we will
          send you a 4-digit verification code to reset it.
        </p>
      </div>

      {/* Recovery Card */}
      <div className="bg-vault-card border border-slate-800 rounded-2xl p-8">
        <form onSubmit={formik.handleSubmit} className="space-y-4">
          {/* Email */}
          <div>
            <label
              htmlFor="email"
              className="block text-[11px] font-medium text-slate-300 mb-2"
            >
              REGISTERED EMAIL
            </label>

            <div className="relative">
              <FiMail
                size={16}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              />

              <input
                id="email"
                type="email"
                name="email"
                autoComplete="email"
                placeholder="you@domain.com"
                required
                value={formik.values.email}
                onChange={(e) => {
                  setError("");
                  formik.handleChange(e);
                }}
                onBlur={formik.handleBlur}
                className="w-full bg-slate-800/90 border border-slate-700 rounded-xl py-3 pl-10 pr-3 text-sm text-white placeholder:text-slate-500 outline-none focus:border-vault-primary transition"
              />
            </div>

            {formik.touched.email && formik.errors.email && (
              <p className="text-red-400 text-xs mt-2">
                {formik.errors.email}
              </p>
            )}
          </div>

          {/* API Error */}
          {error && (
            <p className="text-red-400 text-xs text-center">
              {error}
            </p>
          )}

          {/* Send Verification Code */}
          <button
            type="submit"
            disabled={formik.isSubmitting}
            className="w-full flex items-center justify-center gap-2 bg-slate-100 hover:bg-white text-slate-950 font-semibold text-sm py-3 rounded-xl transition duration-200 disabled:opacity-60 disabled:cursor-not-allowed"
          >
            <FiSend size={16} />
            {formik.isSubmitting
              ? "Sending..."
              : "Send Verification Code"}
            {!formik.isSubmitting && <FiArrowRight size={16} />}
          </button>
        </form>

        {/* Back to Login */}
        <div className="text-center mt-8">
          <Link
            to="/login"
            className="inline-flex items-center gap-2 text-xs text-slate-400 hover:text-white transition"
          >
            <FiArrowLeft size={13} />
            Back to Sign In
          </Link>
        </div>
      </div>
    </div>
  );
}

export default ForgotPassword;