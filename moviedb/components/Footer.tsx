import React from "react";

const Footer: React.FC = () => {
  return (
    <footer className="mt-auto py-8 border-t border-[#e7d0d1] dark:border-[#3a2020] bg-background-light dark:bg-background-dark">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 text-center text-sm opacity-60">
        <p>© 2024 MovieDB. All rights reserved.</p>
        <div className="flex justify-center gap-4 mt-2">
          <a className="hover:underline" href="#">
            Privacy Policy
          </a>
          <a className="hover:underline" href="#">
            Terms of Service
          </a>
          <a className="hover:underline" href="#">
            Help Center
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;