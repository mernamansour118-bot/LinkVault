import { useState } from "react";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";
function VerifyOTP() {
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
const navigate = useNavigate();
  const handleChange = (value, index) => {
    if (!/^\d*$/.test(value)) return;

    const newOtp = [...otp];
    newOtp[index] = value.slice(-1);

    setOtp(newOtp);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const code = otp.join("");

    if (code.length !== 6) {
      alert("Please enter the 6-digit code");
      return;
    }

    console.log("OTP Code:", code);

navigate("/reset-password");
  };

  return (
    <div className="min-h-screen bg-[#020617] flex items-center justify-center px-4">

      <div className="w-full max-w-md bg-[#0f172a] p-8 rounded-2xl border border-slate-800">

        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-white mb-4">
            LinkVault
          </h1>

          <h2 className="text-2xl font-semibold text-white">
            Verify Your Email
          </h2>

          <p className="text-slate-400 text-sm mt-3">
            Enter the 6-digit verification code sent to your email.
          </p>
        </div>

        <form onSubmit={handleSubmit}>

          <div className="flex justify-center gap-3 mb-8">

            {otp.map((digit, index) => (
              <input
                key={index}
                type="text"
                inputMode="numeric"
                maxLength="1"
                value={digit}
                onChange={(e) => handleChange(e.target.value, index)}
                className="w-12 h-14 text-center text-xl font-bold text-white bg-slate-800 border border-slate-700 rounded-lg outline-none focus:border-blue-500"
              />
            ))}

          </div>

          <button
            type="submit"
            className="w-full bg-white text-slate-900 font-semibold py-3 rounded-lg hover:bg-slate-200 transition"
          >
            Verify Code
          </button>

        </form>

        <p className="text-center text-slate-400 text-sm mt-6">
          Didn't receive the code?
          <button className="text-blue-400 ml-1">
            Resend Code
          </button>
        </p>

        <div className="text-center mt-5">
          <Link
            to="/login"
            className="text-blue-400 text-sm"
          >
            Back to Login
          </Link>
        </div>

      </div>
    </div>
  );
}

export default VerifyOTP;