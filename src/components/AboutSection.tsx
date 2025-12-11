import SkillBar from './SkillBar';
import DialogueBox from './DialogueBox';
import TypingText from './TypingText';
import { Code, Database, Server, Cpu } from 'lucide-react';

const skills = [
  { skill: 'JavaScript / TypeScript', level: 90 },
  { skill: 'React / Next.js', level: 85 },
  { skill: 'Node.js / Express', level: 80 },
  { skill: 'Python', level: 75 },
  { skill: 'SQL / NoSQL', level: 78 },
  { skill: 'Java / Spring Boot', level: 70 },
];

const stats = [
  { icon: Code, label: 'Lines of Code', value: '500K+' },
  { icon: Database, label: 'Projects', value: '25+' },
  { icon: Server, label: 'Deployments', value: '40+' },
  { icon: Cpu, label: 'Tech Stack', value: '15+' },
];

const AboutSection = () => {
  return (
    <section id="about" className="py-20 relative section-with-neon-border">
      <div className="neon-dotted-top-border" />
      {/* Section Header */}
      <div className="container mx-auto px-4">
        <div className="flex items-center gap-4 mb-12">
          <div className="h-px flex-1 bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
          <h2 className="font-orbitron text-3xl md:text-4xl text-primary neon-glow neon-blue-border-wrapper relative inline-block">
            <div className="neon-blue-border-top-left" />
            <div className="neon-blue-border-top-right" />
            <div className="neon-blue-border-bottom-left" />
            <div className="neon-blue-border-bottom-right" />
            ABOUT_ME
          </h2>
          <div className="h-px flex-1 bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Bio */}
          <div className="space-y-6">
            <DialogueBox speaker="SYSTEM_LOG">
              <div className="space-y-4 text-sm">
                <p>
                  <TypingText 
                    text="[ PLAYER PROFILE LOADED ]"
                    speed={50}
                    className="text-primary"
                  />
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  A passionate full-stack developer with a knack for turning complex problems into elegant solutions. 
                  I thrive in the digital battlefield, armed with code and caffeine.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  My mission: Build scalable, performant applications that make a difference. 
                  Every bug is a boss fight, and I always come prepared.
                </p>
              </div>
            </DialogueBox>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-4">
              {stats.map((stat, index) => (
                <div 
                  key={stat.label}
                  className="bg-card/40 border border-primary/20 p-4 hover:border-primary/50 transition-colors group cyber-border opacity-0 animate-fade-in"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <stat.icon className="w-6 h-6 text-primary mb-2 group-hover:neon-glow transition-all" />
                  <div className="font-orbitron text-2xl text-foreground">{stat.value}</div>
                  <div className="text-xs text-muted-foreground font-mono">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Skills */}
          <div className="space-y-6">
            <div className="flex items-center gap-2 mb-4">
              <span className="text-xs font-mono text-primary">SKILL_MATRIX</span>
              <div className="h-px flex-1 bg-primary/30" />
            </div>
            
            <div className="space-y-4">
              {skills.map((skill, index) => (
                <SkillBar key={skill.skill} {...skill} index={index} />
              ))}
            </div>

            {/* Special Abilities */}
            <div className="mt-8 p-4 border border-accent/30 bg-accent/5">
              <div className="text-xs font-mono text-accent mb-2">SPECIAL_ABILITIES</div>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-accent" />
                  Problem Solving under pressure
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-accent" />
                  Quick learner of new technologies
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-accent" />
                  Team collaboration and mentoring
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
