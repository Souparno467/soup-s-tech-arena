import profileImage from '@/assets/profile.png';
import TypingText from './TypingText';
import GlitchText from './GlitchText';
import DialogueBox from './DialogueBox';
import CyberButton from './CyberButton';
import TypingDots from './TypingDots';
import { Download, Terminal, ChevronDown } from 'lucide-react';

const HeroSection = () => {
  const handleViewProjects = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const projectsSection = document.getElementById('projects');
    if (projectsSection) {
      // Add fall-down animation class
      projectsSection.classList.add('fall-down-animation');
      
      // Smooth scroll to projects section
      projectsSection.scrollIntoView({ 
        behavior: 'smooth',
        block: 'start'
      });
      
      // Remove animation class after animation completes
      setTimeout(() => {
        projectsSection.classList.remove('fall-down-animation');
      }, 1000);
    }
  };
  return (
    <section className="min-h-screen relative flex items-center justify-center overflow-hidden data-stream-bg hex-pattern section-with-neon-border">
      <div className="neon-dotted-top-border" />
      {/* Animated Background Lines */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
        <div className="absolute top-2/4 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent" />
        <div className="absolute top-3/4 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
      </div>

      <div className="container mx-auto px-4 py-20 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Profile Image */}
          <div className="flex justify-center lg:justify-end order-1 lg:order-2">
            <div className="relative group">
              {/* Outer Glow */}
              <div className="absolute -inset-4 bg-gradient-to-r from-primary/20 via-accent/20 to-primary/20 blur-xl opacity-50 group-hover:opacity-75 transition-opacity duration-500" />
              
              {/* Image Container */}
              <div className="relative w-72 h-72 md:w-96 md:h-96 float">
                {/* Corner Brackets */}
                <div className="absolute -top-2 -left-2 w-8 h-8 border-t-2 border-l-2 border-primary" />
                <div className="absolute -top-2 -right-2 w-8 h-8 border-t-2 border-r-2 border-primary" />
                <div className="absolute -bottom-2 -left-2 w-8 h-8 border-b-2 border-l-2 border-primary" />
                <div className="absolute -bottom-2 -right-2 w-8 h-8 border-b-2 border-r-2 border-accent" />
                
                {/* Image */}
                <img 
                  src={profileImage} 
                  alt="Souparno - Developer Profile"
                  className="w-full h-full object-cover grayscale-[20%] contrast-110 border border-primary/30 box-glow"
                />
                
                {/* Scan Line */}
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/10 to-transparent animate-pulse pointer-events-none" />
                
                {/* Status Badge */}
                <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-background border border-primary font-mono text-xs text-primary">
                  STATUS: ONLINE
                </div>
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="order-2 lg:order-1 space-y-6">
            {/* System Message */}
            <div className="flex items-center gap-2 text-muted-foreground text-sm font-mono">
              <Terminal size={16} className="text-primary" />
              <span>SYSTEM INITIALIZED<TypingDots /></span>
            </div>

            {/* Main Title */}
            <div className="space-y-2">
              <h1 className="font-orbitron text-4xl md:text-6xl font-black">
                <div className="neon-blue-border-wrapper relative inline-block">
                  <div className="neon-blue-border-top-left" />
                  <div className="neon-blue-border-top-right" />
                  <div className="neon-blue-border-bottom-left" />
                  <div className="neon-blue-border-bottom-right" />
                  <GlitchText text="SOUPARNO" className="neon-glow text-primary" />
                </div>
              </h1>
              <h2 className="font-orbitron text-xl md:text-2xl text-muted-foreground tracking-widest">
                <TypingText text="FULL STACK DEVELOPER" speed={80} delay={500} />
              </h2>
            </div>

            {/* Dialogue Box */}
            <DialogueBox speaker="SOUP" className="max-w-lg">
              <TypingText 
                text="Hi, this is Souparno. Welcome to my TechZone. Better Call Soup when your code needs debugging."
                speed={30}
                delay={2000}
              />
            </DialogueBox>

            {/* Punchline */}
            <p className="font-mono text-sm text-accent italic">
              <TypingText 
                text='"Compiling dreams into reality, one commit at a time."'
                speed={40}
                delay={5000}
              />
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4 pt-4">
              <CyberButton variant="primary" href="#projects" onClick={handleViewProjects}>
                <Terminal size={18} />
                VIEW PROJECTS
              </CyberButton>
              <CyberButton variant="accent" href="/resume.pdf" download="Souparno_Resume.pdf">
                <Download size={18} />
                DOWNLOAD RESUME
              </CyberButton>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce">
          <span className="text-xs font-mono text-muted-foreground">SCROLL</span>
          <ChevronDown size={20} className="text-primary" />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
