import { useFormik } from "formik";
import * as Yup from "yup";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function Login() {
  const [showPassword, setShowPassword] = useState(false);

  const navigate = useNavigate();

  const formik = useFormik({
    initialValues: {
      email: "",
      password: "",
    },

    validationSchema: Yup.object({
      email: Yup.string()
        .email("Invalid email address")
        .required("Email is required"),

      password: Yup.string()
        .min(8, "Password must be at least 8 characters")
        .required("Password is required"),
    }),

    onSubmit: (values) => {
      // Save login status
      localStorage.setItem(
        "linkvault_user",
        JSON.stringify({
          email: values.email,
        })
      );

      // Navigate to Dashboard
      navigate("/dashboard");
    },
  });

  return (
    <div className="min-h-screen bg-[#020617] flex items-center justify-center px-4">
      <div className="w-full max-w-md bg-[#0f172a] p-8 rounded-2xl border border-slate-800">

        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">
            LinkVault
          </h1>

          <h2 className="text-xl font-semibold text-white">
            Welcome back
          </h2>

          <p className="text-slate-400 text-sm mt-2">
            Sign in to access your saved bookmarks
          </p>
        </div>

        <form onSubmit={formik.handleSubmit} className="space-y-5">

          {/* Email */}
          <div>
            <label className="block text-sm text-slate-300 mb-2">
              Email Address
            </label>

            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              value={formik.values.email}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              className="w-full bg-slate-800 text-white border border-slate-700 rounded-lg p-3 outline-none focus:border-blue-500"
            />

            {formik.touched.email && formik.errors.email && (
              <p className="text-red-400 text-sm mt-1">
                {formik.errors.email}
              </p>
            )}
          </div>

          {/* Password */}
          <div>
            <label className="block text-sm text-slate-300 mb-2">
              Password
            </label>

            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                placeholder="Enter your password"
                value={formik.values.password}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                className="w-full bg-slate-800 text-white border border-slate-700 rounded-lg p-3 pr-16 outline-none focus:border-blue-500"
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-3 text-blue-400 text-sm"
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>

            {formik.touched.password && formik.errors.password && (
              <p className="text-red-400 text-sm mt-1">
                {formik.errors.password}
              </p>
            )}
          </div>

          {/* Remember me */}
          <div className="flex justify-between items-center text-sm">
            <label className="flex items-center gap-2 text-slate-400">
              <input type="checkbox" />
              Remember me
            </label>

            <Link
              to="/forgot-password"
              className="text-blue-400 hover:text-blue-300"
            >
              Forgot Password?
            </Link>
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="w-full bg-white text-slate-900 font-semibold py-3 rounded-lg hover:bg-slate-200 transition"
          >
            Sign In
          </button>

        </form>

        <p className="text-center text-slate-400 text-sm mt-6">
          Don't have an account?

          <Link to="/register" className="text-blue-400 ml-1">
            Register
          </Link>
        </p>

      </div>
    </div>
  );
}

export default Login;