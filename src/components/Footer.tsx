import { Instagram, MessageSquare, MapPin, Gamepad2 } from 'lucide-react';

const LOGO_URL = "/assets/aistudio/Gemini_Generated_Image_ogqmm5ogqmm5ogqm_e011a352.jpg";
const WHATSAPP_LINK = "https://wa.me/5581994960826?text=" + encodeURIComponent("Olá! Vim pelo site da Cyber Game Café e gostaria de tirar dúvidas.");
const INSTAGRAM_LINK = "https://www.instagram.com/cybergamecafe/";
const MAPS_URL = "https://maps.app.goo.gl/yYKi4iMTdnWrUbfp9";

export function Footer() {
  return (
    <footer className="bg-[#050508] border-t border-white/10 pt-16 pb-12 text-[#B8BDD0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-12 border-b border-white/10">
          
          {/* Brand Col */}
          <div className="md:col-span-5 flex flex-col items-start">
            <a href="#" className="flex items-center gap-3 mb-4 group">
              <div className="w-10 h-10 rounded-xl overflow-hidden border border-white/20">
                <img src={LOGO_URL} alt="Cyber Game Café Logo" className="w-full h-full object-cover" />
              </div>
              <div>
                <span className="font-heading font-bold text-lg text-white group-hover:text-[#FF1F8F] transition-colors">
                  Cyber Game Café
                </span>
                <span className="block text-xs font-semibold text-[#38BDF8] uppercase tracking-widest">
                  Up Level
                </span>
              </div>
            </a>
            
            <p className="text-sm text-[#B8BDD0] mb-6 max-w-sm leading-relaxed">
              Aqui a gente se diverte. Estações de alta performance, campeonatos e o melhor ambiente gamer em Jaboatão dos Guararapes (PE).
            </p>

            <div className="flex items-center gap-3">
              <a 
                href={INSTAGRAM_LINK}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-10 h-10 rounded-xl bg-[#12121D] border border-white/10 flex items-center justify-center text-white hover:text-[#FF1F8F] hover:border-[#FF1F8F]/40 transition-all"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a 
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="w-10 h-10 rounded-xl bg-[#12121D] border border-white/10 flex items-center justify-center text-white hover:text-[#38BDF8] hover:border-[#38BDF8]/40 transition-all"
              >
                <MessageSquare className="w-5 h-5" />
              </a>
              <a 
                href={MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Google Maps"
                className="w-10 h-10 rounded-xl bg-[#12121D] border border-white/10 flex items-center justify-center text-white hover:text-[#38BDF8] hover:border-[#38BDF8]/40 transition-all"
              >
                <MapPin className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Nav Links */}
          <div className="md:col-span-3 flex flex-col">
            <h4 className="font-heading font-bold text-white text-base mb-4">Navegação</h4>
            <ul className="space-y-3 text-sm">
              <li><a href="#experiencia" className="hover:text-white transition-colors">Experiência</a></li>
              <li><a href="#jogos" className="hover:text-white transition-colors">Jogos e Estações</a></li>
              <li><a href="#campeonatos" className="hover:text-white transition-colors">Campeonatos</a></li>
              <li><a href="#localizacao" className="hover:text-white transition-colors">Localização e Pagamento</a></li>
              <li><a href="#duvidas" className="hover:text-white transition-colors">Dúvidas Frequentes</a></li>
            </ul>
          </div>

          {/* Contact & Hours */}
          <div className="md:col-span-4 flex flex-col">
            <h4 className="font-heading font-bold text-white text-base mb-4">Contato & Endereço</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#38BDF8] shrink-0 mt-1" />
                <span>Jaboatão dos Guararapes, PE</span>
              </li>
              <li className="flex items-center gap-2.5">
                <MessageSquare className="w-4 h-4 text-[#FF1F8F] shrink-0" />
                <span>WhatsApp: (81) 99496-0826</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Gamepad2 className="w-4 h-4 text-[#38BDF8] shrink-0" />
                <span>Aceitamos todas as formas de pagamento</span>
              </li>
            </ul>
            <div className="mt-6">
              <a
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 w-full py-3 rounded-xl bg-[#12121D] border border-white/10 text-white font-semibold text-xs hover:border-[#FF1F8F] transition-colors"
              >
                <span>Consulte horários pelo WhatsApp</span>
              </a>
            </div>
          </div>

        </div>

        {/* Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-[#B8BDD0]/60 gap-4">
          <p>© {new Date().getFullYear()} Cyber Game Café (Up Level). Todos os direitos reservados.</p>
          <div className="flex items-center gap-6">
            <a href="https://www.instagram.com/cybergamecafe/" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
              Instagram @cybergamecafe
            </a>
            <a href={MAPS_URL} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
              Google Maps
            </a>
          </div>
        </div>

      </div>
    </footer>
  );
}
