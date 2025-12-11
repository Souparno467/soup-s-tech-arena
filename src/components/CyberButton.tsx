import { cn } from '@/lib/utils';
import { ReactNode } from 'react';

interface CyberButtonProps {
  children: ReactNode;
  onClick?: (e: React.MouseEvent<HTMLAnchorElement | HTMLButtonElement>) => void;
  variant?: 'primary' | 'secondary' | 'accent';
  className?: string;
  href?: string;
  download?: string;
}

const CyberButton = ({ 
  children, 
  onClick, 
  variant = 'primary', 
  className = '',
  href,
  download
}: CyberButtonProps) => {
  const baseStyles = cn(
    'relative px-8 py-3 font-orbitron font-bold uppercase tracking-wider',
    'transition-all duration-300 overflow-hidden group',
    'border-2 clip-path-cyber',
    variant === 'primary' && 'border-primary text-primary hover:bg-primary hover:text-background box-glow',
    variant === 'secondary' && 'border-muted-foreground text-muted-foreground hover:border-primary hover:text-primary',
    variant === 'accent' && 'border-accent text-accent hover:bg-accent hover:text-background box-glow-red',
    className
  );

  const content = (
    <>
      <span className="relative z-10 flex items-center gap-2">{children}</span>
      <span className="absolute inset-0 bg-gradient-to-r from-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      <span className="absolute -bottom-1 left-0 w-full h-0.5 bg-primary scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
    </>
  );

  if (href) {
    return (
      <a href={href} download={download} onClick={onClick} className={baseStyles}>
        {content}
      </a>
    );
  }

  return (
    <button onClick={onClick} className={baseStyles}>
      {content}
    </button>
  );
};

export default CyberButton;
