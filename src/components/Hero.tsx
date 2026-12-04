import { MessageSquare, Shield, Zap, Users, ChevronRight, Gamepad2 } from 'lucide-react';

const LOGO_URL = "/assets/aistudio/Gemini_Generated_Image_ogqmm5ogqmm5ogqm_e011a352.jpg";
const WHATSAPP_LINK = "https://wa.me/5581994960826?text=" + encodeURIComponent("Olá! Quero garantir meu lugar na Cyber Game Café. Como faço para reservar?");

export function Hero() {
  return (
    <section className="relative pt-32 pb-20 md:pt-40 md:pb-32 overflow-hidden bg-[#09090F]">
      {/* Background ambient lighting */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#FF1F8F]/10 blur-[140px] rounded-full pointer-events-none" />
      <div className="absolute top-1/3 right-10 w-[400px] h-[400px] bg-[#38BDF8]/10 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Text Content */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#12121D] border border-[#FF1F8F]/30 text-xs font-semibold text-[#FF1F8F] mb-6 shadow-sm">
              <span className="w-2 h-2 rounded-full bg-[#FF1F8F] animate-pulse" />
              GAME HOUSE EM JABOATÃO DOS GUARARAPES (PE)
            </div>

            {/* Main Title */}
            <h1 className="font-heading text-4xl sm:text-6xl lg:text-7xl font-extrabold text-white tracking-tight leading-[1.1] mb-6">
              Vem jogar! <br />
              <span className="bg-gradient-to-r from-[#FF1F8F] via-[#F43F5E] to-[#38BDF8] bg-clip-text text-transparent">
                Aqui a gente se diverte.
              </span>
            </h1>

            {/* Subtitle */}
            <p className="text-lg sm:text-xl text-[#B8BDD0] font-normal leading-relaxed mb-8 max-w-2xl">
              Estações de alta performance prontas para você jogar solo, fechar squad com os amigos ou disputar campeonatos. Venha para a <strong className="text-white font-semibold">Cyber Game Café (Up Level)</strong>.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full sm:w-auto">
              <a 
                href={WHATSAPP_LINK}
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-3 px-8 py-4 rounded-2xl bg-gradient-to-r from-[#FF1F8F] to-[#D91375] text-white font-bold text-base shadow-xl shadow-[#FF1F8F]/25 hover:shadow-[#FF1F8F]/45 hover:scale-[1.02] active:scale-[0.98] transition-all"
              >
                <MessageSquare className="w-5 h-5" />
                <span>Garantir meu lugar / WhatsApp</span>
                <ChevronRight className="w-4 h-4" />
              </a>

              <a 
                href="#jogos"
                className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-2xl bg-[#12121D] border border-white/15 text-white font-semibold text-base hover:bg-[#1A1A2E] hover:border-[#38BDF8]/40 transition-all"
              >
                <Gamepad2 className="w-5 h-5 text-[#38BDF8]" />
                <span>Explorar Jogos</span>
              </a>
            </div>

            {/* Quick trust metrics */}
            <div className="grid grid-cols-3 gap-6 mt-14 pt-8 border-t border-white/10 w-full">
              <div className="flex flex-col">
                <div className="flex items-center gap-1.5 text-white font-heading font-bold text-xl sm:text-2xl">
                  <Zap className="w-5 h-5 text-[#38BDF8]" />
                  <span>Alta</span>
                </div>
                <span className="text-xs text-[#B8BDD0] mt-1">Performance & FPS</span>
              </div>
              <div className="flex flex-col">
                <div className="flex items-center gap-1.5 text-white font-heading font-bold text-xl sm:text-2xl">
                  <Users className="w-5 h-5 text-[#FF1F8F]" />
                  <span>Squad</span>
                </div>
                <span className="text-xs text-[#B8BDD0] mt-1">Espaço para grupos</span>
              </div>
              <div className="flex flex-col">
                <div className="flex items-center gap-1.5 text-white font-heading font-bold text-xl sm:text-2xl">
                  <Shield className="w-5 h-5 text-[#38BDF8]" />
                  <span>Setup</span>
                </div>
                <span className="text-xs text-[#B8BDD0] mt-1">Monitores e RGB</span>
              </div>
            </div>

          </div>

          {/* Right Logo Showcase Frame */}
          <div className="lg:col-span-5 relative flex justify-center">
            <div className="absolute inset-0 bg-gradient-to-tr from-[#FF1F8F]/20 to-[#38BDF8]/20 rounded-3xl blur-2xl -z-10" />
            
            <div className="w-full max-w-md p-6 rounded-3xl bg-[#12121D]/90 border border-white/10 shadow-2xl backdrop-blur-xl relative">
              
              {/* Floating Up Level Badge */}
              <div className="absolute -top-4 -right-4 bg-gradient-to-r from-[#FF1F8F] to-[#38BDF8] p-0.5 rounded-2xl shadow-lg">
                <div className="bg-[#09090F] px-4 py-2 rounded-2xl">
                  <span className="font-heading font-bold text-xs text-white uppercase tracking-wider">Up Level</span>
                </div>
              </div>

              {/* Official Logo Display */}
              <div className="relative aspect-square rounded-2xl overflow-hidden border border-white/15 shadow-inner mb-6 group">
                <img 
                  src={LOGO_URL} 
                  alt="Logo Oficial Cyber Game Café" 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#09090F]/80 via-transparent to-transparent flex items-end p-6">
                  <div>
                    <span className="text-xs font-semibold text-[#38BDF8] uppercase tracking-wider">Game House Oficial</span>
                    <h3 className="font-heading text-xl font-bold text-white">Cyber Game Café</h3>
                  </div>
                </div>
              </div>

              {/* Status info bar */}
              <div className="p-4 rounded-xl bg-[#09090F] border border-white/10 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 rounded-full bg-emerald-500 animate-ping" />
                  <span className="text-sm font-medium text-white">Estações prontas hoje</span>
                </div>
                <a 
                  href={WHATSAPP_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-bold text-[#FF1F8F] hover:underline"
                >
                  Consultar horários →
                </a>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
