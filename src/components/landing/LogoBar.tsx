'use client';

import React from 'react';

export const LogoBar: React.FC = () => {
  const logos = [
    { name: 'Nusantara Tech', category: 'Tech Startup', icon: '⚡' },
    { name: 'Kopi Kenangan Rakyat', category: 'F&B Retail', icon: '☕' },
    { name: 'Studio Pixel Kreatif', category: 'Design Agency', icon: '🎨' },
    { name: 'Warung Maju Bersama', category: 'UMKM Mandiri', icon: '🛒' },
    { name: 'RemoteIndo', category: 'Freelancer Network', icon: '🌐' },
    { name: 'Ruang Edukasi', category: 'EdTech Platform', icon: '📚' },
  ];

  const duplicatedLogos = [...logos, ...logos, ...logos];

  return (
    <div className="py-12 border-y border-slate-800/80 bg-[#0A0F1E]/50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 mb-6 text-center">
        <p className="text-xs font-bold uppercase tracking-widest text-slate-400">
          Dipercaya 2.000+ pengguna dari berbagai latar belakang
        </p>
      </div>

      <div className="relative w-full overflow-hidden">
        {/* Left and Right Fade Gradients */}
        <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-[#0A0F1E] to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-[#0A0F1E] to-transparent z-10 pointer-events-none" />

        {/* Seamless CSS Marquee */}
        <div className="animate-marquee flex items-center gap-12">
          {duplicatedLogos.map((item, index) => (
            <div
              key={index}
              className="flex items-center gap-2.5 grayscale opacity-50 hover:grayscale-0 hover:opacity-100 transition-all duration-300 cursor-pointer group shrink-0 px-2"
            >
              <span className="text-2xl group-hover:scale-110 transition-transform">
                {item.icon}
              </span>
              <div>
                <span className="text-sm font-bold text-slate-200 group-hover:text-white block tracking-tight">
                  {item.name}
                </span>
                <span className="text-[10px] text-slate-400 block font-medium">
                  {item.category}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
