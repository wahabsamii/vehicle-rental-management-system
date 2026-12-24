
import React from "react";
import { Link } from "react-router-dom";
import colors from "../utils/colors";

function NotFound() {
  const primary = colors.primary || "#5936E8";
  const secondary = colors.secondary || "#FF9D0A";

  return (
    <div className="min-h-screen bg-[#f7f7fb] flex flex-col">

      {/* Navbar */}
      <nav className="h-[85px] bg-white shadow-sm px-6 sm:px-10 flex items-center">
        <Link to="/" className="flex items-center gap-3 text-gray-900">
          <svg
            viewBox="0 0 40 40"
            className="w-10 h-10"
            fill="currentColor"
          >
            <path d="M7 25.5 5.5 22l2-8.5c.5-2 2.2-3.5 4.3-3.5h16.4c2.1 0 3.8 1.5 4.3 3.5l2 8.5-1.5 3.5v6h-4v-3H11v3H7v-6Zm3-4h20l-1.5-7H11.5L10 21.5Z" />
          </svg>
          <span className="font-bold text-lg">Car Rental</span>
        </Link>
      </nav>

      {/* Main Content */}
      <main className="flex-1 flex items-center justify-center px-5 py-16">
        <div className="max-w-[650px] w-full text-center">

          {/* Illustration */}
          <div className="relative w-full max-w-[340px] mx-auto mb-8">

            <div
              className="absolute inset-0 rounded-full blur-3xl opacity-10"
              style={{ backgroundColor: primary }}
            />

            <div className="relative flex items-center justify-center">
              <span
                className="text-[125px] sm:text-[165px] font-extrabold leading-none tracking-tighter"
                style={{ color: primary }}
              >
                4
              </span>

              <div
                className="w-[110px] h-[110px] sm:w-[140px] sm:h-[140px] rounded-full flex items-center justify-center mx-[-5px] shadow-xl"
                style={{ backgroundColor: secondary }}
              >
                <svg
                  viewBox="0 0 100 100"
                  className="w-[75px] h-[75px] sm:w-[95px] sm:h-[95px] text-white"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <circle cx="50" cy="50" r="35" />
                  <path d="M38 40h.5M62 40h.5" strokeWidth="7" />
                  <path d="M35 65c8-10 22-10 30 0" />
                </svg>
              </div>

              <span
                className="text-[125px] sm:text-[165px] font-extrabold leading-none tracking-tighter"
                style={{ color: primary }}
              >
                4
              </span>
            </div>
          </div>

          {/* Text */}
          <span
            className="inline-block px-4 py-2 rounded-full text-xs font-bold tracking-wider mb-5"
            style={{
              backgroundColor: `${primary}12`,
              color: primary,
            }}
          >
            PAGE NOT FOUND
          </span>

          <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-4">
            Oops! Lost Your Way?
          </h1>

          <p className="text-gray-500 text-sm sm:text-base leading-7 max-w-[460px] mx-auto mb-9">
            Looks like this road leads nowhere. The page you're
            looking for might have been moved, removed, or doesn't
            exist anymore.
          </p>

          {/* Actions */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">

            <Link
              to="/"
              className="w-full sm:w-auto min-w-[180px] h-[50px] px-7 rounded-xl text-white font-semibold text-sm flex items-center justify-center gap-2 transition hover:-translate-y-1 hover:shadow-lg"
              style={{ backgroundColor: primary }}
            >
              <svg
                viewBox="0 0 24 24"
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="m3 10 9-7 9 7" />
                <path d="M5 9v12h14V9M9 21v-7h6v7" />
              </svg>
              Back to Home
            </Link>

            <button
              onClick={() => window.history.back()}
              className="w-full sm:w-auto min-w-[180px] h-[50px] px-7 rounded-xl border border-gray-200 bg-white text-gray-700 font-semibold text-sm flex items-center justify-center gap-2 transition hover:border-gray-400 hover:-translate-y-1"
            >
              <span className="text-lg">←</span>
              Go Back
            </button>

          </div>

          {/* Footer Text */}
          <div className="mt-14 flex items-center justify-center gap-2 text-xs text-gray-400">
            <span
              className="w-2 h-2 rounded-full"
              style={{ backgroundColor: secondary }}
            />
            Need a ride? Let's get you back on track.
          </div>

        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-100 py-5 px-5 text-center">
        <p className="text-xs text-gray-400">
          © {new Date().getFullYear()} Car Rental. All rights reserved.
        </p>
      </footer>

    </div>
  );
}

export default NotFound;
