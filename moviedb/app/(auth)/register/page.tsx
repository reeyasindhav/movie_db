"use client"; // Required for onClick/onSubmit
import React from "react";

import { useRouter } from "next/navigation";
import Link from "next/link";

const RegisterPage = () => {
  const router = useRouter();

  const handleRegister = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);

    const email = formData.get("email");
    const password = formData.get("password");
    const confirmPassword = formData.get("confirm-password");

    if (password !== confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    try {
      const res = await fetch("http://localhost:8000/auth/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      });

      if (!res.ok) {
        alert("Registration failed");
        return;
      }

      // After successful registration → login
      router.push("/login");
    } catch (err) {
      alert("Something went wrong");
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-background-light dark:bg-background-dark text-[#1b0e0e] dark:text-[#fcf8f8] font-display transition-colors duration-300">
      {/* Header */}
      <header className="flex items-center justify-between px-6 py-4 border-b border-[#e7d0d1] dark:border-[#3a2020] bg-white dark:bg-[#1a0b0b]">
        <div className="flex max-w-[960px] mx-auto w-full items-center justify-between">
          {/* Logo */}
          <button
            onClick={() => router.push("/login")}
            className="flex items-center gap-2 group cursor-pointer"
          >
            <div className="text-primary">
              <span className="material-symbols-outlined !text-3xl">
                movie_filter
              </span>
            </div>
            <h1 className="text-xl font-bold tracking-tight text-[#1b0e0e] dark:text-[#fcf8f8]">
              MovieDB
            </h1>
          </button>
          {/* Sign In Link */}
          <button
            onClick={() => router.push("/login")}
            className="hidden sm:flex items-center gap-2 text-sm font-bold text-gray-700 dark:text-gray-300 hover:text-primary dark:hover:text-primary transition-colors"
          >
            <span>Sign In</span>
            <span className="material-symbols-outlined text-lg">login</span>
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow flex items-center justify-center py-10 px-4 sm:px-6">
        <div className="w-full max-w-[440px] flex flex-col gap-6">
          {/* Form Card */}
          <div className="bg-white dark:bg-[#2a1515] rounded-xl shadow-lg border border-[#e7d0d1] dark:border-[#3a2020] overflow-hidden">
            <div className="p-8">
              <h1 className="text-3xl font-bold mb-8 text-[#1b0e0e] dark:text-[#fcf8f8] tracking-tight">
                Create account
              </h1>
              <form className="flex flex-col gap-5" onSubmit={handleRegister}>
                {/* Name */}
                <div className="flex flex-col gap-2">
                  <label
                    className="text-sm font-bold text-[#1b0e0e] dark:text-gray-300"
                    htmlFor="name"
                  >
                    Your name
                  </label>
                  <input
                    className="w-full h-11 px-3 rounded border border-gray-300 dark:border-[#3a2020] bg-white dark:bg-[#1a0b0b] text-base focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all placeholder:text-gray-400 dark:text-[#fcf8f8] dark:placeholder:text-gray-500"
                    id="name"
                    placeholder="First and last name"
                    type="text"
                  />
                </div>
                {/* Email */}
                <div className="flex flex-col gap-2">
                  <label
                    className="text-sm font-bold text-[#1b0e0e] dark:text-gray-300"
                    htmlFor="email"
                  >
                    Email
                  </label>
                  <input
                    className="w-full h-11 px-3 rounded border border-gray-300 dark:border-[#3a2020] bg-white dark:bg-[#1a0b0b] text-base focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all placeholder:text-gray-400 dark:text-[#fcf8f8] dark:placeholder:text-gray-500"
                    id="email"
                    name="email"
                    placeholder="Enter your email"
                    type="email"
                  />
                </div>
                {/* Password */}
                <div className="flex flex-col gap-2">
                  <label
                    className="text-sm font-bold text-[#1b0e0e] dark:text-gray-300"
                    htmlFor="password"
                  >
                    Password
                  </label>
                  <div className="relative group/pass">
                    <input
                      className="w-full h-11 px-3 pr-10 rounded border border-gray-300 dark:border-[#3a2020] bg-white dark:bg-[#1a0b0b] text-base focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all placeholder:text-gray-400 dark:text-[#fcf8f8] dark:placeholder:text-gray-500"
                      id="password"
                      name="password"
                      placeholder="At least 8 characters"
                      type="password"
                    />
                    <button
                      type="button"
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200"
                    >
                      <span className="material-symbols-outlined text-[20px]">
                        visibility_off
                      </span>
                    </button>
                  </div>
                  <div className="flex items-start gap-1.5 mt-1 text-xs text-gray-500 dark:text-gray-400">
                    <span className="material-symbols-outlined text-[14px] leading-4">
                      info
                    </span>
                    <span>Passwords must be at least 8 characters.</span>
                  </div>
                </div>
                {/* Confirm Password */}
                <div className="flex flex-col gap-2">
                  <label
                    className="text-sm font-bold text-[#1b0e0e] dark:text-gray-300"
                    htmlFor="confirm-password"
                  >
                    Re-enter password
                  </label>
                  <input
                    className="w-full h-11 px-3 rounded border border-gray-300 dark:border-[#3a2020] bg-white dark:bg-[#1a0b0b] text-base focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all placeholder:text-gray-400 dark:text-[#fcf8f8] dark:placeholder:text-gray-500"
                    id="confirm-password"
                    name="confirm-password"
                    placeholder="Re-enter your password"
                    type="password"
                  />
                </div>

                {/* Button */}
                <button
                  type="submit"
                  className="mt-2 w-full h-11 bg-primary bg-red-600 text-white text-sm font-bold rounded shadow-sm hover:shadow-md transition-all flex items-center justify-center tracking-wide"
                >
                  Create your MovieDB account
                </button>

                {/* Terms */}
                <p className="text-xs text-gray-600 dark:text-gray-400 leading-relaxed">
                  By creating an account, you agree to the{" "}
                  <a
                    className="text-blue-600 dark:text-blue-400 hover:underline"
                    href="#"
                  >
                    Conditions of Use
                  </a>{" "}
                  and{" "}
                  <a
                    className="text-blue-600 dark:text-blue-400 hover:underline"
                    href="#"
                  >
                    Privacy Notice
                  </a>
                  .
                </p>

                {/* Divider */}
                <div className="relative flex items-center py-2">
                  <div className="flex-grow border-t border-gray-200 dark:border-gray-700"></div>
                  <span className="flex-shrink-0 mx-4 text-xs font-medium text-gray-400 uppercase tracking-wider">
                    or
                  </span>
                  <div className="flex-grow border-t border-gray-200 dark:border-gray-700"></div>
                </div>

                {/* Already have account */}
                <div className="flex flex-col gap-4">
                  <p className="text-sm text-gray-600 dark:text-gray-300">
                    Already have an account?{" "}
                    <Link
                      href="/login"
                      className="text-blue-600 dark:text-blue-400 font-bold hover:underline hover:text-primary transition-colors"
                    >
                      Sign-In
                    </Link>
                  </p>
                  {/* Socials */}
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      type="button"
                      className="flex items-center justify-center gap-2 h-10 border border-gray-300 dark:border-[#3a2020] rounded bg-white dark:bg-[#1a0b0b] hover:bg-gray-50 dark:hover:bg-[#2a1515] transition-colors"
                    >
                      <img
                        alt="Google"
                        className="w-4 h-4"
                        src="https://lh3.googleusercontent.com/aida-public/AB6AXuCNknZcGN-5kGnb3AoDEe89OahXAx7aE7idW9F3R5EzGbsNOLmBHEGErbORUvrV8UTemma9MLoNR0kqsj9R4uyJ_mny9QCkXngR5tEVLfm6YqV1pxhdnJc36X8dz6SyNyk-uQ99qBuUxbxb1xqNXQUZ2DFY_zndTkMk31A3m4k-Qo_or4M7brDIoh1fQkscKogFDZFV0utPdlr5HQWVteFZv_GoQllONZXkd0KbKZqroJ6xYd7WjS9-p6wpy3BOC4rHK-QZpTk486o"
                      />
                      <span className="text-sm font-medium text-gray-600 dark:text-gray-300">
                        Google
                      </span>
                    </button>
                    <button
                      type="button"
                      className="flex items-center justify-center gap-2 h-10 border border-gray-300 dark:border-[#3a2020] rounded bg-white dark:bg-[#1a0b0b] hover:bg-gray-50 dark:hover:bg-[#2a1515] transition-colors"
                    >
                      <span className="material-symbols-outlined text-[18px] text-black dark:text-white">
                        star
                      </span>
                      <span className="text-sm font-medium text-gray-600 dark:text-gray-300">
                        Apple
                      </span>
                    </button>
                  </div>
                </div>
              </form>
            </div>
            {/* Bottom Bar */}
            <div className="h-1.5 w-full bg-gradient-to-r from-black/5 via-black/10 to-black/5 dark:from-white/5 dark:via-white/10 dark:to-white/5"></div>
          </div>
          <p className="text-center text-xs text-gray-500 dark:text-gray-500">
            © 2024 MovieDB. All rights reserved.
          </p>
        </div>
      </main>
    </div>
  );
};

export default RegisterPage;
