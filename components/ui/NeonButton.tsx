import React from 'react';

interface NeonButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'danger' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  children: React.ReactNode;
  glow?: boolean;
}

const NeonButton: React.FC<NeonButtonProps> = ({ 
  variant = 'primary', 
  size = 'md', 
  children, 
  className = '',
  glow = false,
  ...props 
}) => {
  const baseStyles = "relative font-orbitron font-bold tracking-wider uppercase transition-all duration-300 clip-path-slant flex items-center justify-center gap-2 overflow-hidden group";
  
  const sizeStyles = {
    sm: "px-4 py-1 text-xs",
    md: "px-6 py-2 text-sm",
    lg: "px-10 py-4 text-base"
  };

  const variantStyles = {
    primary: "bg-cyan-500 text-black hover:bg-cyan-400 border-none",
    secondary: "bg-transparent border border-cyan-500/50 text-cyan-400 hover:bg-cyan-500/10 hover:border-cyan-400 hover:text-cyan-300",
    danger: "bg-red-600 text-white hover:bg-red-500",
    ghost: "bg-transparent text-gray-400 hover:text-white"
  };

  const glowStyle = glow ? "shadow-[0_0_20px_rgba(6,182,212,0.5)] hover:shadow-[0_0_30px_rgba(6,182,212,0.7)]" : "";

  return (
    <button 
      className={`${baseStyles} ${sizeStyles[size]} ${variantStyles[variant]} ${glowStyle} ${className}`}
      {...props}
    >
      <span className="relative z-10 flex items-center gap-2">{children}</span>
      {variant === 'primary' && (
        <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-500 bg-gradient-to-r from-transparent via-white/40 to-transparent skew-x-12" />
      )}
    </button>
  );
};

export default NeonButton;
