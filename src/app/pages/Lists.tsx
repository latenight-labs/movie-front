import { List, Plus, Lock, Users, Film } from "lucide-react";

// Mock lists data
const lists = [
  {
    id: 1,
    name: "Clássicos dos Anos 80",
    description: "Os melhores filmes da década de ouro",
    movies: ["Back to the Future", "E.T.", "The Breakfast Club", "Blade Runner"],
    totalMovies: 24,
    isPublic: true,
    likes: 142,
    followers: 89,
    cover: "🎸",
  },
  {
    id: 2,
    name: "Maratona de Terror",
    description: "Filmes para assistir durante o Halloween",
    movies: ["The Shining", "The Exorcist", "Psycho", "Alien"],
    totalMovies: 31,
    isPublic: true,
    likes: 267,
    followers: 134,
    cover: "👻",
  },
  {
    id: 3,
    name: "Sci-Fi Essencial",
    description: "Ficção científica que mudou o cinema",
    movies: ["The Matrix", "Blade Runner", "2001", "Interstellar"],
    totalMovies: 18,
    isPublic: true,
    likes: 198,
    followers: 112,
    cover: "🚀",
  },
  {
    id: 4,
    name: "Favoritos Pessoais",
    description: "Minha coleção privada de favoritos",
    movies: ["Pulp Fiction", "Fight Club", "The Godfather", "Casablanca"],
    totalMovies: 15,
    isPublic: false,
    likes: 0,
    followers: 0,
    cover: "❤️",
  },
];

export function Lists() {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-black text-[#ffd700] retro-text mb-2">
            Minhas Listas
          </h1>
          <p className="text-[#8b7fa8]">Organize sua coleção do seu jeito</p>
        </div>
        <button className="flex items-center gap-2 bg-gradient-to-r from-[#ff6b9d] to-[#d63384] px-6 py-3 rounded-lg font-bold text-white shadow-[0_4px_0_#a02a5e] hover:shadow-[0_6px_0_#a02a5e] hover:translate-y-[-2px] transition-all border-2 border-[#ffd700]">
          <Plus className="w-5 h-5" />
          Nova Lista
        </button>
      </div>

      {/* Lists grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {lists.map((list) => (
          <div
            key={list.id}
            className="bg-[#1a1f3a] rounded-lg border-2 border-[#2a2f4a] overflow-hidden shadow-[0_4px_0_#0f1324] hover:shadow-[0_8px_0_#0f1324] hover:translate-y-[-4px] transition-all group"
          >
            {/* Cover */}
            <div className="relative bg-gradient-to-br from-[#2a2f4a] to-[#1a1f3a] h-32 flex items-center justify-center text-6xl border-b-2 border-[#2a2f4a]">
              {list.cover}
              <div className="absolute top-4 right-4">
                {list.isPublic ? (
                  <div className="flex items-center gap-2 bg-[#1a1f3a] px-3 py-1 rounded-full border-2 border-[#ffd700]">
                    <Users className="w-4 h-4 text-[#ffd700]" />
                    <span className="text-sm font-bold text-[#ffd700]">
                      Pública
                    </span>
                  </div>
                ) : (
                  <div className="flex items-center gap-2 bg-[#1a1f3a] px-3 py-1 rounded-full border-2 border-[#8b7fa8]">
                    <Lock className="w-4 h-4 text-[#8b7fa8]" />
                    <span className="text-sm font-bold text-[#8b7fa8]">
                      Privada
                    </span>
                  </div>
                )}
              </div>
            </div>

            {/* Content */}
            <div className="p-6">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <h3 className="text-xl font-black text-[#f0e6d2] mb-1">
                    {list.name}
                  </h3>
                  <p className="text-sm text-[#8b7fa8] mb-3">
                    {list.description}
                  </p>
                </div>
              </div>

              {/* Movie previews */}
              <div className="flex flex-wrap gap-2 mb-4">
                {list.movies.slice(0, 3).map((movie, index) => (
                  <span
                    key={index}
                    className="bg-[#0f1324] px-3 py-1 rounded text-sm text-[#8b7fa8] border border-[#2a2f4a]"
                  >
                    {movie}
                  </span>
                ))}
                {list.totalMovies > 3 && (
                  <span className="bg-[#0f1324] px-3 py-1 rounded text-sm text-[#ffd700] border border-[#ffd700] font-bold">
                    +{list.totalMovies - 3} mais
                  </span>
                )}
              </div>

              {/* Stats */}
              <div className="flex items-center gap-4 pt-4 border-t-2 border-[#2a2f4a]">
                <div className="flex items-center gap-2">
                  <Film className="w-5 h-5 text-[#8b7fa8]" />
                  <span className="text-sm font-bold text-[#f0e6d2]">
                    {list.totalMovies} filmes
                  </span>
                </div>
                {list.isPublic && (
                  <>
                    <div className="flex items-center gap-2">
                      <span className="text-2xl">❤️</span>
                      <span className="text-sm font-bold text-[#f0e6d2]">
                        {list.likes}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Users className="w-5 h-5 text-[#8b7fa8]" />
                      <span className="text-sm font-bold text-[#f0e6d2]">
                        {list.followers}
                      </span>
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Discover lists section */}
      <div className="mt-12">
        <div className="flex items-center gap-3 mb-6">
          <List className="w-8 h-8 text-[#ffd700]" />
          <h2 className="text-2xl font-black text-[#ffd700]">
            Descubra Outras Listas
          </h2>
          <div className="flex-1 h-1 bg-gradient-to-r from-[#ffd700] to-transparent"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            { name: "Top 100 IMDb", user: "@cinephile", movies: 100 },
            { name: "Jornada Kubrick", user: "@classicfan", movies: 13 },
            { name: "Animes Essenciais", user: "@otakunerd", movies: 45 },
          ].map((list, index) => (
            <div
              key={index}
              className="bg-[#0f1324] rounded-lg border-2 border-[#2a2f4a] p-4 hover:border-[#ff6b9d] transition-colors cursor-pointer"
            >
              <h3 className="font-bold text-[#f0e6d2] mb-1">{list.name}</h3>
              <p className="text-sm text-[#8b7fa8] mb-2">por {list.user}</p>
              <div className="flex items-center gap-2 text-sm">
                <Film className="w-4 h-4 text-[#8b7fa8]" />
                <span className="text-[#8b7fa8]">{list.movies} filmes</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
