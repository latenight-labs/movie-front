import { Star, Heart, Plus, Play } from "lucide-react";

// Mock movies data
const movies = [
  {
    id: 1,
    title: "The Matrix",
    year: 1999,
    genre: "Sci-Fi, Ação",
    rating: 4.8,
    userRating: 5,
    poster: "🤖",
    description: "Um hacker descobre a verdade sobre sua realidade e seu papel na guerra contra seus controladores.",
  },
  {
    id: 2,
    title: "Pulp Fiction",
    year: 1994,
    genre: "Crime, Drama",
    rating: 4.9,
    userRating: null,
    poster: "🎬",
    description: "As vidas de dois assassinos da máfia, um boxeador e um gângster se entrelaçam em quatro contos de violência.",
  },
  {
    id: 3,
    title: "The Shining",
    year: 1980,
    genre: "Terror, Thriller",
    rating: 4.7,
    userRating: 4,
    poster: "👻",
    description: "Uma família vai para um hotel isolado no inverno onde uma presença sinistra influencia o pai à violência.",
  },
  {
    id: 4,
    title: "Blade Runner",
    year: 1982,
    genre: "Sci-Fi, Thriller",
    rating: 4.6,
    userRating: 5,
    poster: "🌆",
    description: "Um blade runner deve perseguir e terminar quatro replicantes que roubaram uma nave e voltaram à Terra.",
  },
  {
    id: 5,
    title: "The Godfather",
    year: 1972,
    genre: "Crime, Drama",
    rating: 5.0,
    userRating: 5,
    poster: "🎭",
    description: "O envelhecimento patriarca de uma dinastia do crime organizado transfere controle para seu filho relutante.",
  },
  {
    id: 6,
    title: "Fight Club",
    year: 1999,
    genre: "Drama, Thriller",
    rating: 4.8,
    userRating: null,
    poster: "👊",
    description: "Um trabalhador insone e um fabricante de sabão formam um clube de luta underground que evolui para muito mais.",
  },
];

export function Movies() {
  return (
    <div className="space-y-8">
      {/* Header with filters */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-black text-[#ffd700] retro-text mb-2">
            Minha Biblioteca
          </h1>
          <p className="text-[#8b7fa8]">847 filmes na sua coleção</p>
        </div>
        <button className="flex items-center gap-2 bg-gradient-to-r from-[#ff6b9d] to-[#d63384] px-6 py-3 rounded-lg font-bold text-white shadow-[0_4px_0_#a02a5e] hover:shadow-[0_6px_0_#a02a5e] hover:translate-y-[-2px] transition-all border-2 border-[#ffd700]">
          <Plus className="w-5 h-5" />
          Adicionar Filme
        </button>
      </div>

      {/* Filter buttons */}
      <div className="flex flex-wrap gap-2">
        {["Todos", "Assistidos", "Na Lista", "Favoritos", "Sci-Fi", "Terror", "Ação"].map(
          (filter) => (
            <button
              key={filter}
              className={`px-4 py-2 rounded-lg font-bold text-sm transition-all ${
                filter === "Todos"
                  ? "bg-[#ff6b9d] text-white shadow-[0_2px_0_#d63384]"
                  : "bg-[#1a1f3a] text-[#8b7fa8] border-2 border-[#2a2f4a] hover:border-[#ff6b9d]"
              }`}
            >
              {filter}
            </button>
          )
        )}
      </div>

      {/* Movies grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {movies.map((movie) => (
          <div
            key={movie.id}
            className="bg-[#1a1f3a] rounded-lg border-2 border-[#2a2f4a] overflow-hidden shadow-[0_4px_0_#0f1324] hover:shadow-[0_8px_0_#0f1324] hover:translate-y-[-4px] transition-all group"
          >
            {/* Poster */}
            <div className="relative bg-gradient-to-br from-[#2a2f4a] to-[#1a1f3a] h-48 flex items-center justify-center text-7xl border-b-2 border-[#2a2f4a]">
              {movie.poster}
              <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-60 transition-all flex items-center justify-center">
                <button className="opacity-0 group-hover:opacity-100 transition-opacity bg-[#ff6b9d] p-4 rounded-full border-2 border-[#ffd700]">
                  <Play className="w-6 h-6 text-white" fill="white" />
                </button>
              </div>
            </div>

            {/* Content */}
            <div className="p-4">
              <div className="flex items-start justify-between mb-2">
                <div className="flex-1">
                  <h3 className="font-black text-[#f0e6d2] mb-1">
                    {movie.title}
                  </h3>
                  <p className="text-sm text-[#8b7fa8]">
                    {movie.year} • {movie.genre}
                  </p>
                </div>
                <div className="flex flex-col items-end gap-1">
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 fill-[#ffd700] text-[#ffd700]" />
                    <span className="font-bold text-[#ffd700]">
                      {movie.rating}
                    </span>
                  </div>
                  {movie.userRating && (
                    <div className="flex items-center gap-1">
                      {Array.from({ length: movie.userRating }).map((_, i) => (
                        <Star
                          key={i}
                          className="w-3 h-3 fill-[#ff6b9d] text-[#ff6b9d]"
                        />
                      ))}
                    </div>
                  )}
                </div>
              </div>

              <p className="text-sm text-[#8b7fa8] mb-4 line-clamp-2">
                {movie.description}
              </p>

              {/* Actions */}
              <div className="flex gap-2">
                <button className="flex-1 flex items-center justify-center gap-2 bg-[#0f1324] border-2 border-[#2a2f4a] py-2 rounded text-sm font-bold text-[#8b7fa8] hover:border-[#ff6b9d] hover:text-[#ff6b9d] transition-colors">
                  <Heart className="w-4 h-4" />
                  {movie.userRating ? "Favoritado" : "Favoritar"}
                </button>
                <button className="flex-1 flex items-center justify-center gap-2 bg-[#0f1324] border-2 border-[#2a2f4a] py-2 rounded text-sm font-bold text-[#8b7fa8] hover:border-[#ffd700] hover:text-[#ffd700] transition-colors">
                  <Plus className="w-4 h-4" />
                  Lista
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
