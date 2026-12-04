import { useState, useEffect } from 'react';
import { Menu, X, MessageSquare, Instagram, MapPin, Gamepad2, Trophy, HelpCircle } from 'lucide-react';

const LOGO_URL = "/assets/aistudio/Gemini_Generated_Image_ogqmm5ogqmm5ogqm_e011a352.jpg";
const WHATSAPP_LINK = "https://wa.me/5581994960826?text=" + encodeURIComponent("Olá! Vim pelo site oficial e gostaria de saber mais informações sobre a Cyber Game Café.");

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled ? 'bg-[#09090F]/90 backdrop-blur-md border-b border-white/10 py-3 shadow-xl' : 'bg-transparent py-5'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Logo & Brand */}
        <a href="#" className="flex items-center gap-3 group focus:outline-none focus:ring-2 focus:ring-[#FF1F8F] rounded-lg p-1">
          <div className="relative w-10 h-10 rounded-xl overflow-hidden border border-white/20 shadow-md group-hover:border-[#FF1F8F] transition-colors">
            <img 
              src={LOGO_URL} 
              alt="Cyber Game Café Logo" 
              className="w-full h-full object-cover"
            />
          </div>
          <div className="flex flex-col">
            <span className="font-heading font-bold text-lg text-white tracking-wide group-hover:text-[#FF1F8F] transition-colors">
              Cyber Game Café
            </span>
            <span className="text-xs font-medium text-[#38BDF8] tracking-widest uppercase">
              Up Level
            </span>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          <a href="#experiencia" className="text-sm font-medium text-[#B8BDD0] hover:text-white transition-colors">
            Experiência
          </a>
          <a href="#jogos" className="text-sm font-medium text-[#B8BDD0] hover:text-white transition-colors flex items-center gap-1.5">
            <Gamepad2 className="w-4 h-4 text-[#38BDF8]" /> Jogos
          </a>
          <a href="#campeonatos" className="text-sm font-medium text-[#B8BDD0] hover:text-white transition-colors flex items-center gap-1.5">
            <Trophy className="w-4 h-4 text-[#FF1F8F]" /> Campeonatos
          </a>
          <a href="#localizacao" className="text-sm font-medium text-[#B8BDD0] hover:text-white transition-colors flex items-center gap-1.5">
            <MapPin className="w-4 h-4 text-[#38BDF8]" /> Localização
          </a>
          <a href="#duvidas" className="text-sm font-medium text-[#B8BDD0] hover:text-white transition-colors flex items-center gap-1.5">
            <HelpCircle className="w-4 h-4 text-[#B8BDD0]" /> Dúvidas
          </a>
        </nav>

        {/* Actions */}
        <div className="hidden md:flex items-center gap-4">
          <a 
            href="https://www.instagram.com/cybergamecafe/" 
            target="_blank" 
            rel="noopener noreferrer"
            aria-label="Instagram da Cyber Game Café"
            className="w-10 h-10 rounded-xl bg-[#12121D] border border-white/10 flex items-center justify-center text-[#B8BDD0] hover:text-[#FF1F8F] hover:border-[#FF1F8F]/40 transition-all"
          >
            <Instagram className="w-5 h-5" />
          </a>
          <a 
            href={WHATSAPP_LINK}
            target="_blank" 
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#FF1F8F] to-[#E0157C] text-white font-semibold text-sm shadow-lg shadow-[#FF1F8F]/20 hover:shadow-[#FF1F8F]/40 hover:scale-[1.02] active:scale-[0.98] transition-all"
          >
            <MessageSquare className="w-4 h-4" />
            <span>Chamar no WhatsApp</span>
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label={mobileMenuOpen ? "Fechar menu" : "Abrir menu"}
          className="md:hidden p-2.5 rounded-xl bg-[#12121D] border border-white/10 text-white hover:border-[#FF1F8F] transition-colors focus:outline-none focus:ring-2 focus:ring-[#FF1F8F]"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="absolute top-full left-0 right-0 bg-[#09090F]/95 backdrop-blur-xl border-b border-white/10 px-6 py-8 flex flex-col gap-6 md:hidden shadow-2xl animate-fadeIn">
          <nav className="flex flex-col gap-4">
            <a 
              href="#experiencia" 
              onClick={() => setMobileMenuOpen(false)}
              className="text-lg font-medium text-white py-2 border-b border-white/5 flex items-center justify-between"
            >
              <span>Experiência</span>
              <span className="text-xs text-[#38BDF8]">Conheça</span>
            </a>
            <a 
              href="#jogos" 
              onClick={() => setMobileMenuOpen(false)}
              className="text-lg font-medium text-white py-2 border-b border-white/5 flex items-center justify-between"
            >
              <span className="flex items-center gap-2"><Gamepad2 className="w-5 h-5 text-[#38BDF8]" /> Jogos e Estações</span>
            </a>
            <a 
              href="#campeonatos" 
              onClick={() => setMobileMenuOpen(false)}
              className="text-lg font-medium text-white py-2 border-b border-white/5 flex items-center justify-between"
            >
              <span className="flex items-center gap-2"><Trophy className="w-5 h-5 text-[#FF1F8F]" /> Campeonatos</span>
            </a>
            <a 
              href="#localizacao" 
              onClick={() => setMobileMenuOpen(false)}
              className="text-lg font-medium text-white py-2 border-b border-white/5 flex items-center justify-between"
            >
              <span className="flex items-center gap-2"><MapPin className="w-5 h-5 text-[#38BDF8]" /> Localização</span>
            </a>
            <a 
              href="#duvidas" 
              onClick={() => setMobileMenuOpen(false)}
              className="text-lg font-medium text-white py-2 border-b border-white/5 flex items-center justify-between"
            >
              <span className="flex items-center gap-2"><HelpCircle className="w-5 h-5 text-[#B8BDD0]" /> Dúvidas Frequentes</span>
            </a>
          </nav>

          <div className="flex flex-col gap-3 pt-2">
            <a 
              href={WHATSAPP_LINK}
              target="_blank" 
              rel="noopener noreferrer"
              className="w-full py-3.5 rounded-xl bg-gradient-to-r from-[#FF1F8F] to-[#E0157C] text-white font-semibold flex items-center justify-center gap-2 shadow-lg shadow-[#FF1F8F]/30"
            >
              <MessageSquare className="w-5 h-5" />
              <span>Falar no WhatsApp (81) 99496-0826</span>
            </a>
            <a 
              href="https://www.instagram.com/cybergamecafe/"
              target="_blank" 
              rel="noopener noreferrer"
              className="w-full py-3 rounded-xl bg-[#12121D] border border-white/10 text-white font-medium flex items-center justify-center gap-2"
            >
              <Instagram className="w-5 h-5 text-[#FF1F8F]" />
              <span>Seguir @cybergamecafe</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
