import { MessageSquare } from 'lucide-react';

const WHATSAPP_LINK = "https://wa.me/5581994960826?text=" + encodeURIComponent("Olá! Vim pelo site da Cyber Game Café e gostaria de tirar dúvidas.");

export function FloatingWhatsApp() {
  return (
    <aside aria-label="Atendimento rápido via WhatsApp" className="fixed bottom-6 right-6 z-40">
      <a
        href={WHATSAPP_LINK}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Falar no WhatsApp (81) 99496-0826"
        className="group relative flex items-center justify-center w-14 h-14 rounded-full bg-gradient-to-r from-[#25D366] to-[#128C7E] text-white shadow-2xl shadow-emerald-500/40 hover:scale-110 active:scale-95 transition-all duration-300 focus:outline-none focus:ring-4 focus:ring-emerald-500/50"
      >
        <MessageSquare className="w-7 h-7 fill-white text-emerald-600" />
        
        {/* Tooltip on hover */}
        <span className="absolute right-full mr-3 px-3.5 py-1.5 bg-[#12121D] border border-white/15 text-white text-xs font-semibold rounded-xl shadow-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none whitespace-nowrap">
          Fale no WhatsApp!
        </span>
      </a>
    </aside>
  );
}
