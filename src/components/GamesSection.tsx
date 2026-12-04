import { useState } from 'react';
import { Gamepad2, Crosshair, Zap, Shield, MessageSquare, Flame } from 'lucide-react';

interface GameCategory {
  id: string;
  title: string;
  subtitle: string;
  icon: typeof Crosshair;
  description: string;
  featuredGames: string[];
  setupHighlights: string[];
  whatsappMsg: string;
}

const CATEGORIES: GameCategory[] = [
  {
    id: 'fps',
    title: 'FPS & Competitivo',
    subtitle: 'Ação rápida e precisão milimétrica',
    icon: Crosshair,
    description: 'Para quem busca alta taxa de atualização, mira afiada e reflexos em dia. Domine o mapa e vença nos principais shooters da atualidade.',
    featuredGames: ['Call of Duty: Warzone', 'Counter-Strike 2', 'Valorant'],
    setupHighlights: ['Monitores gamer de alta frequência', 'Teclados mecânicos RGB de resposta rápida', 'Headsets imersivos com áudio espacial'],
    whatsappMsg: 'Olá! Gostaria de reservar uma estação para jogar FPS (Warzone/Valorant) na Cyber Game Café.'
  },
  {
    id: 'moba',
    title: 'MOBA & Estratégia',
    subtitle: 'Trabalho em equipe e tatica em tempo real',
    icon: Flame,
    description: 'Feche o squad, escolha sua rota e destrua a base inimiga em partidas eletrizantes com sua equipe.',
    featuredGames: ['League of Legends (LoL)', 'Dota 2', 'Teamfight Tactics'],
    setupHighlights: ['Mouses ergonômicos de alta precisão', 'Conexão de altíssima velocidade sem lag', 'Ambiente ideal para comunicação em squad'],
    whatsappMsg: 'Olá! Quero montar um squad para jogar League of Legends e estratégia na Cyber Game Café.'
  },
  {
    id: 'acao',
    title: 'Ação & Campanha',
    subtitle: 'Mundos imersivos e narrativas épicas',
    icon: Gamepad2,
    description: 'Mergulhe em universos cinematográficos de mundo aberto e viva aventuras inesquecíveis com gráficos impressionantes.',
    featuredGames: ['Batman: Arkham Knight', 'Grand Theft Auto V', 'Jogos de Aventura e Luta'],
    setupHighlights: ['Gráficos otimizados no talo', 'Áudio de alta fidelidade', 'Poltronas confortáveis para longas sessões'],
    whatsappMsg: 'Olá! Gostaria de saber sobre disponibilidade para jogar títulos de ação e campanha na Cyber Game Café.'
  }
];

export function GamesSection() {
  const [activeTab, setActiveTab] = useState<string>('fps');

  const currentCategory = CATEGORIES.find(c => c.id === activeTab) || CATEGORIES[0];
  const IconComponent = currentCategory.icon;

  return (
    <section id="jogos" className="py-24 bg-[#0D0D15] relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-[#1A1A2E]/50 via-transparent to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#12121D] border border-white/10 text-xs font-semibold text-[#38BDF8] mb-4">
            ESTAÇÕES DE ALTA PERFORMANCE
          </div>
          <h2 className="font-heading text-3xl sm:text-5xl font-bold text-white tracking-tight mb-4">
            Escolha seu jogo. <span className="text-[#FF1F8F]">Monte seu squad.</span>
          </h2>
          <p className="text-[#B8BDD0] text-base sm:text-lg">
            Nossas estações foram montadas para proporcionar o máximo de desempenho e diversão. Veja o que rola por aqui:
          </p>
        </div>

        {/* Tabs */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {CATEGORIES.map((cat) => {
            const TabIcon = cat.icon;
            const isActive = activeTab === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveTab(cat.id)}
                className={`flex items-center gap-2.5 px-6 py-3.5 rounded-2xl font-semibold text-sm transition-all duration-300 ${
                  isActive 
                    ? 'bg-gradient-to-r from-[#FF1F8F] to-[#E0157C] text-white shadow-lg shadow-[#FF1F8F]/25 scale-105' 
                    : 'bg-[#12121D] text-[#B8BDD0] hover:text-white border border-white/10 hover:border-white/20'
                }`}
              >
                <TabIcon className={`w-4 h-4 ${isActive ? 'text-white' : 'text-[#38BDF8]'}`} />
                <span>{cat.title}</span>
              </button>
            );
          })}
        </div>

        {/* Active Category Card Display */}
        <div className="bg-[#12121D] border border-white/10 rounded-3xl p-8 sm:p-12 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-[#FF1F8F]/5 rounded-full blur-3xl pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            
            <div className="lg:col-span-7 flex flex-col items-start">
              <div className="w-12 h-12 rounded-2xl bg-[#09090F] border border-white/15 flex items-center justify-center text-[#38BDF8] mb-6 shadow-inner">
                <IconComponent className="w-6 h-6" />
              </div>

              <span className="text-xs font-bold text-[#38BDF8] uppercase tracking-wider mb-2">
                {currentCategory.subtitle}
              </span>
              <h3 className="font-heading text-2xl sm:text-4xl font-bold text-white mb-4">
                {currentCategory.title}
              </h3>
              <p className="text-[#B8BDD0] text-base sm:text-lg mb-8 leading-relaxed">
                {currentCategory.description}
              </p>

              {/* Featured Games Chips */}
              <div className="mb-8 w-full">
                <h4 className="text-xs font-semibold uppercase tracking-wider text-[#B8BDD0] mb-3">
                  Principais Destaques:
                </h4>
                <div className="flex flex-wrap gap-2.5">
                  {currentCategory.featuredGames.map((game, idx) => (
                    <span 
                      key={idx}
                      className="px-4 py-2 rounded-xl bg-[#09090F] border border-white/10 text-white font-medium text-sm flex items-center gap-2"
                    >
                      <Zap className="w-3.5 h-3.5 text-[#FF1F8F]" />
                      {game}
                    </span>
                  ))}
                </div>
              </div>

              {/* WhatsApp CTA for this category */}
              <a
                href={`https://wa.me/5581994960826?text=${encodeURIComponent(currentCategory.whatsappMsg)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 px-7 py-4 rounded-xl bg-gradient-to-r from-[#FF1F8F] to-[#D91375] text-white font-semibold text-sm shadow-lg shadow-[#FF1F8F]/20 hover:scale-[1.02] active:scale-[0.98] transition-all"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Reservar para {currentCategory.title}</span>
              </a>

            </div>

            {/* Right Setup Box */}
            <div className="lg:col-span-5 bg-[#09090F] border border-white/10 rounded-2xl p-6 sm:p-8 flex flex-col justify-center">
              <h4 className="font-heading font-bold text-lg text-white mb-6 flex items-center gap-2">
                <Shield className="w-5 h-5 text-[#38BDF8]" />
                <span>O Setup da Casa</span>
              </h4>

              <ul className="space-y-4">
                {currentCategory.setupHighlights.map((highlight, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-[#12121D] border border-white/10 flex items-center justify-center text-[#FF1F8F] flex-shrink-0 mt-0.5 font-bold text-xs">
                      ✓
                    </div>
                    <span className="text-[#B8BDD0] text-sm sm:text-base font-medium">
                      {highlight}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="mt-8 pt-6 border-t border-white/10 flex items-center justify-between text-xs text-[#B8BDD0]">
                <span>Equipamentos higienizados</span>
                <span className="text-[#38BDF8] font-semibold">Suporte técnico no local</span>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
