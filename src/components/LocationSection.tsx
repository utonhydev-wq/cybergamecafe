import { MapPin, CreditCard, Clock, Instagram, MessageSquare, ExternalLink } from 'lucide-react';

const MAPS_URL = "https://maps.app.goo.gl/yYKi4iMTdnWrUbfp9";
const INSTAGRAM_URL = "https://www.instagram.com/cybergamecafe/";
const WHATSAPP_LINK = "https://wa.me/5581994960826?text=" + encodeURIComponent("Olá! Gostaria de consultar os horários de funcionamento e formas de pagamento na Cyber Game Café.");

export function LocationSection() {
  return (
    <section id="localizacao" className="py-24 bg-[#09090F] relative overflow-hidden">
      <div className="absolute top-1/3 right-0 w-96 h-96 bg-[#FF1F8F]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#12121D] border border-white/10 text-xs font-semibold text-[#38BDF8] mb-4">
            ONDE ESTAMOS E FACILIDADES
          </div>
          <h2 className="font-heading text-3xl sm:text-5xl font-bold text-white tracking-tight mb-4">
            Localização e <span className="text-[#FF1F8F]">Informações Úteis</span>
          </h2>
          <p className="text-[#B8BDD0] text-base sm:text-lg">
            Venha nos visitar em Jaboatão dos Guararapes (PE). Confira os detalhes abaixo:
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          
          {/* Card 1: Location */}
          <div className="bg-[#12121D] border border-white/10 rounded-3xl p-8 shadow-xl flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-[#09090F] border border-white/15 flex items-center justify-center text-[#38BDF8] mb-6 shadow-inner">
                <MapPin className="w-6 h-6" />
              </div>
              <h3 className="font-heading font-bold text-xl text-white mb-2">
                Jaboatão dos Guararapes (PE)
              </h3>
              <p className="text-[#B8BDD0] text-sm mb-6 leading-relaxed">
                Nossa game house está situada em Jaboatão dos Guararapes. Clique abaixo para abrir a rota exata no Google Maps.
              </p>
            </div>

            <a
              href={MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 w-full py-3.5 rounded-xl bg-[#09090F] border border-white/15 text-white font-semibold text-sm hover:border-[#38BDF8] transition-colors"
            >
              <span>Abrir no Google Maps</span>
              <ExternalLink className="w-4 h-4 text-[#38BDF8]" />
            </a>
          </div>

          {/* Card 2: Schedule */}
          <div className="bg-[#12121D] border border-white/10 rounded-3xl p-8 shadow-xl flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-[#09090F] border border-white/15 flex items-center justify-center text-[#FF1F8F] mb-6 shadow-inner">
                <Clock className="w-6 h-6" />
              </div>
              <h3 className="font-heading font-bold text-xl text-white mb-2">
                Horário de Funcionamento
              </h3>
              <p className="text-[#B8BDD0] text-sm mb-6 leading-relaxed">
                Consulte o horário de atendimento atualizado e disponibilidade de vagas diretamente pelo nosso WhatsApp.
              </p>
            </div>

            <a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 w-full py-3.5 rounded-xl bg-gradient-to-r from-[#FF1F8F] to-[#E0157C] text-white font-semibold text-sm shadow-md shadow-[#FF1F8F]/20 hover:scale-[1.01] transition-all"
            >
              <MessageSquare className="w-4 h-4" />
              <span>Consulte o horário pelo WhatsApp</span>
            </a>
          </div>

          {/* Card 3: Payments */}
          <div className="bg-[#12121D] border border-white/10 rounded-3xl p-8 shadow-xl flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-[#09090F] border border-white/15 flex items-center justify-center text-[#38BDF8] mb-6 shadow-inner">
                <CreditCard className="w-6 h-6" />
              </div>
              <h3 className="font-heading font-bold text-xl text-white mb-2">
                Formas de Pagamento
              </h3>
              <p className="text-[#B8BDD0] text-sm mb-6 leading-relaxed">
                <strong className="text-white font-semibold">Aceitamos todas as formas de pagamento</strong> para sua total comodidade (Pix, cartões e dinheiro).
              </p>
            </div>

            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 w-full py-3.5 rounded-xl bg-[#09090F] border border-white/15 text-white font-semibold text-sm hover:border-[#FF1F8F] transition-colors"
            >
              <Instagram className="w-4 h-4 text-[#FF1F8F]" />
              <span>Ver @cybergamecafe</span>
            </a>
          </div>

        </div>

      </div>
    </section>
  );
}
