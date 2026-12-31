import React, { useRef, useState } from 'react';
import { motion, useSpring } from 'framer-motion';

interface ButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  className?: string;
  variant?: 'primary' | 'secondary' | 'ghost';
  href?: string;
  target?: string;
}

const Button: React.FC<ButtonProps> = ({ children, onClick, className = '', variant = 'primary', href, target }) => {
  const buttonRef = useRef<HTMLDivElement>(null);
  const [isPressed, setIsPressed] = useState(false);
  const springConfig = { damping: 14, stiffness: 220, mass: 0.35 };
  const x = useSpring(0, springConfig);
  const y = useSpring(0, springConfig);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!buttonRef.current) return;
    const { left, top, width, height } = buttonRef.current.getBoundingClientRect();
    x.set((e.clientX - (left + width / 2)) * 0.18);
    y.set((e.clientY - (top + height / 2)) * 0.18);
  };

  const variants = {
    primary: 'bg-[#17452f] text-white border-[#17452f] hover:bg-[#1d5c3f]',
    secondary: 'bg-[#fbfaf6] text-[#17452f] border-[#c9d2c9] hover:border-[#17452f]',
    ghost: 'bg-transparent text-[#5b665f] border-transparent hover:text-[#17452f]',
  };
  const classes = `inline-flex min-h-11 items-center justify-center gap-2 rounded-full border px-7 py-3 font-space text-[11px] font-bold uppercase tracking-[0.22em] transition-colors duration-300 ${variants[variant]} ${isPressed ? 'scale-95' : ''}`;

  return (
    <motion.div
      ref={buttonRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => { x.set(0); y.set(0); }}
      onMouseDown={() => setIsPressed(true)}
      onMouseUp={() => setIsPressed(false)}
      style={{ x, y }}
      className={`relative inline-block ${className}`}
    >
      {href ? (
        <a href={href} target={target} rel={target === '_blank' ? 'noreferrer' : undefined} className={classes}>{children}</a>
      ) : (
        <button type="button" onClick={onClick} className={classes}>{children}</button>
      )}
    </motion.div>
  );
};

export default Button;
