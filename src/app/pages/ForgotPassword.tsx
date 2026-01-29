import { useState } from "react";
import { Film, Mail, ArrowLeft } from "lucide-react";
import { Link } from "react-router";

export function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Aqui você faria a chamada para a API
    setIsSubmitted(true);
  };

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
            🔐 Recupere o acesso à sua conta
          </p>
        </div>

        {/* Card principal */}
        <div className="bg-[#1a1f3a] rounded-lg border-2 border-[#ff6b9d] p-8 shadow-[0_8px_0_#d63384] relative overflow-hidden">
          {/* Efeito de brilho no canto */}
          <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-bl from-[#ffd700]/30 to-transparent" />
          
          {!isSubmitted ? (
            <>
              <div className="text-center mb-6">
                <h2 className="text-2xl font-bold text-[#ffd700] mb-2">
                  Esqueceu sua senha?
                </h2>
                <p className="text-[#8b7fa8]">
                  Não se preocupe! Digite seu email e enviaremos instruções para redefinir sua senha.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Campo de email */}
                <div className="space-y-2">
                  <label className="block text-sm font-bold text-[#ffd700] tracking-wide">
                    EMAIL
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#8b7fa8]" />
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Digite seu email cadastrado"
                      required
                      className="w-full bg-[#0f1324] border-2 border-[#8b7fa8] rounded px-4 py-3 pl-12 text-[#f0e6d2] placeholder-[#8b7fa8] focus:border-[#ffd700] focus:outline-none transition-colors"
                    />
                  </div>
                </div>

                {/* Botão de enviar */}
                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-[#ff6b9d] to-[#d63384] px-6 py-4 rounded-lg font-black text-white text-lg tracking-wide shadow-[0_4px_0_#a02a5e] hover:shadow-[0_6px_0_#a02a5e] hover:translate-y-[-2px] transition-all border-2 border-[#ffd700] uppercase"
                >
                  📧 Enviar Instruções
                </button>
              </form>
            </>
          ) : (
            <div className="text-center space-y-6">
              <div className="w-16 h-16 bg-gradient-to-br from-[#ffd700] to-[#ff6b9d] rounded-full flex items-center justify-center mx-auto">
                <Mail className="w-8 h-8 text-white" />
              </div>
              
              <div>
                <h2 className="text-2xl font-bold text-[#ffd700] mb-2">
                  Email Enviado! 📧
                </h2>
                <p className="text-[#8b7fa8] leading-relaxed">
                  Enviamos instruções para redefinir sua senha para{" "}
                  <span className="text-[#ff6b9d] font-bold">{email}</span>.
                  <br />
                  Verifique sua caixa de entrada e spam.
                </p>
              </div>

              <div className="bg-[#0f1324] rounded-lg border-2 border-[#2a2f4a] p-4">
                <p className="text-sm text-[#8b7fa8]">
                  💡 <strong className="text-[#ffd700]">Dica:</strong> O email pode levar alguns minutos para chegar. 
                  Se não receber, verifique a pasta de spam ou tente novamente.
                </p>
              </div>

              <button
                onClick={() => setIsSubmitted(false)}
                className="w-full bg-[#0f1324] border-2 border-[#2a2f4a] px-6 py-3 rounded-lg font-bold text-[#f0e6d2] hover:border-[#8b7fa8] hover:bg-[#252a45] transition-all"
              >
                Tentar Novamente
              </button>
            </div>
          )}
        </div>

        {/* Instruções adicionais */}
        <div className="mt-6 bg-[#1a1f3a] rounded-lg border-2 border-[#2a2f4a] p-6 shadow-[0_4px_0_#0f1324]">
          <h3 className="text-lg font-bold text-[#ffd700] mb-4 text-center">
            🛡️ Dicas de Segurança
          </h3>
          <div className="space-y-3 text-sm text-[#8b7fa8]">
            <div className="flex items-start gap-3">
              <span className="text-[#ff6b9d] font-bold">•</span>
              <span>Nunca compartilhe sua senha com ninguém</span>
            </div>
            <div className="flex items-start gap-3">
              <span className="text-[#ff6b9d] font-bold">•</span>
              <span>Use senhas únicas para cada conta</span>
            </div>
            <div className="flex items-start gap-3">
              <span className="text-[#ff6b9d] font-bold">•</span>
              <span>Considere usar um gerenciador de senhas</span>
            </div>
          </div>
        </div>

        {/* Link para voltar ao login */}
        <div className="text-center mt-8">
          <Link
            to="/login"
            className="inline-flex items-center gap-2 text-[#ff6b9d] hover:text-[#ffd700] transition-colors font-bold"
          >
            <ArrowLeft className="w-4 h-4" />
            Voltar para o Login
          </Link>
        </div>

        {/* Footer com versão */}
        <div className="text-center mt-6 text-xs text-[#8b7fa8]">
          CineQuest v2.1.0 - Beta | 🎮 Gamifique sua paixão por filmes! 🎬
        </div>
      </div>
    </div>
  );
}