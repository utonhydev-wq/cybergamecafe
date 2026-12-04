import { useState } from 'react';
import { ChevronDown, HelpCircle, MessageSquare } from 'lucide-react';

interface FaqItem {
  question: string;
  answer: string;
}

const FAQ_DATA: FaqItem[] = [
  {
    question: "Quais são as formas de pagamento aceitas?",
    answer: "Aceitamos todas as formas de pagamento, incluindo Pix, cartões de crédito e débito, e dinheiro em espécie."
  },
  {
    question: "Como posso consultar os horários de funcionamento?",
    answer: "Como os horários podem variar ou ter eventos especiais, recomendamos consultar a disponibilidade e o horário exato diretamente pelo nosso WhatsApp oficial."
  },
  {
    question: "Onde fica localizada a Cyber Game Café?",
    answer: "Estamos localizados em Jaboatão dos Guararapes (PE). Você pode abrir a rota exata diretamente no Google Maps clicando em nossos links de localização."
  },
  {
    question: "Posso reservar estações para o meu squad / grupo?",
    answer: "Sim! Recomendamos entrar em contato com antecedência pelo WhatsApp para garantir estações juntas para você e seus amigos jogarem em equipe."
  },
  {
    question: "Como participar dos campeonatos?",
    answer: "Divulgamos todas as informações de campeonatos e inscrições em nosso perfil do Instagram (@cybergamecafe) e também via WhatsApp."
  }
];

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFaq = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="duvidas" className="py-24 bg-[#0D0D15] relative overflow-hidden">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#12121D] border border-white/10 text-xs font-semibold text-[#38BDF8] mb-4">
            <HelpCircle className="w-3.5 h-3.5" />
            <span>PERGUNTAS FREQUENTES</span>
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-white tracking-tight mb-4">
            Dúvidas Frequentes
          </h2>
          <p className="text-[#B8BDD0] text-base">
            Tudo o que você precisa saber antes de vir jogar na Cyber Game Café.
          </p>
        </div>

        {/* Accordion list */}
        <div className="space-y-4">
          {FAQ_DATA.map((item, index) => {
            const isOpen = openIndex === index;
            return (
              <div 
                key={index}
                className="bg-[#12121D] border border-white/10 rounded-2xl overflow-hidden transition-all"
              >
                <button
                  onClick={() => toggleFaq(index)}
                  aria-expanded={isOpen}
                  className="w-full px-6 py-5 text-left font-heading font-semibold text-white flex items-center justify-between gap-4 hover:bg-[#1A1A2E]/50 transition-colors focus:outline-none focus:ring-2 focus:ring-[#FF1F8F] focus:ring-inset"
                >
                  <span className="text-base sm:text-lg">{item.question}</span>
                  <ChevronDown className={`w-5 h-5 text-[#38BDF8] transition-transform duration-300 shrink-0 ${isOpen ? 'rotate-180 text-[#FF1F8F]' : ''}`} />
                </button>

                {isOpen && (
                  <div className="px-6 pb-6 text-[#B8BDD0] text-sm sm:text-base leading-relaxed border-t border-white/5 pt-4">
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Extra contact box */}
        <div className="mt-12 p-6 rounded-2xl bg-[#12121D] border border-white/10 text-center flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-left">
            <h3 className="font-heading font-bold text-white text-base">Ficou com alguma outra dúvida?</h3>
            <p className="text-xs text-[#B8BDD0] mt-0.5">Nossa equipe responde rapidinho no WhatsApp.</p>
          </div>
          <a
            href="https://wa.me/5581994960826?text=Olá! Tenho uma dúvida sobre a Cyber Game Café."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-[#FF1F8F] to-[#E0157C] text-white font-semibold text-sm shadow-md shadow-[#FF1F8F]/20 hover:scale-[1.02] transition-all shrink-0"
          >
            <MessageSquare className="w-4 h-4" />
            <span>Falar no WhatsApp</span>
          </a>
        </div>

      </div>
    </section>
  );
}
