
import React from "react";

const contactItems = [
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M12 21s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12Z" />
        <circle cx="12" cy="9" r="2.5" />
      </svg>
    ),
    title: "Address",
    value: "Oxford Ave. Cary, NC 27511",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="m3 7 9 6 9-6" />
      </svg>
    ),
    title: "Email",
    value: "support@rideeasy.com",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.96.36 1.9.7 2.8a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.9.34 1.84.58 2.8.7A2 2 0 0 1 22 16.92Z" />
      </svg>
    ),
    title: "Phone",
    value: "+1 537 547-6401",
  },
];

const usefulLinks = [
  "About us",
  "Contact us",
  "Gallery",
  "Blog",
  "FAQ",
];

const vehicleLinks = [
  "Sedan",
  "Cabriolet",
  "Pickup",
  "Minivan",
  "SUV",
];

function Footer() {
  return (
    <footer className="bg-white text-gray-900">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 pt-10 pb-8">

        {/* Top Contact Section */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7 lg:gap-5 items-center pb-12">

          {/* Logo */}
          <a href="/" className="flex items-center gap-3">
            <div className="text-[#5936E8]">
              <svg
                viewBox="0 0 48 40"
                className="w-10 h-9"
                fill="currentColor"
              >
                <path d="M8 25 12 13c1-3 3-5 6-5h13c3 0 5 2 7 5l4 12v8h-5v-4H9v4H4v-8c0-2 1-3 4-3Zm7-11-3 8h24l-3-8c-.5-1.5-1.5-2-3-2H18c-1.5 0-2.5.5-3 2ZM11 26a3 3 0 1 0 0 6 3 3 0 0 0 0-6Zm26 0a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z" />
                <path d="M3 22h42v3H3z" />
              </svg>
            </div>
            <span className="text-lg font-extrabold tracking-tight">
              Ride<span className="text-[#FF9D0A]">Easy</span>
            </span>
          </a>

          {/* Contact Information */}
          {contactItems.map((item, index) => (
            <div key={index} className="flex items-center gap-3">
              <div className="w-10 h-10 shrink-0 rounded-full bg-[#FF9D0A] text-white flex items-center justify-center p-2.5">
                {item.icon}
              </div>
              <div className="min-w-0">
                <p className="text-sm text-gray-500">{item.title}</p>
                <p className="text-sm font-semibold text-gray-900 truncate">
                  {item.value}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Footer */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">

          {/* About */}
          <div>
            <h3 className="text-lg font-bold mb-4">About RideEasy</h3>

            <p className="text-sm font-medium leading-6 text-gray-700 max-w-xs">
              Find your perfect ride with RideEasy. Enjoy comfortable,
              reliable and affordable car rentals for every journey.
            </p>

            {/* Social Links */}
            <div className="flex items-center gap-3 mt-5">
              {[
                {
                  name: "Facebook",
                  label: "f",
                  href: "#",
                },
                {
                  name: "Instagram",
                  label: "◎",
                  href: "#",
                },
                {
                  name: "X",
                  label: "𝕏",
                  href: "#",
                },
                {
                  name: "YouTube",
                  label: "▶",
                  href: "#",
                },
              ].map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  aria-label={social.name}
                  className="w-7 h-7 rounded-full bg-black text-white flex items-center justify-center text-sm font-bold hover:bg-[#FF9D0A] transition-colors"
                >
                  {social.label}
                </a>
              ))}
            </div>
          </div>

          {/* Useful Links */}
          <div>
            <h3 className="text-base font-bold mb-5">Useful links</h3>

            <ul className="space-y-2.5">
              {usefulLinks.map((link) => (
                <li key={link}>
                  <a
                    href="#"
                    className="text-sm text-gray-600 hover:text-[#FF9D0A] transition-colors"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Vehicles */}
          <div>
            <h3 className="text-base font-bold mb-5">Vehicles</h3>

            <ul className="space-y-2.5">
              {vehicleLinks.map((vehicle) => (
                <li key={vehicle}>
                  <a
                    href="#"
                    className="text-sm text-gray-600 hover:text-[#FF9D0A] transition-colors"
                  >
                    {vehicle}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Download App */}
          <div>
            <h3 className="text-base font-bold mb-5">Download App</h3>

            <div className="flex flex-col items-start gap-3">

              {/* App Store */}
              <a
                href="#"
                className="w-40 h-12 rounded-md bg-black text-white flex items-center px-3 gap-2 hover:opacity-80 transition-opacity"
              >
                <svg viewBox="0 0 24 24" className="w-7 h-7 fill-white">
                  <path d="M16.5 12.8c0-2 1.6-3 1.7-3.1a3.8 3.8 0 0 0-3-1.6c-1.3-.1-2.5.8-3.1.8-.7 0-1.7-.8-2.8-.8a4.2 4.2 0 0 0-3.5 2.1c-1.5 2.6-.4 6.5 1 8.6.7 1 1.5 2.1 2.6 2.1 1 0 1.4-.7 2.7-.7 1.2 0 1.6.7 2.7.7 1.1 0 1.8-1 2.5-2 .8-1.2 1.1-2.3 1.1-2.4-.1 0-2-.8-2-3.7ZM14.5 6.8a3.8 3.8 0 0 0 .9-2.7 3.8 3.8 0 0 0-2.5 1.3 3.5 3.5 0 0 0-.9 2.6 3.2 3.2 0 0 0 2.5-1.2Z" />
                </svg>
                <div className="leading-tight">
                  <span className="block text-[9px]">Download on the</span>
                  <span className="block text-base font-semibold">App Store</span>
                </div>
              </a>

              {/* Google Play */}
              <a
                href="#"
                className="w-40 h-12 rounded-md bg-black text-white flex items-center px-3 gap-2 hover:opacity-80 transition-opacity"
              >
                <svg viewBox="0 0 24 24" className="w-7 h-7">
                  <path fill="#34A853" d="M3 2.5v19l10-9.5z" />
                  <path fill="#4285F4" d="m3 2.5 12 7 3-3.2z" />
                  <path fill="#FBBC04" d="m15 14.5 3 3.2-15 3.8z" />
                  <path fill="#EA4335" d="m15 9.5 5 2.8-5 2.2-2-2.5z" />
                </svg>
                <div className="leading-tight">
                  <span className="block text-[9px]">GET IT ON</span>
                  <span className="block text-base font-semibold">Google Play</span>
                </div>
              </a>

            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-gray-100 mt-10 pt-5 text-center">
          <p className="text-xs text-gray-500">
            © {new Date().getFullYear()} RideEasy. All rights reserved.
          </p>
        </div>

      </div>
    </footer>
  );
}

export default Footer;
