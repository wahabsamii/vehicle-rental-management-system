
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { SERVER_URL } from "../utils/api";
import colors from "../utils/colors";
import { useDispatch } from "react-redux";
import { signInSuccess } from "../redux/user/userSlice";
import { toast } from "react-toastify";

function Login() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const dispatch = useDispatch();
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!formData.email || !formData.password) {
      setError("Please enter your email and password.");
      return;
    }

    try {
      setLoading(true);

      const { data } = await axios.post(
        `${SERVER_URL}/api/auth/login`,
        formData,
        { withCredentials: true }
      );


      if (data.success) {
        dispatch(signInSuccess(data.user));
        toast.success(data.message || 'Login Successfully');
        navigate("/");
      } else {
        setError(data.message || "Invalid email or password.");
      }
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to login. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const primary = colors.primary || "#5936E8";
  const secondary = colors.secondary || "#FF9D0A";

  return (
    <div className="min-h-screen bg-[#f5f5f5] text-[#111] pb-8">

      {/* Navbar */}
      <nav className="h-[90px] bg-white flex items-center justify-between px-6 sm:px-10 lg:px-[5%] max-w-[1440px] mx-auto">

        <Link to="/" className="flex items-center gap-3 text-black no-underline">
          <svg
            viewBox="0 0 24 24"
            className="w-9 h-9"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M5 17h14l1-6-2-5H6l-2 5 1 6Z" />
            <path d="M4 11h16M7 6l1-2h8l1 2M7 17v2m10-2v2" />
            <circle cx="7" cy="14" r="1" />
            <circle cx="17" cy="14" r="1" />
          </svg>

          <span className="font-bold text-base">Car Rental</span>
        </Link>

        <Link
          to="/"
          className="flex items-center gap-2 text-sm font-semibold text-gray-700 hover:text-black transition"
        >
          <span className="text-xl" style={{ color: primary }}>←</span>
          Back to Home
        </Link>
      </nav>

      {/* Main */}
      <main className="max-w-[1440px] mx-auto px-4 sm:px-7 lg:px-[3.5%] mt-5">

        <section
          className="relative overflow-hidden rounded-[25px] lg:rounded-[30px] min-h-[600px] lg:min-h-[570px] px-6 py-12 sm:px-10 lg:px-[5.5%] grid grid-cols-1 lg:grid-cols-[1fr_430px] gap-12 lg:gap-14 items-center"
          style={{ backgroundColor: primary }}
        >

          {/* Background Decorations */}
          <div className="absolute -top-64 left-[20%] w-[450px] h-[450px] rounded-full border border-white/10 shadow-[0_0_0_30px_rgba(255,255,255,0.02),0_0_0_60px_rgba(255,255,255,0.02)] pointer-events-none" />

          <div className="absolute -bottom-64 right-[15%] w-[350px] h-[350px] rounded-full border border-white/10 shadow-[0_0_0_30px_rgba(255,255,255,0.02),0_0_0_60px_rgba(255,255,255,0.02)] pointer-events-none" />

          {/* Left Content */}
          <div className="relative z-10 text-white max-w-[540px]">

            <span className="inline-block text-xs font-bold tracking-[2px] text-white/80 mb-5">
              YOUR JOURNEY STARTS HERE
            </span>

            <h1 className="text-[38px] sm:text-[46px] lg:text-[55px] leading-[1.15] font-extrabold tracking-tight mb-6">
              Drive your
              <br />
              dreams with
              <br />
              <span style={{ color: secondary }}>confidence.</span>
            </h1>

            <p className="max-w-[420px] text-sm leading-7 text-white/85">
              Sign in to explore our collection of premium vehicles
              and enjoy a smooth, hassle-free rental experience.
            </p>

            <div className="flex flex-col items-start gap-4 mt-8">

              {[
                "Easy online booking",
                "Premium vehicle collection",
                "Reliable customer support",
              ].map((item) => (
                <div key={item} className="flex items-center gap-3 text-sm text-white">
                  <span className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center text-xs font-bold">
                    ✓
                  </span>
                  {item}
                </div>
              ))}

            </div>
          </div>

          {/* Login Card */}
          <div className="relative z-10 w-full max-w-[430px] mx-auto bg-white rounded-[20px] p-6 sm:p-8 shadow-2xl">

            {/* Card Heading */}
            <div className="text-center mb-7">

              <div
                className="w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-4"
                style={{ backgroundColor: `${primary}15`, color: primary }}
              >
                <svg
                  viewBox="0 0 24 24"
                  className="w-7 h-7"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                  <circle cx="12" cy="7" r="4" />
                </svg>
              </div>

              <h2 className="text-[26px] font-bold text-black mb-2">
                Welcome Back!
              </h2>

              <p className="text-gray-500 text-sm">
                Login to your account to continue.
              </p>
            </div>

            <form onSubmit={handleSubmit}>

              {/* Error */}
              {error && (
                <div className="bg-red-50 border border-red-200 text-red-600 text-xs rounded-lg px-4 py-3 mb-5">
                  {error}
                </div>
              )}

              {/* Email */}
              <div className="mb-5">

                <label
                  htmlFor="email"
                  className="block text-sm font-semibold text-gray-800 mb-2"
                >
                  Email Address
                </label>

                <div className="h-[49px] flex items-center gap-3 px-4 bg-gray-50 border border-gray-200 rounded-xl transition focus-within:border-purple-500 focus-within:bg-white focus-within:ring-2 focus-within:ring-purple-100">

                  <svg
                    viewBox="0 0 24 24"
                    className="w-5 h-5 text-gray-400 shrink-0"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                  >
                    <rect x="3" y="5" width="18" height="14" rx="2" />
                    <path d="m3 7 9 6 9-6" />
                  </svg>

                  <input
                    id="email"
                    type="email"
                    name="email"
                    placeholder="Enter your email"
                    value={formData.email}
                    onChange={handleChange}
                    autoComplete="email"
                    required
                    className="w-full h-full bg-transparent outline-none border-none text-sm text-gray-800 placeholder:text-gray-400"
                  />
                </div>
              </div>

              {/* Password */}
              <div className="mb-5">

                <label
                  htmlFor="password"
                  className="block text-sm font-semibold text-gray-800 mb-2"
                >
                  Password
                </label>

                <div className="h-[49px] flex items-center gap-3 px-4 bg-gray-50 border border-gray-200 rounded-xl transition focus-within:border-purple-500 focus-within:bg-white focus-within:ring-2 focus-within:ring-purple-100">

                  <svg
                    viewBox="0 0 24 24"
                    className="w-5 h-5 text-gray-400 shrink-0"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                  >
                    <rect x="3" y="10" width="18" height="11" rx="2" />
                    <path d="M7 10V7a5 5 0 0 1 10 0v3" />
                  </svg>

                  <input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    name="password"
                    placeholder="Enter your password"
                    value={formData.password}
                    onChange={handleChange}
                    autoComplete="current-password"
                    required
                    className="w-full h-full bg-transparent outline-none border-none text-sm text-gray-800 placeholder:text-gray-400"
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="shrink-0 text-gray-400 hover:text-gray-700 transition"
                    aria-label={showPassword ? "Hide password" : "Show password"}
                  >
                    {showPassword ? (
                      <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.8">
                        <path d="M3 3l18 18M10.6 10.6a2 2 0 0 0 2.8 2.8" />
                        <path d="M9.9 5.2A10.7 10.7 0 0 1 12 5c5 0 8.5 4.5 9.5 7-.4 1-1.2 2.1-2.3 3.1M6.2 6.2C3.9 7.6 2.5 10 2 12c1 2.5 4.5 7 10 7 1 0 2-.2 2.9-.5" />
                      </svg>
                    ) : (
                      <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.8">
                        <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z" />
                        <circle cx="12" cy="12" r="3" />
                      </svg>
                    )}
                  </button>

                </div>
              </div>

              {/* Options */}
              <div className="flex items-center justify-between gap-3 mb-6">

                <label className="flex items-center gap-2 text-xs text-gray-600 cursor-pointer">
                  <input
                    type="checkbox"
                    className="w-4 h-4 rounded accent-purple-600"
                  />
                  Remember me
                </label>

                <Link
                  to="/forgot-password"
                  className="text-xs font-semibold hover:underline"
                  style={{ color: primary }}
                >
                  Forgot password?
                </Link>
              </div>

              {/* Submit */}
              <button
                type="submit"
                disabled={loading}
                className="w-full h-[49px] rounded-xl text-white font-bold text-sm flex items-center justify-center gap-3 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:translate-y-0"
                style={{ backgroundColor: secondary }}
              >
                {loading ? "Signing In..." : "Login to Your Account"}

                {!loading && <span className="text-xl">→</span>}
              </button>

            </form>

            {/* Divider */}
            <div className="flex items-center gap-3 my-6">
              <div className="flex-1 h-px bg-gray-200" />
              <span className="text-[9px] font-bold tracking-widest text-gray-400">
                WELCOME TO CAR RENTAL
              </span>
              <div className="flex-1 h-px bg-gray-200" />
            </div>

            {/* Register */}
            <p className="text-center text-sm text-gray-500">
              Don't have an account?{" "}
              <Link
                to="/signup"
                className="font-bold hover:underline"
                style={{ color: primary }}
              >
                Create Account
              </Link>
            </p>

            {/* Security */}
            <div className="border-t border-gray-100 mt-6 pt-4 flex items-center justify-center gap-2 text-[11px] text-gray-400">
              <span>🔒</span>
              Your information is secure and protected.
            </div>

          </div>
        </section>
      </main>
    </div>
  );
}

export default Login;
