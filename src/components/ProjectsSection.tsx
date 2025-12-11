import ProjectCard from './ProjectCard';
import DialogueBox from './DialogueBox';

const projects = [
  {
    title: 'LIVER_DISEASE_PREDICTOR',
    description: 'Machine-learning model that predicts liver disease likelihood from patient metrics.',
    tech: ['Python', 'Pandas', 'Scikit-learn', 'Flask'],
    githubUrl: 'https://github.com/Souparno467/Liver_Disease',
  },
  {
    title: 'INFOGATHER_TOOL',
    description: 'CLI reconnaissance toolkit to collect and organize target intel quickly.',
    tech: ['Python', 'Requests', 'BeautifulSoup', 'CLI'],
    githubUrl: 'https://github.com/Souparno467/InFoGaThEr_Tool',
  },
  {
    title: 'NETWORK_SCANNER',
    description: 'Lightweight network scanner for discovering active hosts and open ports on LAN.',
    tech: ['Python', 'Scapy', 'Sockets'],
    githubUrl: 'https://github.com/Souparno467/Network_Scanner',
  },
  {
    title: 'SUPERHERO_GUESS',
    description: 'Word-guessing game themed on superheroes with progressive hints and scoring.',
    tech: ['Python', 'Game Logic', 'CLI'],
    githubUrl: 'https://github.com/Souparno467/superheroguess',
  },
  {
    title: 'SINGLE_CELL_ANALYSIS',
    description: 'Data pipeline for single-cell datasets with preprocessing and exploratory insights.',
    tech: ['Python', 'Pandas', 'Visualization'],
    githubUrl: 'https://github.com/Souparno467/single-cell-analysis',
  },
  {
    title: 'SOIL_MOISTURE_PREDICTION',
    description: 'Predictive model to estimate soil moisture levels for smarter irrigation planning.',
    tech: ['Python', 'SciPy', 'Machine Learning'],
    githubUrl: 'https://github.com/Souparno467/soil-moisture-prediction',
  },
  {
    title: 'AI_DOCTOR',
    description: 'Symptom checker that suggests likely conditions with a simple AI-driven flow.',
    tech: ['Python', 'Flask', 'ML'],
    githubUrl: 'https://github.com/Souparno467/ai-doctor',
  },
  {
    title: 'PHARMACY_MANAGEMENT',
    description: 'Pharmacy inventory and billing workflow with streamlined stock tracking.',
    tech: ['Python', 'Database', 'Automation'],
    githubUrl: 'https://github.com/Souparno467/pharmacy-management',
  },
];

const ProjectsSection = () => {
  return (
    <section id="projects" className="py-20 relative hex-pattern section-with-neon-border">
      <div className="neon-dotted-top-border" />
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="flex items-center gap-4 mb-8">
          <div className="h-px flex-1 bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
          <h2 className="font-orbitron text-3xl md:text-4xl text-primary neon-glow neon-blue-border-wrapper relative inline-block">
            <div className="neon-blue-border-top-left" />
            <div className="neon-blue-border-top-right" />
            <div className="neon-blue-border-bottom-left" />
            <div className="neon-blue-border-bottom-right" />
            PROJECTS
          </h2>
          <div className="h-px flex-1 bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
        </div>

        {/* Dialogue */}
        <DialogueBox speaker="MISSION_BRIEF" className="max-w-2xl mx-auto mb-12">
          <p className="text-sm text-muted-foreground">
            Each project is a completed mission. Click to explore the battlefield where code was written and bugs were slain.
          </p>
        </DialogueBox>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <ProjectCard key={project.title} {...project} index={index} />
          ))}
        </div>

        {/* Load More Hint */}
        <div className="mt-12 text-center">
          <div className="inline-flex items-stretch w-full max-w-3xl mx-auto px-6 py-5 bg-card/70 border border-primary/40 cyber-border hover:box-glow transition-all animate-pulse">
            <DialogueBox speaker="GITHUB_FEED" className="bg-transparent border-0 p-0 w-full">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="text-sm sm:text-base font-mono text-muted-foreground animate-pulse">
                    Check my github for more projects
                  </span>
                  <span className="text-primary text-2xl font-orbitron neon-glow">⇢</span>
                </div>
                <div className="flex items-center gap-2 text-xs sm:text-sm font-mono text-primary/90">
                  <span className="text-primary/80 animate-pulse" role="img" aria-label="cyber follow">🤖✨</span>
                  <span className="text-primary neon-glow">dont forget to click the follow buttton</span>
                </div>
                <a
                  href="https://github.com/Souparno467"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="relative px-4 py-2 font-orbitron font-bold uppercase tracking-wider text-xs sm:text-sm border-2 border-primary text-primary hover:bg-primary hover:text-background transition-all duration-300 overflow-hidden group box-glow clip-path-cyber"
                >
                  <span className="relative z-10 flex items-center gap-2">VIEW GITHUB</span>
                  <span className="absolute inset-0 bg-gradient-to-r from-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <span className="absolute -bottom-1 left-0 w-full h-0.5 bg-primary scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
                </a>
              </div>
            </DialogueBox>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
