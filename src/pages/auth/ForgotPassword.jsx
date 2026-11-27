
import { useFormik } from "formik";
import * as Yup from "yup";
import { Link, useNavigate } from "react-router-dom";

function ForgotPassword() {

  const navigate = useNavigate();

  const formik = useFormik({

    initialValues: {
      email: "",
    },

    validationSchema: Yup.object({

      email: Yup.string()
        .email("Invalid email address")
        .required("Email is required"),

    }),

    onSubmit: (values) => {

      console.log("Reset Request:", values);

      // Navigate to OTP page
      navigate("/verify-otp");

    },

  });

  return (

    <div className="min-h-screen bg-[#020617] flex items-center justify-center px-4">

      <div className="w-full max-w-md bg-[#0f172a] p-8 rounded-2xl border border-slate-800">

        {/* Header */}
        <div className="text-center mb-8">

          <h1 className="text-3xl font-bold text-white mb-4">
            LinkVault
          </h1>

          <h2 className="text-2xl font-semibold text-white">
            Forgot Password?
          </h2>

          <p className="text-slate-400 text-sm mt-3">
            Enter your email address and we'll send you a verification code.
          </p>

        </div>

        {/* Form */}
        <form
          onSubmit={formik.handleSubmit}
          className="space-y-5"
        >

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

            {/* Validation Error */}
            {formik.touched.email && formik.errors.email && (

              <p className="text-red-400 text-sm mt-1">
                {formik.errors.email}
              </p>

            )}

          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full bg-white text-slate-900 font-semibold py-3 rounded-lg hover:bg-slate-200 transition"
          >
            Send Verification Code
          </button>

        </form>

        {/* Back to Login */}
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

export default ForgotPassword;
