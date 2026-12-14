import { useState } from "react";
import { useFormik } from "formik";
import { Link, useNavigate, useLocation } from "react-router-dom";
import {
  FiShield,
  FiMail,
  FiLock,
  FiEye,
  FiEyeOff,
  FiLogIn,
  FiArrowRight,
} from "react-icons/fi";
import { FcGoogle } from "react-icons/fc";
import { FiGithub } from "react-icons/fi";

import authService from "../../services/authService";
import { validateEmail } from "../../utils/validation";

function Login() {
  const [showPassword, setShowPassword] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const navigate = useNavigate();
  const location = useLocation();

  const formik = useFormik({
    initialValues: {
      email: location.state?.email || "",
      password: "",
      rememberMe: false,
    },

    validate: (values) => {
      const errors = {};

      if (!values.email.trim()) {
        errors.email = "Email is required.";
      } else if (!validateEmail(values.email)) {
        errors.email = "Please enter a valid email address.";
      }

      if (!values.password) {
        errors.password = "Password is required.";
      }

      return errors;
    },

    onSubmit: async (values) => {
      setSubmitError("");

      try {
        const response = await authService.login({
          email: values.email.trim(),
          password: values.password,
        });

        if (!response.accessToken) {
          throw new Error("Access token was not returned by the server.");
        }

        // Save access token
        localStorage.setItem("accessToken", response.accessToken);

        // Save user data if available
        if (response.user) {
          localStorage.setItem("user", JSON.stringify(response.user));
        }

        // Redirect to dashboard
        navigate("/dashboard", { replace: true });
      } catch (error) {
        const message =
          error.response?.data?.message ||
          error.message ||
          "Login failed. Please check your credentials and try again.";

        setSubmitError(
          Array.isArray(message) ? message.join(" ") : message
        );
      }
    },
  });

  return (
    <div className="w-full max-w-85 mx-auto">
      {/* Header */}
      <div className="text-center mb-6">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-vault-primary/10 border border-vault-primary/20 text-vault-primary-soft text-[10px] mb-3">
          <FiShield size={11} />
          Secure Sign In
        </div>

        <h1 className="text-2xl font-bold text-white mb-2">
          Welcome back
        </h1>

        <p className="text-slate-400 text-xs leading-relaxed">
          Sign in to your LinkVault account to access your saved links
          and collections.
        </p>
      </div>

      {/* Login Card */}
      <div className="bg-vault-card border border-vault-border rounded-xl p-5">
        <form onSubmit={formik.handleSubmit} className="space-y-3">
          {/* Email */}
          <div>
            <label
              htmlFor="email"
              className="block text-[10px] font-medium text-slate-300 mb-1.5"
            >
              EMAIL ADDRESS
            </label>

            <div className="relative">
              <FiMail
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                size={14}
              />

              <input
                id="email"
                type="email"
                name="email"
                autoComplete="email"
                placeholder="you@example.com"
                value={formik.values.email}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                className="w-full bg-slate-800/90 border border-slate-700 rounded-lg py-2.5 pl-9 pr-3 text-xs text-white placeholder:text-slate-500 outline-none focus:border-vault-primary transition"
              />
            </div>

            {formik.touched.email && formik.errors.email && (
              <p className="text-red-400 text-[9px] mt-1">
                {formik.errors.email}
              </p>
            )}
          </div>

          {/* Password */}
          <div>
            <div className="flex justify-between items-center mb-1.5">
              <label
                htmlFor="password"
                className="text-[10px] font-medium text-slate-300"
              >
                PASSWORD
              </label>

              <Link
                to="/forgot-password"
                className="text-[10px] text-vault-primary-light hover:text-vault-primary-soft transition"
              >
                Forgot password?
              </Link>
            </div>

            <div className="relative">
              <FiLock
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                size={14}
              />

              <input
                id="password"
                type={showPassword ? "text" : "password"}
                name="password"
                autoComplete="current-password"
                placeholder="••••••••"
                value={formik.values.password}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                className="w-full bg-slate-800/90 border border-slate-700 rounded-lg py-2.5 pl-9 pr-10 text-xs text-white placeholder:text-slate-500 outline-none focus:border-vault-primary transition"
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white transition"
                aria-label="Toggle password visibility"
              >
                {showPassword ? (
                  <FiEyeOff size={14} />
                ) : (
                  <FiEye size={14} />
                )}
              </button>
            </div>

            {formik.touched.password && formik.errors.password && (
              <p className="text-red-400 text-[9px] mt-1">
                {formik.errors.password}
              </p>
            )}
          </div>

          {/* Remember Me */}
          <div className="flex items-center gap-2 pt-1">
            <input
              id="rememberMe"
              type="checkbox"
              name="rememberMe"
              checked={formik.values.rememberMe}
              onChange={formik.handleChange}
              className="w-3 h-3 accent-blue-500 cursor-pointer"
            />

            <label
              htmlFor="rememberMe"
              className="text-[10px] text-slate-400 cursor-pointer"
            >
              Remember me on this device
            </label>
          </div>

          {/* Error Message */}
          {submitError && (
            <p className="text-red-400 text-[10px] text-center">
              {submitError}
            </p>
          )}

          {/* Sign In Button */}
          <button
            type="submit"
            disabled={formik.isSubmitting}
            className="w-full flex items-center justify-center gap-2 bg-slate-100 hover:bg-white text-slate-950 font-semibold text-xs py-2.5 rounded-lg transition duration-200 disabled:opacity-60 disabled:cursor-not-allowed"
          >
            <FiLogIn size={14} />
            {formik.isSubmitting ? "Signing In..." : "Sign In"}
          </button>
        </form>

        {/* Divider */}
        <div className="flex items-center gap-3 my-4">
          <div className="flex-1 h-px bg-slate-800"></div>

          <span className="text-[9px] text-slate-500">
            OR CONTINUE WITH
          </span>

          <div className="flex-1 h-px bg-slate-800"></div>
        </div>

        {/* Social Login */}
        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            className="flex items-center justify-center gap-2 bg-slate-800 hover:bg-slate-700 text-slate-200 text-[11px] py-2.5 rounded-lg transition"
          >
            <FcGoogle size={15} />
            Google
          </button>

          <button
            type="button"
            className="flex items-center justify-center gap-2 bg-slate-800 hover:bg-slate-700 text-slate-200 text-[11px] py-2.5 rounded-lg transition"
          >
            <FiGithub size={15} />
            GitHub
          </button>
        </div>

        {/* Register Link */}
        <p className="text-center text-[10px] text-slate-400 mt-5">
          Don't have an account?

          <Link
            to="/register"
            className="text-white font-medium ml-1 hover:text-vault-primary-light transition"
          >
            Create one now
            <FiArrowRight className="inline ml-1" size={11} />
          </Link>
        </p>
      </div>
    </div>
  );
}

export default Login;