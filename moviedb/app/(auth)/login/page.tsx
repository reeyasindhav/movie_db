"use client"; // Required for onClick/onSubmit

// // {
//   "email": "testuser1@example.com",
//   "password": "TestPass@123"
// }
import React from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

const LoginPage = () => {
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);

    const email = formData.get("email");
    const password = formData.get("password");

    try {
      const res = await fetch("http://localhost:8000/auth/login", {
        method: "POST",
        credentials: "include", // IMPORTANT for cookies
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      });

      if (!res.ok) {
        alert("Invalid email or password");
        return;
      }

      router.push("/dashboard");
    } catch (err) {
      alert("Something went wrong");
    }
  };
  return (
    <div className="font-display bg-background-light dark:bg-background-dark text-gray-900 dark:text-white antialiased min-h-screen flex flex-col">
      {/* Hero Background Wrapper */}
      <div className="relative flex-grow flex items-center justify-center p-4 sm:p-8 overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <img
            alt="Blurred movie theater screen background with abstract cinematic lighting"
            className="w-full h-full object-cover opacity-100"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuBIQ298B60ThiT0IchtFaYl0MyYr8A1a_AtibKOfEFPMcM5tIJ68AOf4F_fyzIiC6JFkhC520t5KDEnOw8tLrq-lE-Xio7b-in1xEN_u-FQoXQyGQ5HgG92WTlvZZzC5_HMoR4y9EdPzs2FYXejBEUnQX8MLvetilBMUKt3alfLKtd8Ff7VybFk_dfGKutEFUSY6hU_4heOZmiHYkWbyoavh7oWQg3vlqm85nl7qjiNFcVCN-cxhSg1wYCBbsyTQKM-Ima2b7Hjpi0"
          />
          {/* Gradient Overlay */}
          <div className="absolute inset-0 bg-white/80 dark:bg-black/70 backdrop-blur-sm"></div>
        </div>
        {/* Main Content Card */}
        <div className="relative z-10 w-full max-w-[460px] bg-white dark:bg-[#1a1a1a] rounded-2xl shadow-card dark:shadow-2xl overflow-hidden animate-fade-in-up">
          {/* Decorative Top Border */}
          <div className="h-1.5 w-full bg-primary"></div>
          <div className="p-8 sm:p-10">
            {/* Logo & Header */}
            <div className="flex flex-col items-center mb-8">
              <div className="bg-primary/10 p-3 rounded-full mb-4">
                <span className="material-symbols-outlined text-primary text-4xl">
                  movie_filter
                </span>
              </div>
              <h2 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
                Sign in to MovieDB
              </h2>
              <p className="text-sm text-gray-500 dark:text-gray-400 mt-2 text-center">
                Access your watchlist, reviews, and recommendations.
              </p>
            </div>
            {/* Form */}
            <form className="space-y-5" onSubmit={handleSubmit}>
              {/* Email Field */}
              <div className="space-y-1.5">
                <label
                  className="block text-sm font-semibold text-gray-700 dark:text-gray-300"
                  htmlFor="email"
                >
                  Email address
                </label>
                <div className="relative">
                  <input
                    className="block w-full rounded-lg border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-[#2a2a2a] text-gray-900 dark:text-white shadow-sm focus:border-primary focus:ring-primary focus:ring-2 focus:ring-opacity-20 sm:text-sm py-3 px-4 transition-colors duration-200"
                    id="email"
                    name="email"
                    placeholder="name@example.com"
                    type="email"
                  />
                  <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-3">
                    <span className="material-symbols-outlined text-gray-400 text-[20px]">
                      mail
                    </span>
                  </div>
                </div>
              </div>
              {/* Password Field */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <label
                    className="block text-sm font-semibold text-gray-700 dark:text-gray-300"
                    htmlFor="password"
                  >
                    Password
                  </label>
                  <a
                    className="text-sm font-medium text-primary hover:text-primary-dark hover:underline"
                    href="#"
                  >
                    Forgot password?
                  </a>
                </div>
                <div className="relative group">
                  <input
                    className="block w-full rounded-lg border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-[#2a2a2a] text-gray-900 dark:text-white shadow-sm focus:border-primary focus:ring-primary focus:ring-2 focus:ring-opacity-20 sm:text-sm py-3 px-4 pr-10 transition-colors duration-200"
                    id="password"
                    name="password"
                    placeholder="Enter your password"
                    type="password"
                  />
                  <button
                    className="absolute inset-y-0 right-0 flex items-center pr-3 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 cursor-pointer"
                    type="button"
                  >
                    <span className="material-symbols-outlined text-[20px]">
                      visibility_off
                    </span>
                  </button>
                </div>
              </div>
              {/* Submit Button */}
              <button
                className="flex w-full justify-center bg-red-600 items-center gap-2 rounded-lg bg-primary px-3 py-3.5 text-sm font-bold leading-6 text-white shadow-sm hover:bg-primary-dark focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary transition-all duration-200 hover:shadow-glow"
                type="submit"
              >
                Sign in
              </button>
            </form>
            {/* Divider */}
            <div className="relative mt-8">
              <div
                aria-hidden="true"
                className="absolute inset-0 flex items-center"
              >
                <div className="w-full border-t border-gray-200 dark:border-gray-700"></div>
              </div>
              <div className="relative flex justify-center text-sm font-medium leading-6">
                <span className="bg-white dark:bg-[#1a1a1a] px-4 text-gray-500 dark:text-gray-400">
                  or continue with
                </span>
              </div>
            </div>
            {/* Social Logins */}
            <div className="mt-6 grid grid-cols-2 gap-3">
              <button
                className="flex w-full items-center justify-center gap-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-[#2a2a2a] px-3 py-2.5 text-sm font-semibold text-gray-900 dark:text-white hover:bg-gray-50 dark:hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-gray-200 transition-colors"
                type="button"
              >
                {/* Google SVG */}
                <svg aria-hidden="true" className="h-5 w-5" viewBox="0 0 24 24">
                  <path
                    d="M12.0003 20.45c4.6667 0 8.45-3.7833 8.45-8.45 0-4.6667-3.7833-8.45-8.45-8.45-4.6667 0-8.45 3.7833-8.45 8.45 0 4.6667 3.7833 8.45 8.45 8.45Z"
                    fill="white"
                    stroke="#D1D5DB"
                    strokeWidth="1"
                  ></path>
                  <path
                    d="M20.25 12c0-.58-.05-1.15-.15-1.7H12v3.22h4.63c-.2 1.08-.8 1.99-1.7 2.6v2.16h2.75c1.61-1.48 2.54-3.66 2.54-6.28Z"
                    fill="#4285F4"
                  ></path>
                  <path
                    d="M12 20.45c2.32 0 4.27-.77 5.69-2.09l-2.75-2.16c-.77.52-1.76.82-2.94.82-2.24 0-4.14-1.51-4.81-3.55H4.25v2.23C5.67 18.58 8.63 20.45 12 20.45Z"
                    fill="#34A853"
                  ></path>
                  <path
                    d="M7.19 13.47c-.17-.51-.27-1.05-.27-1.61s.1-1.1.27-1.61V8.02H4.25C3.67 9.18 3.34 10.5 3.34 12.14s.33 2.82.91 3.98l2.94-2.65Z"
                    fill="#FBBC05"
                  ></path>
                  <path
                    d="M12 7.09c1.26 0 2.39.43 3.28 1.29l2.46-2.46C16.27 4.54 14.32 3.64 12 3.64 8.63 3.64 5.67 5.51 4.25 8.02l2.94 2.65c.67-2.04 2.57-3.58 4.81-3.58Z"
                    fill="#EA4335"
                  ></path>
                </svg>
                <span className="text-xs sm:text-sm">Google</span>
              </button>
              <button
                className="flex w-full items-center justify-center gap-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-[#2a2a2a] px-3 py-2.5 text-sm font-semibold text-gray-900 dark:text-white hover:bg-gray-50 dark:hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-gray-200 transition-colors"
                type="button"
              >
                {/* Apple SVG */}
                <svg
                  aria-hidden="true"
                  className="h-5 w-5 text-black dark:text-white"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M13.0729 2.00034C13.9871 2.11502 14.9961 2.66858 15.5458 3.51862C16.1554 4.46083 16.3268 5.69838 16.0303 6.77258C14.7779 6.84586 13.5682 6.13606 12.9193 5.09346C12.3396 4.1627 12.2132 2.92482 12.5517 1.86874C12.7214 1.90562 12.8953 1.94966 13.0729 2.00034ZM11.7588 7.33238C12.4439 7.33238 13.0766 6.8839 13.5705 6.8839C14.0487 6.8839 14.7571 7.2941 15.3406 7.2185C16.9859 7.15174 18.2586 6.2235 19.043 5.0805C19.1415 5.28634 20.9163 9.77166 18.9959 12.5694C18.0461 13.9535 17.068 15.3213 15.4284 15.3486C14.6125 15.3621 14.3013 14.8517 13.3441 14.8517C12.387 14.8517 12.0469 15.3347 11.2677 15.3621C9.69992 15.4168 8.65171 13.9238 7.69467 12.5401C6.73039 11.1441 5.65686 8.35338 6.77239 6.42594C7.32766 5.46586 8.38459 4.88782 9.53974 4.84758C10.3752 4.82026 11.1578 5.44102 11.7588 7.33238Z"></path>
                </svg>
                <span className="text-xs sm:text-sm">Apple</span>
              </button>
            </div>
            {/* Footer Link */}
            <p className="mt-8 text-center text-sm text-gray-500 dark:text-gray-400">
              New to MovieDB?
              <Link
                href="/register"
                className="font-semibold leading-6 text-primary hover:text-primary-dark hover:underline ml-1"
              >
                Create an account
              </Link>
            </p>
          </div>
          {/* Bottom decorative element */}
          <div className="bg-gray-50 dark:bg-[#252525] px-8 py-4 border-t border-gray-100 dark:border-gray-800 flex justify-center items-center gap-4 text-xs text-gray-400">
            <a
              className="hover:text-gray-600 dark:hover:text-gray-300"
              href="#"
            >
              Help
            </a>
            <span className="w-1 h-1 rounded-full bg-gray-300 dark:bg-gray-600"></span>
            <a
              className="hover:text-gray-600 dark:hover:text-gray-300"
              href="#"
            >
              Privacy
            </a>
            <span className="w-1 h-1 rounded-full bg-gray-300 dark:bg-gray-600"></span>
            <a
              className="hover:text-gray-600 dark:hover:text-gray-300"
              href="#"
            >
              Terms
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
