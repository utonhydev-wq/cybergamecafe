import { Trophy, Instagram, MessageSquare, Sparkles, Users } from 'lucide-react';

const WHATSAPP_LINK = "https://wa.me/5581994960826?text=" + encodeURIComponent("Olá! Gostaria de saber mais sobre os campeonatos e inscrições na Cyber Game Café.");
const INSTAGRAM_LINK = "https://www.instagram.com/cybergamecafe/";

export function TournamentsSection() {
  return (
    <section id="campeonatos" className="py-24 bg-[#09090F] relative overflow-hidden">
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-[#38BDF8]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="bg-gradient-to-r from-[#12121D] to-[#1A1A2E] border border-white/15 rounded-3xl p-8 sm:p-14 shadow-2xl relative overflow-hidden">
          
          {/* Decorative badge */}
          <div className="absolute -right-10 -top-10 w-48 h-48 bg-[#FF1F8F]/10 rounded-full blur-2xl pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            
            <div className="lg:col-span-7 flex flex-col items-start">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#09090F] border border-[#FF1F8F]/30 text-xs font-semibold text-[#FF1F8F] mb-6">
                <Trophy className="w-4 h-4 text-[#FF1F8F]" />
                <span>COMPETIÇÕES E EVENTOS</span>
              </div>

              <h2 className="font-heading text-3xl sm:text-5xl font-bold text-white tracking-tight mb-6">
                Mostre sua habilidade nos <span className="text-[#38BDF8]">Campeonatos</span> da casa!
              </h2>

              <p className="text-[#B8BDD0] text-base sm:text-lg mb-8 leading-relaxed">
                A Cyber Game Café promove torneios eletrizantes para reunir a comunidade gamer de Jaboatão dos Guararapes. Entre no campeonato, dispute premiações e prove que seu squad é o melhor.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full mb-8">
                <div className="p-4 rounded-2xl bg-[#09090F] border border-white/10 flex items-start gap-3">
                  <div className="p-2.5 rounded-xl bg-[#12121D] text-[#38BDF8] shrink-0">
                    <Sparkles className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-white font-bold text-sm mb-1">Edições Especiais</h3>
                    <p className="text-xs text-[#B8BDD0]">Campeonatos presenciais de FPS, LoL e muito mais.</p>
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-[#09090F] border border-white/10 flex items-start gap-3">
                  <div className="p-2.5 rounded-xl bg-[#12121D] text-[#FF1F8F] shrink-0">
                    <Users className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-white font-bold text-sm mb-1">Inscrições Abertas</h3>
                    <p className="text-xs text-[#B8BDD0]">Fique ligado nas datas divulgadas no Instagram.</p>
                  </div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full sm:w-auto">
                <a 
                  href={WHATSAPP_LINK}
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-gradient-to-r from-[#FF1F8F] to-[#E0157C] text-white font-semibold text-sm shadow-lg shadow-[#FF1F8F]/20 hover:scale-[1.02] active:scale-[0.98] transition-all"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>Participar de Campeonatos</span>
                </a>

                <a 
                  href={INSTAGRAM_LINK}
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-[#09090F] border border-white/15 text-white font-semibold text-sm hover:bg-[#1A1A2E] hover:border-[#38BDF8]/40 transition-all"
                >
                  <Instagram className="w-4 h-4 text-[#38BDF8]" />
                  <span>Ver novidades no Instagram</span>
                </a>
              </div>

            </div>

            {/* Right card visual */}
            <div className="lg:col-span-5 bg-[#09090F] border border-white/15 rounded-2xl p-8 flex flex-col items-center text-center shadow-xl relative">
              <div className="w-16 h-16 rounded-3xl bg-gradient-to-tr from-[#FF1F8F]/20 to-[#38BDF8]/20 border border-white/20 flex items-center justify-center text-[#FF1F8F] mb-6 shadow-lg">
                <Trophy className="w-8 h-8" />
              </div>

              <span className="text-xs font-bold text-[#38BDF8] uppercase tracking-wider mb-2">
                @cybergamecafe
              </span>
              <h3 className="font-heading text-xl font-bold text-white mb-3">
                Acompanhe o Calendário
              </h3>
              <p className="text-[#B8BDD0] text-sm mb-8">
                Siga nosso perfil oficial para não perder prazos de inscrição, chaves de torneio e fotos dos vencedores.
              </p>

              <a
                href={INSTAGRAM_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3.5 rounded-xl bg-[#12121D] border border-white/15 text-white font-semibold text-sm hover:border-[#FF1F8F] transition-colors flex items-center justify-center gap-2"
              >
                <Instagram className="w-4 h-4 text-[#FF1F8F]" />
                <span>Acessar Instagram Oficial</span>
              </a>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
