
import React from 'react';
import { motion, HTMLMotionProps } from 'framer-motion';

// Omitimos as propriedades que conflitam entre os tipos nativos do React e do Framer Motion
interface ProductCardProps extends Omit<HTMLMotionProps<"div">, "onDrag" | "onDragStart" | "onDragEnd" | "onDragOver"> {
  children: React.ReactNode;
  className?: string;
  hoverEffect?: boolean;
  withCorners?: boolean;
}

const ProductCard: React.FC<ProductCardProps> = ({ 
  children, 
  className = '', 
  hoverEffect = true,
  withCorners = true,
  ...props 
}) => {
  return (
    <motion.div 
      {...props}
      className={`relative product-card rounded-[2.5rem] border border-[#d8ddd6] transition-all duration-700 overflow-hidden ${hoverEffect ? 'hover:border-[#17452f]/30' : ''} ${className}`}
    >
      {children}
      
      {withCorners && (
        <div className="pointer-events-none">
          <div className="absolute top-2 left-2 w-1.5 h-1.5 bg-[#17452f] opacity-0 group-hover:opacity-100 transition-opacity z-20"></div>
          <div className="absolute top-2 right-2 w-1.5 h-1.5 bg-[#17452f] opacity-0 group-hover:opacity-100 transition-opacity z-20"></div>
          <div className="absolute bottom-2 left-2 w-1.5 h-1.5 bg-[#17452f] opacity-0 group-hover:opacity-100 transition-opacity z-20"></div>
          <div className="absolute bottom-2 right-2 w-1.5 h-1.5 bg-[#17452f] opacity-0 group-hover:opacity-100 transition-opacity z-20"></div>
        </div>
      )}
    </motion.div>
  );
};

export default ProductCard;
