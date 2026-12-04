import { useState } from 'react';
import { MessageSquare, Users, Clock, Calendar, CheckCircle2 } from 'lucide-react';

const WHATSAPP_BASE = "https://wa.me/5581994960826?text=";

export function WhatsAppBuilder() {
  const [reason, setReason] = useState<string>('Reservar para grupo/squad');
  const [period, setPeriod] = useState<string>('Tarde');
  const [players, setPlayers] = useState<string>('Squad (3 a 5 jogadores)');

  const reasonsList = [
    'Jogar hoje / Solo',
    'Reservar para grupo/squad',
    'Informações sobre campeonatos',
    'Consultar horários e valores'
  ];

  const periodsList = ['Manhã', 'Tarde', 'Noite', 'Flexível'];

  const playersList = [
    '1 jogador (Solo)',
    '2 jogadores (Duo)',
    'Squad (3 a 5 jogadores)',
    'Grupo grande (6+ jogadores)'
  ];

  const constructedMessage = `Olá! Gostaria de atendimento na Cyber Game Café.
• Motivo: ${reason}
• Período: ${period}
• Quantidade: ${players}

Podem me confirmar a disponibilidade?`;

  const finalWhatsappUrl = WHATSAPP_BASE + encodeURIComponent(constructedMessage);

  return (
    <section className="py-24 bg-[#0D0D15] relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,_var(--tw-gradient-stops))] from-[#12121D] via-transparent to-transparent pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#12121D] border border-white/10 text-xs font-semibold text-[#38BDF8] mb-4">
            ATENDIMENTO RÁPIDO
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-white tracking-tight mb-4">
            Monte sua visita e <span className="text-[#FF1F8F]">chame no WhatsApp</span>
          </h2>
          <p className="text-[#B8BDD0] text-base">
            Selecione abaixo o que você precisa e gere sua mensagem instantaneamente para falar direto com nossa equipe.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Builder Options Column */}
          <div className="lg:col-span-7 bg-[#12121D] border border-white/10 rounded-3xl p-6 sm:p-8 shadow-xl">
            
            {/* Step 1: Reason */}
            <div className="mb-6">
              <label className="block text-sm font-semibold text-white mb-3 flex items-center gap-2">
                <Calendar className="w-4 h-4 text-[#38BDF8]" />
                <span>1. Motivo do Contato</span>
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {reasonsList.map((item) => (
                  <button
                    key={item}
                    onClick={() => setReason(item)}
                    className={`px-4 py-3 rounded-xl text-left text-sm font-medium transition-all ${
                      reason === item 
                        ? 'bg-[#FF1F8F] text-white shadow-md shadow-[#FF1F8F]/20' 
                        : 'bg-[#09090F] border border-white/10 text-[#B8BDD0] hover:text-white hover:border-white/20'
                    }`}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>

            {/* Step 2: Period */}
            <div className="mb-6">
              <label className="block text-sm font-semibold text-white mb-3 flex items-center gap-2">
                <Clock className="w-4 h-4 text-[#38BDF8]" />
                <span>2. Período Desejado</span>
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {periodsList.map((p) => (
                  <button
                    key={p}
                    onClick={() => setPeriod(p)}
                    className={`px-3 py-2.5 rounded-xl text-center text-sm font-medium transition-all ${
                      period === p 
                        ? 'bg-[#38BDF8] text-[#09090F] font-bold shadow-md shadow-[#38BDF8]/20' 
                        : 'bg-[#09090F] border border-white/10 text-[#B8BDD0] hover:text-white hover:border-white/20'
                    }`}
                  >
                    {p}
                  </button>
                ))}
              </div>
            </div>

            {/* Step 3: Players */}
            <div>
              <label className="block text-sm font-semibold text-white mb-3 flex items-center gap-2">
                <Users className="w-4 h-4 text-[#38BDF8]" />
                <span>3. Quantidade de Pessoas</span>
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {playersList.map((pl) => (
                  <button
                    key={pl}
                    onClick={() => setPlayers(pl)}
                    className={`px-4 py-3 rounded-xl text-left text-sm font-medium transition-all ${
                      players === pl 
                        ? 'bg-[#FF1F8F] text-white shadow-md shadow-[#FF1F8F]/20' 
                        : 'bg-[#09090F] border border-white/10 text-[#B8BDD0] hover:text-white hover:border-white/20'
                    }`}
                  >
                    {pl}
                  </button>
                ))}
              </div>
            </div>

          </div>

          {/* Preview & Action Column */}
          <div className="lg:col-span-5 bg-[#12121D] border border-white/10 rounded-3xl p-6 sm:p-8 shadow-xl flex flex-col justify-between">
            <div>
              <h3 className="text-sm font-bold uppercase tracking-wider text-[#38BDF8] mb-4 flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4" />
                <span>Prévia da Mensagem</span>
              </h3>

              <div className="p-4 rounded-2xl bg-[#09090F] border border-white/10 text-[#B8BDD0] text-sm font-mono whitespace-pre-line mb-8 shadow-inner">
                {constructedMessage}
              </div>
            </div>

            <div className="space-y-4">
              <a
                href={finalWhatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-4 rounded-xl bg-gradient-to-r from-[#FF1F8F] to-[#D91375] text-white font-bold text-base flex items-center justify-center gap-2 shadow-xl shadow-[#FF1F8F]/25 hover:shadow-[#FF1F8F]/40 hover:scale-[1.01] active:scale-[0.99] transition-all"
              >
                <MessageSquare className="w-5 h-5" />
                <span>Abrir conversa no WhatsApp</span>
              </a>

              <p className="text-center text-xs text-[#B8BDD0]">
                Número oficial: <strong className="text-white">(81) 99496-0826</strong>
              </p>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
