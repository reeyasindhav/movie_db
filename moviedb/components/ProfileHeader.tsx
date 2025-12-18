"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { UserStats } from "../types";

interface ProfileHeaderProps {
  stats: UserStats;
}

const ProfileHeader: React.FC<ProfileHeaderProps> = ({ stats }) => {
  const router = useRouter();
  const [open, setOpen] = useState(false);

  const handleLogout = async () => {
    try {
      await fetch("http://localhost:8000/auth/logout", {
        method: "POST",
        credentials: "include",
      });
    } finally {
      router.push("/");
    }
  };
  return (
    <section className="mb-10">
      <div className="flex flex-col md:flex-row gap-6 items-start md:items-end justify-between pb-6 border-b border-[#e7d0d1] dark:border-[#3a2020]">
        <div className="flex gap-5 items-center">
          <div
            className="size-24 md:size-32 rounded-full bg-cover bg-center border-4 border-[#f3e7e8] dark:border-[#2a1515] shadow-lg"
            style={{
              backgroundImage:
                "url('https://lh3.googleusercontent.com/aida-public/AB6AXuAwkNYThGI8JWhylIe-kP-jEURFcmenaFGdv8Vx3Nrb34TQDBDIj4HWrvXIOu01x7lbrV9M87JeQnrS2kmF3tX0FCJ_Sf4IjE-DN2XIfXR32uP87R5cy1QIcGQmAqYTlxNWqKwXc7i4NPCdm1HEQpmQ9k4VzEIkdgHgsVMzfPusUUeDMnU42yEckIpcddjb8c0dkLRkuaUpvM6ExnavDLbRmjfaLYEmju4ezmO9HNoHscFK3qd6UXWgK4a58lgc7QZoxOGWDYMbAdw')",
            }}
          ></div>
          <div className="flex flex-col gap-1">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
              Alex Cinephile
            </h2>
            <p className="text-[#994d51] dark:text-[#ea2a33] font-medium flex items-center gap-1">
              <span className="material-symbols-outlined text-sm">
                verified
              </span>{" "}
              Top Contributor
            </p>
            <p className="text-sm opacity-70">
              San Francisco, CA • Member since 2018
            </p>
          </div>
        </div>
        <div className="flex gap-3 w-full md:w-auto">
          <button className="flex-1 md:flex-none h-10 px-4 rounded-lg bg-[#f3e7e8] dark:bg-[#2a1515] hover:bg-[#e7d0d1] dark:hover:bg-[#3a2020] text-sm font-bold transition-colors flex items-center justify-center gap-2">
            <span className="material-symbols-outlined text-lg">edit</span>
            Edit Profile
          </button>
          <button className="flex-1 md:flex-none h-10 px-4 rounded-lg bg-primary hover:bg-red-600 text-white text-sm font-bold transition-colors shadow-lg shadow-primary/20 flex items-center justify-center gap-2">
            <span className="material-symbols-outlined text-lg">settings</span>
            Settings
          </button>
        </div>
      </div>
      {/* Stats Row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
        <div className="bg-white dark:bg-[#2a1515] p-4 rounded-xl border border-[#e7d0d1] dark:border-[#3a2020] shadow-sm">
          <p className="text-3xl font-bold text-primary">{stats.ratings}</p>
          <p className="text-xs uppercase tracking-wider font-semibold opacity-60 mt-1">
            Ratings
          </p>
        </div>
        <div className="bg-white dark:bg-[#2a1515] p-4 rounded-xl border border-[#e7d0d1] dark:border-[#3a2020] shadow-sm">
          <p className="text-3xl font-bold text-primary">{stats.reviews}</p>
          <p className="text-xs uppercase tracking-wider font-semibold opacity-60 mt-1">
            Reviews
          </p>
        </div>
        <div className="bg-white dark:bg-[#2a1515] p-4 rounded-xl border border-[#e7d0d1] dark:border-[#3a2020] shadow-sm">
          <p className="text-3xl font-bold text-primary">{stats.lists}</p>
          <p className="text-xs uppercase tracking-wider font-semibold opacity-60 mt-1">
            Lists
          </p>
        </div>
        <div className="bg-white dark:bg-[#2a1515] p-4 rounded-xl border border-[#e7d0d1] dark:border-[#3a2020] shadow-sm">
          <p className="text-3xl font-bold text-primary">{stats.badges}</p>
          <p className="text-xs uppercase tracking-wider font-semibold opacity-60 mt-1">
            Badges
          </p>
        </div>
      </div>
    </section>
  );
};

export default ProfileHeader;
