import { useState } from "react";
import { Film, Eye, EyeOff, User, Mail, Lock, Trophy, Star, Gamepad2 } from "lucide-react";
import { Link } from "react-router";

export function Register() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
    acceptTerms: false,
  });

  const handleInputChange = (field: string, value: string | boolean) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div className="min-h-screen bg-[#0a0e27] text-[#f0e6d2] flex items-center justify-center p-4">
      {/* Background decorativo */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 right-10 w-32 h-32 bg-gradient-to-br from-[#ff6b9d]/20 to-transparent rounded-full blur-xl" />
        <div className="absolute bottom-20 left-10 w-40 h-40 bg-gradient-to-br from-[#ffd700]/20 to-transparent rounded-full blur-xl" />
        <div className="absolute top-1/3 right-1/4 w-24 h-24 bg-gradient-to-br from-[#8b7fa8]/20 to-transparent rounded-full blur-lg" />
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
            🎮 Crie sua conta e inicie sua jornada cinematográfica! 🎬
          </p>
        </div>

        {/* Card principal de registro */}
        <div className="bg-[#1a1f3a] rounded-lg border-2 border-[#ff6b9d] p-8 shadow-[0_8px_0_#d63384] relative overflow-hidden">
          {/* Efeito de brilho no canto */}
          <div className="absolute top-0 left-0 w-20 h-20 bg-gradient-to-br from-[#ffd700]/30 to-transparent" />
          
          <form className="space-y-6">
            {/* Campo de usuário */}
            <div className="space-y-2">
              <label className="block text-sm font-bold text-[#ffd700] tracking-wide">
                NOME DE USUÁRIO
              </label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#8b7fa8]" />
                <input
                  type="text"
                  value={formData.username}
                  onChange={(e) => handleInputChange("username", e.target.value)}
                  placeholder="Escolha seu nome de usuário"
                  className="w-full bg-[#0f1324] border-2 border-[#8b7fa8] rounded px-4 py-3 pl-12 text-[#f0e6d2] placeholder-[#8b7fa8] focus:border-[#ffd700] focus:outline-none transition-colors"
                />
              </div>
            </div>

            {/* Campo de email */}
            <div className="space-y-2">
              <label className="block text-sm font-bold text-[#ffd700] tracking-wide">
                EMAIL
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#8b7fa8]" />
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => handleInputChange("email", e.target.value)}
                  placeholder="Digite seu melhor email"
                  className="w-full bg-[#0f1324] border-2 border-[#8b7fa8] rounded px-4 py-3 pl-12 text-[#f0e6d2] placeholder-[#8b7fa8] focus:border-[#ffd700] focus:outline-none transition-colors"
                />
              </div>
            </div>

            {/* Campo de senha */}
            <div className="space-y-2">
              <label className="block text-sm font-bold text-[#ffd700] tracking-wide">
                SENHA
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#8b7fa8]" />
                <input
                  type={showPassword ? "text" : "password"}
                  value={formData.password}
                  onChange={(e) => handleInputChange("password", e.target.value)}
                  placeholder="Crie uma senha forte"
                  className="w-full bg-[#0f1324] border-2 border-[#8b7fa8] rounded px-4 py-3 pl-12 pr-12 text-[#f0e6d2] placeholder-[#8b7fa8] focus:border-[#ffd700] focus:outline-none transition-colors"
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

            {/* Campo de confirmar senha */}
            <div className="space-y-2">
              <label className="block text-sm font-bold text-[#ffd700] tracking-wide">
                CONFIRMAR SENHA
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#8b7fa8]" />
                <input
                  type={showConfirmPassword ? "text" : "password"}
                  value={formData.confirmPassword}
                  onChange={(e) => handleInputChange("confirmPassword", e.target.value)}
                  placeholder="Confirme sua senha"
                  className="w-full bg-[#0f1324] border-2 border-[#8b7fa8] rounded px-4 py-3 pl-12 pr-12 text-[#f0e6d2] placeholder-[#8b7fa8] focus:border-[#ffd700] focus:outline-none transition-colors"
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#8b7fa8] hover:text-[#ffd700] transition-colors"
                >
                  {showConfirmPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            {/* Termos e condições */}
            <div className="space-y-4">
              <label className="flex items-start gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={formData.acceptTerms}
                  onChange={(e) => handleInputChange("acceptTerms", e.target.checked)}
                  className="w-4 h-4 mt-1 rounded border-2 border-[#8b7fa8] bg-[#0f1324] text-[#ff6b9d] focus:ring-[#ffd700] focus:ring-2"
                />
                <span className="text-sm text-[#8b7fa8] leading-relaxed">
                  Eu aceito os{" "}
                  <Link to="/terms" className="text-[#ff6b9d] hover:text-[#ffd700] transition-colors font-bold">
                    Termos de Uso
                  </Link>{" "}
                  e{" "}
                  <Link to="/privacy" className="text-[#ff6b9d] hover:text-[#ffd700] transition-colors font-bold">
                    Política de Privacidade
                  </Link>
                </span>
              </label>
            </div>

            {/* Botão de registro */}
            <button
              type="submit"
              disabled={!formData.acceptTerms}
              className="w-full bg-gradient-to-r from-[#ff6b9d] to-[#d63384] px-6 py-4 rounded-lg font-black text-white text-lg tracking-wide shadow-[0_4px_0_#a02a5e] hover:shadow-[0_6px_0_#a02a5e] hover:translate-y-[-2px] transition-all border-2 border-[#ffd700] uppercase disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:translate-y-0 disabled:hover:shadow-[0_4px_0_#a02a5e]"
            >
              🚀 Começar Minha Quest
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

            {/* Botões de registro social */}
            <div className="space-y-3">
              <button
                type="button"
                className="w-full bg-[#0f1324] border-2 border-[#2a2f4a] px-6 py-3 rounded-lg font-bold text-[#f0e6d2] hover:border-[#8b7fa8] hover:bg-[#252a45] transition-all flex items-center justify-center gap-3"
              >
                <span className="text-xl">🎮</span>
                Registrar com Steam
              </button>
              <button
                type="button"
                className="w-full bg-[#0f1324] border-2 border-[#2a2f4a] px-6 py-3 rounded-lg font-bold text-[#f0e6d2] hover:border-[#8b7fa8] hover:bg-[#252a45] transition-all flex items-center justify-center gap-3"
              >
                <span className="text-xl">📱</span>
                Registrar com Google
              </button>
            </div>
          </form>
        </div>

        {/* Benefícios de se cadastrar */}
        <div className="mt-6 bg-[#1a1f3a] rounded-lg border-2 border-[#2a2f4a] p-6 shadow-[0_4px_0_#0f1324]">
          <h3 className="text-lg font-bold text-[#ffd700] mb-4 text-center">
            🎁 Benefícios de se juntar à CineQuest
          </h3>
          <div className="grid grid-cols-1 gap-3">
            <div className="flex items-center gap-3">
              <Trophy className="w-5 h-5 text-[#ffd700] flex-shrink-0" />
              <span className="text-sm text-[#f0e6d2]">Sistema de XP e conquistas</span>
            </div>
            <div className="flex items-center gap-3">
              <Star className="w-5 h-5 text-[#ff6b9d] flex-shrink-0" />
              <span className="text-sm text-[#f0e6d2]">Avalie e descubra novos filmes</span>
            </div>
            <div className="flex items-center gap-3">
              <Gamepad2 className="w-5 h-5 text-[#8b7fa8] flex-shrink-0" />
              <span className="text-sm text-[#f0e6d2]">Listas personalizadas e comunidade</span>
            </div>
          </div>
        </div>

        {/* Link para login */}
        <div className="text-center mt-8">
          <p className="text-[#8b7fa8]">
            Já tem uma conta?{" "}
            <Link
              to="/login"
              className="text-[#ff6b9d] hover:text-[#ffd700] transition-colors font-bold"
            >
              Faça login e continue sua jornada! 🎬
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