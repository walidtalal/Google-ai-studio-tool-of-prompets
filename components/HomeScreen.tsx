
import React from 'react';
import { APP_CONFIG } from '../constants';
import { ImageStudioIcon, VideoLabIcon, DStudioIcon, MarketingIcon, BrandingIcon } from './icons/Icons';

const iconMap: Record<string, React.ReactNode> = {
  image_studio: <ImageStudioIcon />,
  video_lab: <VideoLabIcon />,
  studio_3d: <DStudioIcon />,
  marketing_tools: <MarketingIcon />,
  branding_studio: <BrandingIcon />,
};

interface HomeScreenProps {
  onCardClick: (id: string, label: string) => void;
}

export const HomeScreen: React.FC<HomeScreenProps> = ({ onCardClick }) => {
  const cards = APP_CONFIG.ui_layout.home_screen.cards;

  return (
    <div className="flex flex-col items-center justify-start min-h-full p-4 md:p-8 space-y-6 max-w-2xl mx-auto w-full animate-fadeIn">
      <div className="text-center space-y-2 mb-2 md:mb-4">
        <h1 className="text-3xl md:text-4xl font-bold text-white">AI Studio</h1>
        <p className="text-gray-400 text-lg">مساعدك الذكي للإبداع والإنتاج</p>
      </div>
      
      <div className="flex flex-col w-full space-y-4">
        {cards.map((card) => (
          <button
            key={card.id}
            onClick={() => onCardClick(card.id, card.title_ar)}
            className="group relative overflow-hidden rounded-2xl p-6 transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] text-right shadow-lg hover:shadow-2xl border border-white/5"
            style={{ backgroundColor: card.color }}
          >
            <div className="relative z-10 flex flex-row-reverse items-center justify-between">
              <div className="flex-1 mr-4">
                <h3 className="text-2xl font-bold text-white mb-1">{card.title_ar}</h3>
                <h4 className="text-xs font-bold text-white/70 uppercase tracking-widest mb-2">{card.title_en}</h4>
                <p className="text-white/90 text-sm font-medium leading-relaxed opacity-90">{card.subtitle_ar}</p>
              </div>
              <div className="bg-white/20 p-4 rounded-full text-white backdrop-blur-md shadow-inner">
                 {iconMap[card.id] || <div className="w-8 h-8 rounded-full bg-white"/>}
              </div>
            </div>
            {/* Decorative background elements */}
            <div className="absolute -bottom-12 -left-12 w-40 h-40 bg-white/10 rounded-full blur-3xl group-hover:bg-white/20 transition-colors duration-500"></div>
            <div className="absolute top-0 right-0 w-full h-full bg-gradient-to-l from-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          </button>
        ))}
      </div>
    </div>
  );
};
