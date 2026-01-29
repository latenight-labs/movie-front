import { Heart, MessageCircle, Share2, Film, Star } from "lucide-react";

// Mock data
const feedItems = [
  {
    id: 1,
    user: "CineNerd_2000",
    avatar: "🎬",
    action: "assistiu",
    movie: "The Matrix",
    rating: 5,
    comment: "Obra-prima! A trilogia completa é incrível, mas o primeiro é insuperável. 🤖",
    time: "2h atrás",
    likes: 42,
    comments: 8,
  },
  {
    id: 2,
    user: "MovieMaster_99",
    avatar: "🍿",
    action: "adicionou à lista",
    list: "Clássicos dos Anos 80",
    movies: ["Back to the Future", "E.T.", "The Breakfast Club", "+12"],
    time: "4h atrás",
    likes: 28,
    comments: 5,
  },
  {
    id: 3,
    user: "HorrorFan_666",
    avatar: "👻",
    action: "conquistou a badge",
    badge: "Gênio do Terror",
    badgeDesc: "Assistiu 50+ filmes de terror",
    time: "5h atrás",
    likes: 67,
    comments: 12,
  },
  {
    id: 4,
    user: "ClassicCinema",
    avatar: "🎭",
    action: "avaliou",
    movie: "Casablanca",
    rating: 5,
    comment: "Um dos maiores filmes já feitos. A química entre os protagonistas é mágica! ✨",
    time: "1 dia atrás",
    likes: 94,
    comments: 18,
  },
];

export function Feed() {
  return (
    <div className="max-w-3xl mx-auto space-y-6">
      {/* Create post section */}
      <div className="bg-[#1a1f3a] rounded-lg border-2 border-[#ff6b9d] p-6 shadow-[0_8px_0_#d63384]">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-gradient-to-br from-[#ffd700] to-[#ff6b9d] rounded-full flex items-center justify-center text-2xl">
            🎮
          </div>
          <input
            type="text"
            placeholder="Compartilhe sua opinião sobre um filme..."
            className="flex-1 bg-[#0f1324] border-2 border-[#8b7fa8] rounded px-4 py-3 text-[#f0e6d2] placeholder-[#8b7fa8] focus:border-[#ffd700] focus:outline-none"
          />
        </div>
      </div>

      {/* Feed items */}
      {feedItems.map((item) => (
        <div
          key={item.id}
          className="bg-[#1a1f3a] rounded-lg border-2 border-[#2a2f4a] p-6 shadow-[0_4px_0_#0f1324] hover:shadow-[0_8px_0_#0f1324] hover:translate-y-[-2px] transition-all"
        >
          {/* User info */}
          <div className="flex items-start gap-4 mb-4">
            <div className="w-12 h-12 bg-gradient-to-br from-[#ffd700] to-[#ff6b9d] rounded-full flex items-center justify-center text-2xl">
              {item.avatar}
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2">
                <span className="font-bold text-[#ffd700]">{item.user}</span>
                <span className="text-[#8b7fa8]">{item.action}</span>
              </div>
              <span className="text-sm text-[#8b7fa8]">{item.time}</span>
            </div>
          </div>

          {/* Content based on action type */}
          {item.movie && (
            <div className="bg-[#0f1324] rounded p-4 mb-4 border-2 border-[#2a2f4a]">
              <div className="flex items-center gap-3 mb-2">
                <Film className="w-5 h-5 text-[#ff6b9d]" />
                <span className="font-bold text-[#f0e6d2]">{item.movie}</span>
                {item.rating && (
                  <div className="flex items-center gap-1">
                    {Array.from({ length: item.rating }).map((_, i) => (
                      <Star
                        key={i}
                        className="w-4 h-4 fill-[#ffd700] text-[#ffd700]"
                      />
                    ))}
                  </div>
                )}
              </div>
              {item.comment && (
                <p className="text-[#f0e6d2]">{item.comment}</p>
              )}
            </div>
          )}

          {item.list && (
            <div className="bg-[#0f1324] rounded p-4 mb-4 border-2 border-[#2a2f4a]">
              <div className="flex items-center gap-3 mb-3">
                <span className="font-bold text-[#f0e6d2]">{item.list}</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {item.movies?.map((movie, index) => (
                  <span
                    key={index}
                    className="bg-[#1a1f3a] px-3 py-1 rounded text-sm text-[#8b7fa8] border border-[#2a2f4a]"
                  >
                    {movie}
                  </span>
                ))}
              </div>
            </div>
          )}

          {item.badge && (
            <div className="bg-gradient-to-r from-[#ffd700] to-[#ff6b9d] rounded p-4 mb-4 border-2 border-[#ffd700]">
              <div className="flex items-center gap-3">
                <div className="text-3xl">🏆</div>
                <div>
                  <div className="font-bold text-[#0f1324]">{item.badge}</div>
                  <div className="text-sm text-[#1a1f3a]">{item.badgeDesc}</div>
                </div>
              </div>
            </div>
          )}

          {/* Actions */}
          <div className="flex items-center gap-6 pt-4 border-t-2 border-[#2a2f4a]">
            <button className="flex items-center gap-2 text-[#8b7fa8] hover:text-[#ff6b9d] transition-colors">
              <Heart className="w-5 h-5" />
              <span className="font-bold">{item.likes}</span>
            </button>
            <button className="flex items-center gap-2 text-[#8b7fa8] hover:text-[#ffd700] transition-colors">
              <MessageCircle className="w-5 h-5" />
              <span className="font-bold">{item.comments}</span>
            </button>
            <button className="flex items-center gap-2 text-[#8b7fa8] hover:text-[#ffd700] transition-colors">
              <Share2 className="w-5 h-5" />
              <span className="font-bold">Compartilhar</span>
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
