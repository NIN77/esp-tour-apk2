import React from 'react';

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  hoverEffect?: boolean;
  border?: 'default' | 'cyan' | 'purple' | 'none';
}

const GlassCard: React.FC<GlassCardProps> = ({ 
  children, 
  className = '', 
  hoverEffect = false,
  border = 'default' 
}) => {
  const borderStyles = {
    default: "border-white/10",
    cyan: "border-cyan-500/30 shadow-[0_0_15px_rgba(6,182,212,0.15)]",
    purple: "border-purple-500/30 shadow-[0_0_15px_rgba(168,85,247,0.15)]",
    none: "border-transparent"
  };

  return (
    <div 
      className={`
        relative overflow-hidden
        bg-slate-900/60 backdrop-blur-md 
        border ${borderStyles[border]}
        ${hoverEffect ? 'hover:border-cyan-500/40 hover:bg-slate-800/60 hover:-translate-y-1 hover:shadow-xl transition-all duration-300' : ''}
        rounded-xl
        ${className}
      `}
    >
      {/* Subtle Noise Texture Overlay (Simulated with gradient) */}
      <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent pointer-events-none" />
      <div className="relative z-10">
        {children}
      </div>
    </div>
  );
};

export default GlassCard;
