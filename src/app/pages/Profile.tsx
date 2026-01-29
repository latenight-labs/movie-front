import { Trophy, Film, Clock, Star, Award, Zap } from "lucide-react";

// Mock badges data
const badges = [
  {
    id: 1,
    name: "Gênio do Terror",
    icon: "👻",
    description: "Assistiu 50+ filmes de terror",
    unlocked: true,
    progress: 50,
    total: 50,
    rarity: "legendary",
  },
  {
    id: 2,
    name: "Clássico do Cinema",
    icon: "🎭",
    description: "Assistiu 100+ filmes clássicos",
    unlocked: true,
    progress: 127,
    total: 100,
    rarity: "epic",
  },
  {
    id: 3,
    name: "Maratonista",
    icon: "🏃",
    description: "Assistiu 10 filmes em 1 semana",
    unlocked: true,
    progress: 10,
    total: 10,
    rarity: "rare",
  },
  {
    id: 4,
    name: "Apaixonado por Badboys",
    icon: "😎",
    description: "Assistiu 30+ filmes de ação com anti-heróis",
    unlocked: true,
    progress: 34,
    total: 30,
    rarity: "rare",
  },
  {
    id: 5,
    name: "Cult Master",
    icon: "🎪",
    description: "Assistiu 50+ filmes cult",
    unlocked: true,
    progress: 52,
    total: 50,
    rarity: "epic",
  },
  {
    id: 6,
    name: "Lenda do Cinema",
    icon: "👑",
    description: "Assistiu mais de 1000 filmes",
    unlocked: false,
    progress: 847,
    total: 1000,
    rarity: "legendary",
  },
  {
    id: 7,
    name: "100.000 Horas",
    icon: "⏰",
    description: "Acumulou 100.000 horas assistindo filmes",
    unlocked: false,
    progress: 67432,
    total: 100000,
    rarity: "legendary",
  },
  {
    id: 8,
    name: "Crítico Nato",
    icon: "📝",
    description: "Escreveu 100+ reviews",
    unlocked: false,
    progress: 73,
    total: 100,
    rarity: "rare",
  },
];

const stats = [
  { label: "Filmes Assistidos", value: "847", icon: Film, color: "#ff6b9d" },
  { label: "Horas Totais", value: "1,234", icon: Clock, color: "#ffd700" },
  { label: "Reviews", value: "73", icon: Star, color: "#8b7fa8" },
  { label: "Listas Criadas", value: "12", icon: Award, color: "#ff6b9d" },
];

const getRarityColor = (rarity: string) => {
  switch (rarity) {
    case "legendary":
      return "from-[#ffd700] to-[#ff6b9d]";
    case "epic":
      return "from-[#9d4edd] to-[#c77dff]";
    case "rare":
      return "from-[#4cc9f0] to-[#4895ef]";
    default:
      return "from-[#8b7fa8] to-[#6c5b7b]";
  }
};

export function Profile() {
  return (
    <div className="max-w-5xl mx-auto space-y-8">
      {/* Profile Header */}
      <div className="bg-gradient-to-r from-[#1a1f3a] to-[#2a2f4a] rounded-lg border-4 border-[#ffd700] p-8 shadow-[0_8px_0_#d63384]">
        <div className="flex items-start gap-6">
          <div className="w-32 h-32 bg-gradient-to-br from-[#ffd700] to-[#ff6b9d] rounded-full flex items-center justify-center text-6xl border-4 border-[#0f1324]">
            🎮
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-4 mb-2">
              <h1 className="text-3xl font-black text-[#ffd700] retro-text">
                CinePlayer_2024
              </h1>
              <div className="flex items-center gap-2 bg-[#ff6b9d] px-4 py-1 rounded-full border-2 border-[#0f1324]">
                <Trophy className="w-5 h-5 text-[#ffd700]" />
                <span className="font-bold">Nível 42</span>
              </div>
            </div>
            <p className="text-[#8b7fa8] mb-4">
              🎬 Amante de cinema | 🏆 Caçador de badges | 🌟 Devorando um filme por dia
            </p>
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2 bg-[#0f1324] px-4 py-2 rounded border-2 border-[#ffd700]">
                <Zap className="w-5 h-5 text-[#ffd700]" />
                <div>
                  <div className="text-xs text-[#8b7fa8]">XP Total</div>
                  <div className="font-bold text-[#ffd700]">24,560</div>
                </div>
              </div>
              <div className="flex-1 bg-[#0f1324] rounded-full h-4 border-2 border-[#2a2f4a]">
                <div
                  className="bg-gradient-to-r from-[#ffd700] to-[#ff6b9d] h-full rounded-full"
                  style={{ width: "65%" }}
                />
              </div>
              <span className="text-sm text-[#8b7fa8]">Próximo nível: 650 XP</span>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {stats.map((stat, index) => (
          <div
            key={index}
            className="bg-[#1a1f3a] rounded-lg border-2 border-[#2a2f4a] p-6 text-center shadow-[0_4px_0_#0f1324] hover:shadow-[0_8px_0_#0f1324] hover:translate-y-[-4px] transition-all"
          >
            <stat.icon
              className="w-8 h-8 mx-auto mb-2"
              style={{ color: stat.color }}
            />
            <div className="text-2xl font-black text-[#f0e6d2] mb-1">
              {stat.value}
            </div>
            <div className="text-sm text-[#8b7fa8]">{stat.label}</div>
          </div>
        ))}
      </div>

      {/* Badges Section */}
      <div>
        <div className="flex items-center gap-3 mb-6">
          <Trophy className="w-8 h-8 text-[#ffd700]" />
          <h2 className="text-2xl font-black text-[#ffd700]">
            Badges & Conquistas
          </h2>
          <div className="flex-1 h-1 bg-gradient-to-r from-[#ffd700] to-transparent"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {badges.map((badge) => (
            <div
              key={badge.id}
              className={`relative overflow-hidden rounded-lg border-4 p-6 transition-all ${
                badge.unlocked
                  ? `bg-gradient-to-r ${getRarityColor(
                      badge.rarity
                    )} border-[#ffd700] shadow-[0_8px_0_#d63384] hover:shadow-[0_12px_0_#d63384] hover:translate-y-[-4px]`
                  : "bg-[#1a1f3a] border-[#2a2f4a] opacity-60"
              }`}
            >
              {!badge.unlocked && (
                <div className="absolute inset-0 bg-[#0a0e27] bg-opacity-70 backdrop-blur-sm flex items-center justify-center">
                  <div className="text-center">
                    <div className="text-6xl mb-2">🔒</div>
                    <div className="text-sm text-[#8b7fa8]">Bloqueado</div>
                  </div>
                </div>
              )}

              <div className="flex items-start gap-4">
                <div
                  className={`text-5xl ${
                    badge.unlocked ? "glow-animation" : "grayscale"
                  }`}
                >
                  {badge.icon}
                </div>
                <div className="flex-1">
                  <h3
                    className={`text-xl font-bold mb-1 ${
                      badge.unlocked ? "text-[#0f1324]" : "text-[#f0e6d2]"
                    }`}
                  >
                    {badge.name}
                  </h3>
                  <p
                    className={`text-sm mb-3 ${
                      badge.unlocked ? "text-[#1a1f3a]" : "text-[#8b7fa8]"
                    }`}
                  >
                    {badge.description}
                  </p>

                  {/* Progress bar */}
                  <div className="space-y-1">
                    <div className="flex justify-between text-xs">
                      <span
                        className={
                          badge.unlocked ? "text-[#0f1324]" : "text-[#8b7fa8]"
                        }
                      >
                        Progresso
                      </span>
                      <span
                        className={
                          badge.unlocked
                            ? "text-[#0f1324] font-bold"
                            : "text-[#8b7fa8]"
                        }
                      >
                        {badge.progress} / {badge.total}
                      </span>
                    </div>
                    <div
                      className={`h-2 rounded-full overflow-hidden ${
                        badge.unlocked ? "bg-[#1a1f3a]" : "bg-[#0f1324]"
                      }`}
                    >
                      <div
                        className={`h-full ${
                          badge.unlocked
                            ? "bg-[#0f1324]"
                            : "bg-gradient-to-r from-[#ffd700] to-[#ff6b9d]"
                        }`}
                        style={{
                          width: `${Math.min(
                            (badge.progress / badge.total) * 100,
                            100
                          )}%`,
                        }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
