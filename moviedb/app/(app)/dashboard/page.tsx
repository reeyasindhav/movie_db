"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

import ProfileHeader from "@/components/ProfileHeader";
import WatchlistSection from "@/components/WatchlistSection";
import ReviewSection from "@/components/ReviewSection";
import Sidebar from "@/components/Sidebar";

import { WATCHLIST_DATA, REVIEWS_DATA } from "@/constants";

interface UserStats {
  ratings: number;
  reviews: number;
  lists: number;
  badges: number;
}

const DashboardPage = () => {
  const router = useRouter();
  const [stats, setStats] = useState<UserStats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("http://localhost:8000/users/me/stats", {
      credentials: "include",
    })
      .then((res) => {
        if (!res.ok) {
          throw new Error("Not authenticated");
        }
        return res.json();
      })
      .then((data) => {
        setStats(data);
      })
      .catch(() => {
        // If not logged in, kick user out
        router.push("/login");
      })
      .finally(() => {
        setLoading(false);
      });
  }, [router]);

  if (loading || !stats) {
    return (
      <div className="text-center text-sm opacity-60">Loading dashboard…</div>
    );
  }

  return (
    <>
      <ProfileHeader stats={stats} />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 flex flex-col gap-10">
          <WatchlistSection movies={WATCHLIST_DATA} />
          <ReviewSection reviews={REVIEWS_DATA} />
        </div>

        <div>
          <Sidebar />
        </div>
      </div>
    </>
  );
};

export default DashboardPage;
