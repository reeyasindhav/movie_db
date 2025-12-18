import React from "react";

const Sidebar: React.FC = () => {
  const genres = ["Sci-Fi", "Thriller", "Drama", "Action", "Indie"];

  return (
    <div className="flex flex-col gap-8">
      {/* Favorite Genres */}
      <div className="bg-white dark:bg-[#2a1515] rounded-xl border border-[#e7d0d1] dark:border-[#3a2020] p-5 shadow-sm">
        <h3 className="font-bold mb-4 flex items-center gap-2">
          <span className="material-symbols-outlined text-primary">category</span>
          Favorite Genres
        </h3>
        <div className="flex flex-wrap gap-2">
          {genres.map((genre) => (
            <span
              key={genre}
              className="px-3 py-1 rounded-full bg-[#f3e7e8] dark:bg-[#1a0b0b] text-xs font-semibold border border-[#e7d0d1] dark:border-[#3a2020]"
            >
              {genre}
            </span>
          ))}
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-white dark:bg-[#2a1515] rounded-xl border border-[#e7d0d1] dark:border-[#3a2020] p-5 shadow-sm">
        <h3 className="font-bold mb-4 flex items-center gap-2">
          <span className="material-symbols-outlined text-primary">bolt</span>
          Quick Actions
        </h3>
        <div className="flex flex-col gap-2">
          {[
            "Create a List",
            "Import Ratings",
            "Check-ins",
          ].map((action) => (
            <button
              key={action}
              className="w-full text-left px-3 py-2 rounded-lg hover:bg-[#f3e7e8] dark:hover:bg-[#1a0b0b] text-sm font-medium transition-colors flex items-center justify-between group"
            >
              <span>{action}</span>
              <span className="material-symbols-outlined text-gray-400 group-hover:text-primary">
                arrow_forward
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Recommendation Widget */}
      <div className="bg-gradient-to-br from-primary/10 to-transparent rounded-xl border border-primary/20 p-5">
        <h3 className="font-bold mb-2 text-primary">Recommended for You</h3>
        <p className="text-xs opacity-70 mb-4">
          Based on your recent rating of <strong>Dune: Part Two</strong>.
        </p>
        <div className="flex gap-3 items-center group cursor-pointer">
          <div className="w-12 h-16 bg-gray-300 rounded overflow-hidden shrink-0">
            <div
              className="w-full h-full bg-cover bg-center"
              style={{
                backgroundImage:
                  "url('https://lh3.googleusercontent.com/aida-public/AB6AXuBeBCAQkeDpizeN-ck5nT4mJL50h51L3gs0iGLL41SCz-Ee5Rv1ivaXrBDBLh5RsZ4pjkbjXni5ut9jLomu2THcL28adqdDtudLdUTIdW_2GnCFIgBIoMaNxpGMd7r5IfXzpvRpwm3Gwpn0gCL96u75FMU6N03nQR25r8J0grw3KKui6li1NYYEL_ltUEQ1Xcehf6fTKv1vdZtN-A-mTgzLQzB6GuSLV1XVeUrSXk_o-bFnWb881gbxpOExoL6pzehFTe8e9afxRqM')",
              }}
            ></div>
          </div>
          <div className="min-w-0">
            <h4 className="font-bold text-sm truncate group-hover:text-primary transition-colors">
              Blade Runner 2049
            </h4>
            <p className="text-xs opacity-60">2017 • 8.0</p>
          </div>
          <div className="ml-auto">
            <span className="material-symbols-outlined text-primary">
              add_circle
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;