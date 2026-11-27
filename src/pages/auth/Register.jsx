import { useFormik } from "formik";
import * as Yup from "yup";

function Register() {

  const formik = useFormik({

    initialValues: {
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
    },

    validationSchema: Yup.object({

      name: Yup.string()
        .required("Name is required"),

      email: Yup.string()
        .email("Invalid email")
        .required("Email is required"),

      password: Yup.string()
        .min(8, "Password must be at least 8 characters")
        .required("Password is required"),

      confirmPassword: Yup.string()
        .oneOf([Yup.ref("password")], "Passwords must match")
        .required("Please confirm your password"),

    }),

    onSubmit: (values) => {
      console.log("Register Data:", values);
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
            Create Account
          </h2>

          <p className="text-slate-400 text-sm mt-2">
            Start organizing your bookmarks
          </p>

        </div>

        <form onSubmit={formik.handleSubmit} className="space-y-4">

          {[
            { name: "name", label: "Full Name", type: "text" },
            { name: "email", label: "Email Address", type: "email" },
            { name: "password", label: "Password", type: "password" },
            { name: "confirmPassword", label: "Confirm Password", type: "password" },
          ].map((field) => (

            <div key={field.name}>

              <label className="block text-sm text-slate-300 mb-2">
                {field.label}
              </label>

              <input
                type={field.type}
                name={field.name}
                placeholder={`Enter ${field.label}`}
                value={formik.values[field.name]}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                className="w-full bg-slate-800 text-white border border-slate-700 rounded-lg p-3 outline-none focus:border-blue-500"
              />

              {formik.touched[field.name] && formik.errors[field.name] && (

                <p className="text-red-400 text-sm mt-1">
                  {formik.errors[field.name]}
                </p>

              )}

            </div>

          ))}

          <button
            type="submit"
            className="w-full bg-white text-slate-900 font-semibold py-3 rounded-lg hover:bg-slate-200 transition"
          >
            Create Account
          </button>

        </form>

        <p className="text-center text-slate-400 text-sm mt-6">
          Already have an account?
        </p>

      </div>

    </div>

  );

}

export default Register;