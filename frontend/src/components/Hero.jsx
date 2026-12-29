
import React from "react";

function Hero() {
  return (
    <section className="w-full bg-white py-2">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="relative min-h-[430px] lg:min-h-[490px] overflow-hidden rounded-[22px] bg-[#5936E8]">

          {/* Decorative tyre pattern */}
          <div className="absolute inset-0 opacity-[0.09] pointer-events-none">
            <svg
              className="w-full h-full"
              viewBox="0 0 1200 500"
              preserveAspectRatio="xMidYMid slice"
            >
              <defs>
                <pattern
                  id="tirePattern"
                  width="34"
                  height="34"
                  patternUnits="userSpaceOnUse"
                  patternTransform="rotate(-12)"
                >
                  <path
                    d="M5 0 L15 34 M19 0 L29 34"
                    stroke="#160B69"
                    strokeWidth="9"
                    fill="none"
                  />
                </pattern>
              </defs>
              <rect width="1200" height="500" fill="url(#tirePattern)" />
            </svg>
          </div>

          {/* Background glow */}
          <div className="absolute -top-32 -right-20 w-96 h-96 rounded-full bg-purple-400/20 blur-3xl" />
          <div className="absolute -bottom-32 left-1/4 w-96 h-96 rounded-full bg-indigo-950/20 blur-3xl" />

          {/* Main Content */}
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 items-center min-h-[430px] lg:min-h-[490px] px-7 py-10 sm:px-10 lg:px-14 lg:py-12">

            {/* Left Content */}
            <div className="relative flex flex-col justify-center min-h-[280px] lg:min-h-[390px]">

              <div className="relative z-20 max-w-[440px]">
                <h1 className="text-white text-3xl sm:text-4xl lg:text-[43px] font-extrabold leading-[1.12] tracking-tight">
                  Experience the road
                  <br />
                  like never before
                </h1>

                <p className="text-white/80 text-[11px] sm:text-xs leading-relaxed mt-5 max-w-[340px]">
                  Alquam adipisicing velit semper morbi. Purus non eu
                  cursus porttitor tristique at gravida. Quis nunc interdum
                  gravida ullamcorper.
                </p>

                <a
                  href="/vehicles"
                  className="inline-flex items-center justify-center mt-6 px-5 py-2.5 rounded-lg bg-[#FF9D0A] text-white text-xs font-bold hover:bg-orange-600 transition-all duration-300 shadow-lg shadow-orange-950/20"
                >
                  View all cars
                </a>
              </div>

              {/* Car Image */}
              <div className="absolute z-10 bottom-[-20px] right-[-45px] sm:right-[-10px] lg:right-[-35px] w-[85%] sm:w-[90%] lg:w-[105%] pointer-events-none">
                <img
                  src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1200&q=85"
                  alt="Premium sports car"
                  className="w-full h-[210px] sm:h-[250px] lg:h-[280px] object-contain object-center drop-shadow-2xl"
                  style={{
                    filter: "blur(2px) brightness(0.85)",
                    maskImage: "linear-gradient(to bottom, black 65%, transparent 100%)",
                    WebkitMaskImage: "linear-gradient(to bottom, black 65%, transparent 100%)"
                  }}
                />
              </div>
            </div>

            {/* Right Booking Form */}
            <div className="relative z-20 flex justify-center lg:justify-end lg:pr-4 mt-8 lg:mt-0">

              <div className="w-full max-w-[340px] bg-white rounded-xl shadow-2xl p-5 sm:p-6">

                <h2 className="text-center text-gray-900 text-xl font-bold mb-5">
                  Book your car
                </h2>

                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    window.location.href = "/vehicles";
                  }}
                  className="space-y-3"
                >

                  {/* Car Type */}
                  <div className="relative">
                    <select
                      defaultValue=""
                      required
                      className="w-full appearance-none rounded-md bg-gray-50 px-3 py-3 pr-9 text-xs text-gray-600 outline-none focus:ring-1 focus:ring-[#5936E8]"
                    >
                      <option value="" disabled>Car type</option>
                      <option>Sedan</option>
                      <option>SUV</option>
                      <option>Cabriolet</option>
                      <option>Pickup</option>
                      <option>Minivan</option>
                    </select>
                    <span className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none">⌄</span>
                  </div>

                  {/* Rental Location */}
                  <div className="relative">
                    <select
                      defaultValue=""
                      required
                      className="w-full appearance-none rounded-md bg-gray-50 px-3 py-3 pr-9 text-xs text-gray-600 outline-none focus:ring-1 focus:ring-[#5936E8]"
                    >
                      <option value="" disabled>Place of rental</option>
                      <option>City Center</option>
                      <option>Airport</option>
                      <option>Main Station</option>
                    </select>
                    <span className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none">⌄</span>
                  </div>

                  {/* Return Location */}
                  <div className="relative">
                    <select
                      defaultValue=""
                      required
                      className="w-full appearance-none rounded-md bg-gray-50 px-3 py-3 pr-9 text-xs text-gray-600 outline-none focus:ring-1 focus:ring-[#5936E8]"
                    >
                      <option value="" disabled>Place of return</option>
                      <option>City Center</option>
                      <option>Airport</option>
                      <option>Main Station</option>
                    </select>
                    <span className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none">⌄</span>
                  </div>

                  {/* Rental Date */}
                  <div>
                    <input
                      type="date"
                      required
                      aria-label="Rental date"
                      className="w-full rounded-md bg-gray-50 px-3 py-3 text-xs text-gray-600 outline-none focus:ring-1 focus:ring-[#5936E8]"
                    />
                  </div>

                  {/* Return Date */}
                  <div>
                    <input
                      type="date"
                      required
                      aria-label="Return date"
                      className="w-full rounded-md bg-gray-50 px-3 py-3 text-xs text-gray-600 outline-none focus:ring-1 focus:ring-[#5936E8]"
                    />
                  </div>

                  {/* Submit */}
                  <button
                    type="submit"
                    className="w-full rounded-md bg-[#FF9D0A] py-3 text-xs font-bold text-white hover:bg-orange-600 transition-colors duration-300 shadow-md shadow-orange-200"
                  >
                    Book now
                  </button>

                </form>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
