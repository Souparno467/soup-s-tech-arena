import { cn } from '@/lib/utils';

interface GlitchTextProps {
  text: string;
  className?: string;
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'span';
}

const GlitchText = ({ text, className = '', as: Component = 'span' }: GlitchTextProps) => {
  return (
    <Component 
      className={cn(
        'relative inline-block glitch-text',
        className
      )}
      data-text={text}
    >
      {text}
    </Component>
  );
};

export default GlitchText;
