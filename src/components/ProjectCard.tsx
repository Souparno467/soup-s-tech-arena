import { cn } from '@/lib/utils';
import { Github } from 'lucide-react';

interface ProjectCardProps {
  title: string;
  description: string;
  tech: string[];
  image?: string;
  githubUrl?: string;
  index: number;
}

const ProjectCard = ({ title, description, tech, githubUrl, index }: ProjectCardProps) => {
  return (
    <div 
      className={cn(
        'group relative bg-card/60 backdrop-blur-sm border border-primary/20',
        'p-6 transition-all duration-500 hover:border-primary/60',
        'cyber-border hover:box-glow',
        'opacity-0 animate-fade-in'
      )}
      style={{ animationDelay: `${index * 150}ms` }}
    >
      {/* Status Indicator */}
      <div className="absolute top-4 right-4 flex items-center gap-2">
        <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
        <span className="text-xs text-muted-foreground font-mono">ACTIVE</span>
      </div>

      {/* Project ID */}
      <div className="text-xs text-primary/50 font-mono mb-2">
        PROJECT_{String(index + 1).padStart(3, '0')}
      </div>

      {/* Title */}
      <h3 className="font-orbitron text-xl text-foreground mb-3 group-hover:text-primary transition-colors">
        {title}
      </h3>

      {/* Description */}
      <p className="text-muted-foreground text-sm mb-4 leading-relaxed">
        {description}
      </p>

      {/* Tech Stack */}
      <div className="flex flex-wrap gap-2 mb-4">
        {tech.map((t) => (
          <span 
            key={t} 
            className="px-2 py-1 text-xs font-mono bg-primary/10 text-primary border border-primary/30"
          >
            {t}
          </span>
        ))}
      </div>

      {/* Links */}
      <div className="flex gap-4 pt-4 border-t border-primary/20">
        {githubUrl && (
          <a 
            href={githubUrl} 
            target="_blank" 
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors"
          >
            <Github size={16} />
            <span className="font-mono">SOURCE</span>
          </a>
        )}
      </div>

      {/* Decorative Corner */}
      <div className="absolute bottom-0 right-0 w-16 h-16 border-t border-l border-primary/20 opacity-0 group-hover:opacity-100 transition-opacity" />
    </div>
  );
};

export default ProjectCard;
