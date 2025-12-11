import { ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface DialogueBoxProps {
  children: ReactNode;
  speaker?: string;
  className?: string;
}

const DialogueBox = ({ children, speaker, className = '' }: DialogueBoxProps) => {
  return (
    <div className={cn(
      'relative bg-card/80 backdrop-blur-sm border border-primary/30 p-6',
      'cyber-border box-glow',
      className
    )}>
      {speaker && (
        <div className="absolute -top-3 left-4 px-3 py-1 bg-background border border-primary/50 font-orbitron text-xs text-primary uppercase tracking-widest">
          {speaker}
        </div>
      )}
      <div className="text-foreground font-mono">
        {children}
      </div>
    </div>
  );
};

export default DialogueBox;
