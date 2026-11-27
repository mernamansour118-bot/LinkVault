
import { useState } from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import { Link, useNavigate } from "react-router-dom";

function ResetPassword() {

  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);

  const formik = useFormik({

    initialValues: {
      password: "",
      confirmPassword: "",
    },

    validationSchema: Yup.object({

      password: Yup.string()
        .min(8, "Password must be at least 8 characters")
        .required("Password is required"),

      confirmPassword: Yup.string()
        .oneOf([Yup.ref("password")], "Passwords must match")
        .required("Please confirm your password"),

    }),

    onSubmit: (values) => {

      console.log("New Password:", values.password);

      navigate("/login");

    },

  });

  return (

    <div className="min-h-screen bg-[#020617] flex items-center justify-center px-4">

      <div className="w-full max-w-md bg-[#0f172a] p-8 rounded-2xl border border-slate-800">

        <div className="text-center mb-8">

          <h1 className="text-3xl font-bold text-white mb-4">
            LinkVault
          </h1>

          <h2 className="text-2xl font-semibold text-white">
            Reset Password
          </h2>

          <p className="text-slate-400 text-sm mt-3">
            Create a new password for your account.
          </p>

        </div>

        <form onSubmit={formik.handleSubmit} className="space-y-5">

          <div>

            <label className="block text-sm text-slate-300 mb-2">
              New Password
            </label>

            <input
              type={showPassword ? "text" : "password"}
              name="password"
              placeholder="Enter new password"
              value={formik.values.password}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              className="w-full bg-slate-800 text-white border border-slate-700 rounded-lg p-3 outline-none focus:border-blue-500"
            />

            {formik.touched.password && formik.errors.password && (

              <p className="text-red-400 text-sm mt-1">
                {formik.errors.password}
              </p>

            )}

          </div>

          <div>

            <label className="block text-sm text-slate-300 mb-2">
              Confirm Password
            </label>

            <input
              type={showPassword ? "text" : "password"}
              name="confirmPassword"
              placeholder="Confirm new password"
              value={formik.values.confirmPassword}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              className="w-full bg-slate-800 text-white border border-slate-700 rounded-lg p-3 outline-none focus:border-blue-500"
            />

            {formik.touched.confirmPassword && formik.errors.confirmPassword && (

              <p className="text-red-400 text-sm mt-1">
                {formik.errors.confirmPassword}
              </p>

            )}

          </div>

          <label className="flex items-center gap-2 text-slate-400 text-sm">

            <input
              type="checkbox"
              checked={showPassword}
              onChange={() => setShowPassword(!showPassword)}
            />

            Show Password

          </label>

          <button
            type="submit"
            className="w-full bg-white text-slate-900 font-semibold py-3 rounded-lg hover:bg-slate-200 transition"
          >
            Reset Password
          </button>

        </form>

        <div className="text-center mt-6">

          <Link
            to="/login"
            className="text-blue-400 text-sm hover:text-blue-300"
          >
            Back to Login
          </Link>

        </div>

      </div>

    </div>

  );

}

export default ResetPassword;
