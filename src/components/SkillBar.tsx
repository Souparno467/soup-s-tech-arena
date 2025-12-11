import { useEffect, useState } from 'react';
import { cn } from '@/lib/utils';

interface SkillBarProps {
  skill: string;
  level: number;
  index: number;
}

const SkillBar = ({ skill, level, index }: SkillBarProps) => {
  const [width, setWidth] = useState(0);

  useEffect(() => {
    const timeout = setTimeout(() => {
      setWidth(level);
    }, index * 100 + 500);
    return () => clearTimeout(timeout);
  }, [level, index]);

  return (
    <div 
      className={cn(
        'opacity-0 animate-fade-in'
      )}
      style={{ animationDelay: `${index * 100}ms` }}
    >
      <div className="flex justify-between items-center mb-2">
        <span className="font-mono text-sm text-foreground">{skill}</span>
        <span className="font-mono text-xs text-primary">{level}%</span>
      </div>
      <div className="h-2 bg-muted/50 border border-primary/20 overflow-hidden">
        <div 
          className="h-full bg-gradient-to-r from-primary to-primary/60 transition-all duration-1000 ease-out relative"
          style={{ width: `${width}%` }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-foreground/20 to-transparent animate-pulse" />
        </div>
      </div>
    </div>
  );
};

export default SkillBar;
