import { useState } from "react";
import { useFormik } from "formik";
import { Link } from "react-router-dom";
import {
  FiUser,
  FiMail,
  FiLock,
  FiEye,
  FiEyeOff,
  FiUserPlus,
  FiArrowRight,
  FiShield,
} from "react-icons/fi";
import { FcGoogle } from "react-icons/fc";
import { FiGithub } from "react-icons/fi";

function Register() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const formik = useFormik({
    initialValues: {
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
      agreeToTerms: false,
    },

    onSubmit: (values) => {
      setSubmitError("");

      if (values.password.length < 8) {
        setSubmitError("Password must be at least 8 characters.");
        return;
      }

      if (values.password !== values.confirmPassword) {
        setSubmitError("Passwords do not match.");
        return;
      }

      if (!values.agreeToTerms) {
        setSubmitError("Please agree to the Terms of Service.");
        return;
      }

      console.log("Register Form Data:", values);
    },
  });

  const inputClass =
    "w-full bg-slate-800/90 border border-slate-700 rounded-lg py-2.5 pl-9 pr-10 text-xs text-white placeholder:text-slate-500 outline-none focus:border-vault-primary transition";

  return (
    <div className="w-full max-w-[340px] mx-auto">
      {/* Header */}
      <div className="text-center mb-6">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-vault-primary/10 border border-vault-primary/20 text-vault-primary-soft text-[10px] mb-3">
          <FiShield size={11} />
          Free Vault Account
        </div>

        <h1 className="text-2xl font-bold text-white mb-2">
          Create your account
        </h1>

        <p className="text-slate-400 text-xs leading-relaxed">
          Join LinkVault to store, tag, and organize all your essential
          bookmarks in one secure vault.
        </p>
      </div>

      {/* Register Card */}
      <div className="bg-vault-card border border-slate-800 rounded-xl p-5">
        <form onSubmit={formik.handleSubmit} className="space-y-3">
          {/* Full Name */}
          <div>
            <label
              htmlFor="name"
              className="block text-[10px] font-medium text-slate-300 mb-1.5"
            >
              FULL NAME
            </label>

            <div className="relative">
              <FiUser
                size={14}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              />

              <input
                id="name"
                type="text"
                name="name"
                autoComplete="name"
                placeholder="Sarah Connor"
                required
                value={formik.values.name}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                className={inputClass}
              />
            </div>
          </div>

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
                size={14}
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
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                className={inputClass}
              />
            </div>
          </div>

          {/* Password */}
          <div>
            <label
              htmlFor="password"
              className="block text-[10px] font-medium text-slate-300 mb-1.5"
            >
              PASSWORD
            </label>

            <div className="relative">
              <FiLock
                size={14}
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
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                className={inputClass}
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white"
                aria-label="Toggle password visibility"
              >
                {showPassword ? <FiEyeOff size={14} /> : <FiEye size={14} />}
              </button>
            </div>
          </div>

          {/* Confirm Password */}
          <div>
            <label
              htmlFor="confirmPassword"
              className="block text-[10px] font-medium text-slate-300 mb-1.5"
            >
              CONFIRM PASSWORD
            </label>

            <div className="relative">
              <FiLock
                size={14}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              />

              <input
                id="confirmPassword"
                type={showConfirmPassword ? "text" : "password"}
                name="confirmPassword"
                autoComplete="new-password"
                placeholder="Repeat your password"
                required
                value={formik.values.confirmPassword}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                className={inputClass}
              />

              <button
                type="button"
                onClick={() =>
                  setShowConfirmPassword(!showConfirmPassword)
                }
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white"
                aria-label="Toggle confirm password visibility"
              >
                {showConfirmPassword ? (
                  <FiEyeOff size={14} />
                ) : (
                  <FiEye size={14} />
                )}
              </button>
            </div>
          </div>

          {/* Terms and Privacy */}
          <label className="flex items-start gap-2 pt-1 cursor-pointer">
            <input
              id="agreeToTerms"
              type="checkbox"
              name="agreeToTerms"
              required
              checked={formik.values.agreeToTerms}
              onChange={formik.handleChange}
              className="w-3 h-3 mt-0.5 accent-blue-500 shrink-0"
            />

            <span className="text-[9px] text-slate-400 leading-relaxed">
              I agree to LinkVault's{" "}
              <span className="text-vault-primary-light">Terms of Service</span>
              {" "}and{" "}
              <span className="text-vault-primary-light">Privacy Policy</span>
            </span>
          </label>

          {/* Error Message */}
          {submitError && (
            <p className="text-red-400 text-[10px] text-center">
              {submitError}
            </p>
          )}

          {/* Create Account */}
          <button
            type="submit"
            className="w-full flex items-center justify-center gap-2 bg-slate-100 hover:bg-white text-slate-950 font-semibold text-xs py-2.5 rounded-lg transition duration-200"
          >
            <FiUserPlus size={14} />
            Create Account
          </button>
        </form>

        {/* Divider */}
        <div className="flex items-center gap-3 my-4">
          <div className="flex-1 h-px bg-slate-800" />

          <span className="text-[9px] text-slate-500">
            OR SIGN UP WITH
          </span>

          <div className="flex-1 h-px bg-slate-800" />
        </div>

        {/* Social Sign Up */}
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

        {/* Login Link */}
        <p className="text-center text-[10px] text-slate-400 mt-5">
          Already have an account?

          <Link
            to="/login"
            className="text-white font-medium ml-1 hover:text-vault-primary-light transition"
          >
            Sign In
            <FiArrowRight className="inline ml-1" size={11} />
          </Link>
        </p>
      </div>
    </div>
  );
}

export default Register;