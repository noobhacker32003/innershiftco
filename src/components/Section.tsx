import React from 'react';
import { cn } from '../lib/utils';

interface SectionProps {
  children: React.ReactNode;
  className?: string;
  id?: string;
  title?: string;
  subtitle?: string;
  centered?: boolean;
}

export const Section: React.FC<SectionProps> = ({ 
  children, 
  className, 
  id, 
  title, 
  subtitle,
  centered = false 
}) => {
  return (
    <section id={id} className={cn("py-24 px-6", className)}>
      <div className="max-w-7xl mx-auto">
        {(title || subtitle) && (
          <div className={cn("mb-16 space-y-4", centered && "text-center")}>
            {subtitle && (
              <span className="text-brand-orange text-xs font-bold uppercase tracking-[0.3em] block">
                {subtitle}
              </span>
            )}
            {title && (
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-black uppercase tracking-tighter leading-[0.9]">
                {title}
              </h2>
            )}
          </div>
        )}
        {children}
      </div>
    </section>
  );
};
