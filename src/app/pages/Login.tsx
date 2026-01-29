import { useState } from "react";
import { Film, Eye, EyeOff, Trophy, Star, Gamepad2 } from "lucide-react";
import { Link } from "react-router";

export function Login() {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  return (
    <div className="min-h-screen bg-[#0a0e27] text-[#f0e6d2] flex items-center justify-center p-4">
      {/* Background decorativo */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-32 h-32 bg-gradient-to-br from-[#ff6b9d]/20 to-transparent rounded-full blur-xl" />
        <div className="absolute bottom-20 right-10 w-40 h-40 bg-gradient-to-br from-[#ffd700]/20 to-transparent rounded-full blur-xl" />
        <div className="absolute top-1/2 left-1/4 w-24 h-24 bg-gradient-to-br from-[#8b7fa8]/20 to-transparent rounded-full blur-lg" />
      </div>

      <div className="relative w-full max-w-md">
        {/* Header com logo */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="relative">
              <Film className="w-12 h-12 text-[#ffd700]" strokeWidth={3} />
              <div className="absolute -top-1 -right-1 w-4 h-4 bg-[#ff6b9d] rounded-sm animate-pulse" />
            </div>
            <h1 className="text-4xl font-black tracking-wider text-[#ffd700] retro-text">
              CINEQUEST
            </h1>
          </div>
          <p className="text-[#8b7fa8] text-lg">
            🎮 Entre na sua conta e continue sua jornada cinematográfica! 🎬
          </p>
        </div>

        {/* Card principal de login */}
        <div className="bg-[#1a1f3a] rounded-lg border-2 border-[#ff6b9d] p-8 shadow-[0_8px_0_#d63384] relative overflow-hidden">
          {/* Efeito de brilho no canto */}
          <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-bl from-[#ffd700]/30 to-transparent" />
          
          <form className="space-y-6">
            {/* Campo de email */}
            <div className="space-y-2">
              <label className="block text-sm font-bold text-[#ffd700] tracking-wide">
                EMAIL OU USUÁRIO
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Digite seu email ou nome de usuário"
                className="w-full bg-[#0f1324] border-2 border-[#8b7fa8] rounded px-4 py-3 text-[#f0e6d2] placeholder-[#8b7fa8] focus:border-[#ffd700] focus:outline-none transition-colors"
              />
            </div>

            {/* Campo de senha */}
            <div className="space-y-2">
              <label className="block text-sm font-bold text-[#ffd700] tracking-wide">
                SENHA
              </label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Digite sua senha"
                  className="w-full bg-[#0f1324] border-2 border-[#8b7fa8] rounded px-4 py-3 pr-12 text-[#f0e6d2] placeholder-[#8b7fa8] focus:border-[#ffd700] focus:outline-none transition-colors"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#8b7fa8] hover:text-[#ffd700] transition-colors"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            {/* Lembrar de mim e esqueci senha */}
            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  className="w-4 h-4 rounded border-2 border-[#8b7fa8] bg-[#0f1324] text-[#ff6b9d] focus:ring-[#ffd700] focus:ring-2"
                />
                <span className="text-[#8b7fa8]">Lembrar de mim</span>
              </label>
              <Link
                to="/forgot-password"
                className="text-[#ff6b9d] hover:text-[#ffd700] transition-colors font-bold"
              >
                Esqueci minha senha
              </Link>
            </div>

            {/* Botão de login */}
            <button
              type="submit"
              className="w-full bg-gradient-to-r from-[#ff6b9d] to-[#d63384] px-6 py-4 rounded-lg font-black text-white text-lg tracking-wide shadow-[0_4px_0_#a02a5e] hover:shadow-[0_6px_0_#a02a5e] hover:translate-y-[-2px] transition-all border-2 border-[#ffd700] uppercase"
            >
              🚀 Entrar na Quest
            </button>

            {/* Divider */}
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t-2 border-[#2a2f4a]" />
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="bg-[#1a1f3a] px-4 text-[#8b7fa8] font-bold">OU</span>
              </div>
            </div>

            {/* Botões de login social */}
            <div className="space-y-3">
              <button
                type="button"
                className="w-full bg-[#0f1324] border-2 border-[#2a2f4a] px-6 py-3 rounded-lg font-bold text-[#f0e6d2] hover:border-[#8b7fa8] hover:bg-[#252a45] transition-all flex items-center justify-center gap-3"
              >
                <span className="text-xl">🎮</span>
                Continuar com Steam
              </button>
              <button
                type="button"
                className="w-full bg-[#0f1324] border-2 border-[#2a2f4a] px-6 py-3 rounded-lg font-bold text-[#f0e6d2] hover:border-[#8b7fa8] hover:bg-[#252a45] transition-all flex items-center justify-center gap-3"
              >
                <span className="text-xl">📱</span>
                Continuar com Google
              </button>
            </div>
          </form>
        </div>

        {/* Stats de gamificação */}
        <div className="mt-6 grid grid-cols-3 gap-4">
          <div className="bg-[#1a1f3a] rounded-lg border-2 border-[#2a2f4a] p-4 text-center shadow-[0_4px_0_#0f1324]">
            <Trophy className="w-6 h-6 text-[#ffd700] mx-auto mb-2" />
            <div className="text-sm font-bold text-[#f0e6d2]">12.5K</div>
            <div className="text-xs text-[#8b7fa8]">Usuários</div>
          </div>
          <div className="bg-[#1a1f3a] rounded-lg border-2 border-[#2a2f4a] p-4 text-center shadow-[0_4px_0_#0f1324]">
            <Star className="w-6 h-6 text-[#ff6b9d] mx-auto mb-2" />
            <div className="text-sm font-bold text-[#f0e6d2]">89.2K</div>
            <div className="text-xs text-[#8b7fa8]">Avaliações</div>
          </div>
          <div className="bg-[#1a1f3a] rounded-lg border-2 border-[#2a2f4a] p-4 text-center shadow-[0_4px_0_#0f1324]">
            <Gamepad2 className="w-6 h-6 text-[#8b7fa8] mx-auto mb-2" />
            <div className="text-sm font-bold text-[#f0e6d2]">2.1M</div>
            <div className="text-xs text-[#8b7fa8]">XP Total</div>
          </div>
        </div>

        {/* Link para cadastro */}
        <div className="text-center mt-8">
          <p className="text-[#8b7fa8]">
            Novo na plataforma?{" "}
            <Link
              to="/register"
              className="text-[#ff6b9d] hover:text-[#ffd700] transition-colors font-bold"
            >
              Crie sua conta e comece sua jornada! 🎬
            </Link>
          </p>
        </div>

        {/* Footer com versão */}
        <div className="text-center mt-6 text-xs text-[#8b7fa8]">
          CineQuest v2.1.0 - Beta | 🎮 Gamifique sua paixão por filmes! 🎬
        </div>
      </div>
    </div>
  );
}