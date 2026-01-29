import { Outlet, NavLink } from "react-router";
import { Film, TrendingUp, List, User, Home, Trophy } from "lucide-react";

export function Layout() {
  const navItems = [
    { to: "/", icon: Home, label: "Feed" },
    { to: "/movies", icon: Film, label: "Filmes" },
    { to: "/lists", icon: List, label: "Listas" },
    { to: "/trending", icon: TrendingUp, label: "Em Alta" },
    { to: "/profile", icon: User, label: "Perfil" },
  ];

  return (
    <div className="min-h-screen bg-[#0a0e27] text-[#f0e6d2]">
      {/* Header retro */}
      <header className="bg-gradient-to-b from-[#1a1f3a] to-[#0f1324] border-b-4 border-[#ff6b9d] shadow-[0_4px_0_#d63384]">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="relative">
                <Film className="w-10 h-10 text-[#ffd700]" strokeWidth={3} />
                <div className="absolute -top-1 -right-1 w-3 h-3 bg-[#ff6b9d] rounded-sm animate-pulse" />
              </div>
              <h1 className="text-3xl font-black tracking-wider text-[#ffd700] retro-text">
                CINEQUEST
              </h1>
            </div>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2 bg-[#1a1f3a] px-4 py-2 rounded border-2 border-[#ffd700]">
                <Trophy className="w-5 h-5 text-[#ffd700]" />
                <span className="font-bold">1,234 XP</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Navigation */}
      <nav className="bg-[#0f1324] border-b-2 border-[#1a1f3a]">
        <div className="container mx-auto px-4">
          <div className="flex gap-1">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === "/"}
                className={({ isActive }) =>
                  `flex items-center gap-2 px-6 py-3 font-bold text-sm tracking-wide transition-all ${
                    isActive
                      ? "bg-[#ff6b9d] text-white shadow-[0_4px_0_#d63384] translate-y-0"
                      : "bg-[#1a1f3a] text-[#8b7fa8] hover:bg-[#252a45] hover:text-[#f0e6d2] shadow-[0_2px_0_#0a0e27]"
                  }`
                }
              >
                <item.icon className="w-4 h-4" />
                {item.label}
              </NavLink>
            ))}
          </div>
        </div>
      </nav>

      {/* Main content */}
      <main className="container mx-auto px-4 py-8">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="bg-[#0f1324] border-t-2 border-[#1a1f3a] mt-16 py-6">
        <div className="container mx-auto px-4 text-center text-sm text-[#8b7fa8]">
          <p>🎮 Gamifique sua paixão por filmes! 🎬</p>
        </div>
      </footer>
    </div>
  );
}
