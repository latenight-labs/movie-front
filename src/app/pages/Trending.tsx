import { TrendingUp, Flame, Star, Eye, MessageCircle } from "lucide-react";

// Mock trending data
const trendingNetflix = [
  {
    id: 1,
    title: "Rebel Moon",
    type: "Filme",
    rating: 4.2,
    views: "2.4M",
    trend: "+245%",
    cover: "🌙",
    description: "Uma colônia pacífica na fronteira da galáxia é ameaçada.",
  },
  {
    id: 2,
    title: "The Crown S6",
    type: "Série",
    rating: 4.8,
    views: "5.1M",
    trend: "+189%",
    cover: "👑",
    description: "Os eventos finais do reinado da Rainha Elizabeth II.",
  },
  {
    id: 3,
    title: "Leave the World Behind",
    type: "Filme",
    rating: 4.5,
    views: "3.2M",
    trend: "+156%",
    cover: "🌊",
    description: "Férias de uma família são interrompidas por um colapso misterioso.",
  },
];

const trendingCommunity = [
  {
    id: 1,
    title: "Oppenheimer",
    discussions: 1247,
    rating: 4.9,
    genre: "Drama, História",
    cover: "💣",
    trending: "hot",
  },
  {
    id: 2,
    title: "Barbie",
    discussions: 2156,
    rating: 4.6,
    genre: "Comédia, Fantasia",
    cover: "💗",
    trending: "hot",
  },
  {
    id: 3,
    title: "Dune: Part Two",
    discussions: 876,
    rating: 4.8,
    genre: "Sci-Fi, Aventura",
    cover: "🏜️",
    trending: "rising",
  },
  {
    id: 4,
    title: "The Boy and the Heron",
    discussions: 534,
    rating: 4.7,
    genre: "Animação, Fantasia",
    cover: "🦜",
    trending: "rising",
  },
];

const hotTopics = [
  { tag: "#NolanVerse", posts: 4523 },
  { tag: "#A24Films", posts: 3214 },
  { tag: "#MCU", posts: 8976 },
  { tag: "#HorrorSeason", posts: 2156 },
  { tag: "#Oscars2024", posts: 5432 },
];

export function Trending() {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <div className="flex items-center gap-3 mb-2">
          <Flame className="w-8 h-8 text-[#ff6b9d]" />
          <h1 className="text-3xl font-black text-[#ffd700] retro-text">
            Em Alta
          </h1>
        </div>
        <p className="text-[#8b7fa8]">
          Descubra o que está bombando na comunidade e na Netflix
        </p>
      </div>

      {/* Hot Topics */}
      <div className="bg-gradient-to-r from-[#1a1f3a] to-[#2a2f4a] rounded-lg border-2 border-[#ff6b9d] p-6 shadow-[0_8px_0_#d63384]">
        <div className="flex items-center gap-3 mb-4">
          <TrendingUp className="w-6 h-6 text-[#ffd700]" />
          <h2 className="text-xl font-black text-[#ffd700]">
            Tópicos Quentes
          </h2>
        </div>
        <div className="flex flex-wrap gap-3">
          {hotTopics.map((topic, index) => (
            <button
              key={index}
              className="flex items-center gap-2 bg-[#0f1324] px-4 py-2 rounded-lg border-2 border-[#ffd700] hover:bg-[#1a1f3a] transition-colors"
            >
              <span className="font-bold text-[#ffd700]">{topic.tag}</span>
              <span className="text-sm text-[#8b7fa8]">{topic.posts} posts</span>
            </button>
          ))}
        </div>
      </div>

      {/* Trending on Netflix */}
      <div>
        <div className="flex items-center gap-3 mb-6">
          <div className="text-3xl">🎬</div>
          <h2 className="text-2xl font-black text-[#ffd700]">
            Top 10 Netflix Brasil
          </h2>
          <div className="flex-1 h-1 bg-gradient-to-r from-[#ffd700] to-transparent"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {trendingNetflix.map((item) => (
            <div
              key={item.id}
              className="bg-[#1a1f3a] rounded-lg border-2 border-[#2a2f4a] overflow-hidden shadow-[0_4px_0_#0f1324] hover:shadow-[0_8px_0_#0f1324] hover:translate-y-[-4px] transition-all group"
            >
              {/* Cover */}
              <div className="relative bg-gradient-to-br from-[#2a2f4a] to-[#1a1f3a] h-40 flex items-center justify-center text-7xl border-b-2 border-[#2a2f4a]">
                {item.cover}
                <div className="absolute top-4 right-4 bg-gradient-to-r from-[#ff6b9d] to-[#d63384] px-3 py-1 rounded-full border-2 border-[#ffd700]">
                  <span className="text-sm font-bold text-white">{item.trend}</span>
                </div>
              </div>

              {/* Content */}
              <div className="p-4">
                <div className="flex items-start justify-between mb-2">
                  <div className="flex-1">
                    <h3 className="font-black text-[#f0e6d2] mb-1">
                      {item.title}
                    </h3>
                    <p className="text-sm text-[#8b7fa8]">{item.type}</p>
                  </div>
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 fill-[#ffd700] text-[#ffd700]" />
                    <span className="font-bold text-[#ffd700]">{item.rating}</span>
                  </div>
                </div>

                <p className="text-sm text-[#8b7fa8] mb-4">
                  {item.description}
                </p>

                <div className="flex items-center gap-4 pt-3 border-t-2 border-[#2a2f4a]">
                  <div className="flex items-center gap-2 text-sm">
                    <Eye className="w-4 h-4 text-[#8b7fa8]" />
                    <span className="text-[#f0e6d2] font-bold">{item.views}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Flame className="w-4 h-4 text-[#ff6b9d]" />
                    <span className="text-sm text-[#ff6b9d] font-bold">Tendência</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Trending in Community */}
      <div>
        <div className="flex items-center gap-3 mb-6">
          <MessageCircle className="w-8 h-8 text-[#ffd700]" />
          <h2 className="text-2xl font-black text-[#ffd700]">
            Mais Discutidos
          </h2>
          <div className="flex-1 h-1 bg-gradient-to-r from-[#ffd700] to-transparent"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {trendingCommunity.map((item) => (
            <div
              key={item.id}
              className="bg-[#1a1f3a] rounded-lg border-2 border-[#2a2f4a] p-6 shadow-[0_4px_0_#0f1324] hover:shadow-[0_6px_0_#0f1324] hover:translate-y-[-2px] transition-all group"
            >
              <div className="flex items-start gap-4">
                <div className="text-5xl">{item.cover}</div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <h3 className="font-black text-[#f0e6d2]">{item.title}</h3>
                    {item.trending === "hot" && (
                      <div className="flex items-center gap-1 bg-gradient-to-r from-[#ff6b9d] to-[#d63384] px-2 py-1 rounded-full">
                        <Flame className="w-3 h-3 text-white" />
                        <span className="text-xs font-bold text-white">HOT</span>
                      </div>
                    )}
                    {item.trending === "rising" && (
                      <div className="flex items-center gap-1 bg-[#ffd700] px-2 py-1 rounded-full">
                        <TrendingUp className="w-3 h-3 text-[#0f1324]" />
                        <span className="text-xs font-bold text-[#0f1324]">
                          RISING
                        </span>
                      </div>
                    )}
                  </div>
                  <p className="text-sm text-[#8b7fa8] mb-3">{item.genre}</p>

                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-2">
                      <MessageCircle className="w-4 h-4 text-[#8b7fa8]" />
                      <span className="text-sm font-bold text-[#f0e6d2]">
                        {item.discussions} discussões
                      </span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4 fill-[#ffd700] text-[#ffd700]" />
                      <span className="font-bold text-[#ffd700]">
                        {item.rating}
                      </span>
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
