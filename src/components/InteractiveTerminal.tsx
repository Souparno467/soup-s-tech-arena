import { useState, useRef, useEffect } from 'react';
import { cn } from '@/lib/utils';
import TerminalBackgroundAnimations from './TerminalBackgroundAnimations';

interface TerminalLine {
  type: 'input' | 'output' | 'error' | 'system';
  content: string;
}

const commands: Record<string, string | string[]> = {
  help: [
    'Available commands:',
    '',
    '  help        - Show this help message',
    '  about       - Learn about Souparno',
    '  skills      - View technical skills',
    '  projects    - List all projects',
    '  contact     - Get contact information',
    '  resume      - Download resume',
    '  whoami      - Display current user',
    '  clear       - Clear terminal',
    '  cls         - Clear terminal (Windows style)',
    '  sudo hire   - Execute special command',
    '  neofetch    - System information',
    '',
    'Type any command to execute...'
  ],
  about: [
    '╔════════════════════════════════════════════╗',
    '║           PLAYER PROFILE: SOUPARNO         ║',
    '╠════════════════════════════════════════════╣',
    '║ Class: Full Stack Developer                ║',
    '║ Level: Senior                              ║',
    '║ XP: 500K+ lines of code                    ║',
    '║ Location: Kolkata, India                   ║',
    '╠════════════════════════════════════════════╣',
    '║ "Better Call Soup when bugs haunt you."    ║',
    '╚════════════════════════════════════════════╝',
    '',
    'A passionate developer who transforms caffeine',
    'into clean, scalable code. Every bug is a boss',
    'fight, and I always come prepared.'
  ],
  skills: [
    'SKILL_MATRIX LOADED:',
    '',
    '  [██████████] JavaScript/TypeScript  90%',
    '  [████████░░] React/Next.js          85%',
    '  [████████░░] Node.js/Express        80%',
    '  [███████░░░] Python                 75%',
    '  [███████░░░] SQL/NoSQL              78%',
    '  [███████░░░] Java/Spring Boot       70%',
    '',
    'SPECIAL_ABILITIES:',
    '  > Problem solving under pressure',
    '  > Quick learner of new technologies',
    '  > Team collaboration and mentoring'
  ],
  projects: [
    'PROJECT_DATABASE ACCESSED:',
    '',
    '  [001] NEURAL_DASHBOARD',
    '        Real-time analytics with AI insights',
    '        Stack: React, TypeScript, Chart.js',
    '',
    '  [002] CRYPTO_TRACKER',
    '        Portfolio management & charting',
    '        Stack: Next.js, Node.js, MongoDB',
    '',
    '  [003] TASK_COMMANDER',
    '        Military-grade task management',
    '        Stack: React, Express, PostgreSQL',
    '',
    '  [004] CODE_ARENA',
    '        Competitive coding platform',
    '        Stack: Vue.js, Python, Redis',
    '',
    '  Type "projects --detail" for more info'
  ],
  contact: [
    'COMMUNICATION_CHANNELS:',
    '',
    '  Email    : gsouparno@gmail.com',
    '  GitHub   : github.com/Souparno467',
    '  LinkedIn : linkedin.com/in/souparno-goswami-36774728a',
    '',
    'STATUS: [ONLINE] Open for opportunities',
    '',
    'Run "sudo hire" to initiate recruitment protocol'
  ],
  resume: [
    'INITIATING DOWNLOAD PROTOCOL...',
    '',
    'Resume downloading... [████████████] 100%',
    '',
    'If download did not start, visit:',
    '/resume.pdf'
  ],
  whoami: [
    'visitor@souparno-portfolio',
    '',
    'You are a curious soul exploring the digital',
    'realm of a passionate developer. Welcome.'
  ],
  neofetch: [
    '        ██████╗ ██████╗ ██╗   ██╗██████╗ ',
    '       ██╔════╝██╔═══██╗██║   ██║██╔══██╗',
    '       ╚█████╗ ██║   ██║██║   ██║██████╔╝',
    '        ╚═══██╗██║   ██║██║   ██║██╔═══╝ ',
    '       ██████╔╝╚██████╔╝╚██████╔╝██║     ',
    '       ╚═════╝  ╚═════╝  ╚═════╝ ╚═╝     ',
    '',
    '  OS:        SoupOS v2.0',
    '  Host:      Kolkata, India',
    '  Kernel:    JavaScript/TypeScript',
    '  Uptime:    5+ years in tech',
    '  Shell:     React + Node.js',
    '  Terminal:  This one',
    '  CPU:       Coffee-powered brain',
    '  Memory:    500K+ lines cached',
    '  Disk:      25+ projects stored'
  ],
  'sudo hire': [
    '',
    '  ╔═══════════════════════════════════════════╗',
    '  ║     RECRUITMENT PROTOCOL ACTIVATED        ║',
    '  ╠═══════════════════════════════════════════╣',
    '  ║                                           ║',
    '  ║   Initiating contact sequence...          ║',
    '  ║   Loading negotiation subroutines...      ║',
    '  ║   Preparing portfolio showcase...         ║',
    '  ║                                           ║',
    '  ║   > Send email to: souparno@example.com   ║',
    '  ║   > Subject: "I want to hire you!"        ║',
    '  ║                                           ║',
    '  ║   AWAITING YOUR TRANSMISSION...           ║',
    '  ║                                           ║',
    '  ╚═══════════════════════════════════════════╝',
    ''
  ],
};

const InteractiveTerminal = () => {
  const [lines, setLines] = useState<TerminalLine[]>([
    { type: 'system', content: 'SoupOS v2.0 - Portfolio Terminal' },
    { type: 'system', content: 'Type "help" for available commands' },
    { type: 'system', content: '' },
  ]);
  const [currentInput, setCurrentInput] = useState('');
  const [commandHistory, setCommandHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const inputRef = useRef<HTMLInputElement>(null);
  const terminalRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (terminalRef.current) {
      terminalRef.current.scrollTop = terminalRef.current.scrollHeight;
    }
  }, [lines]);

  const executeCommand = (cmd: string) => {
    const trimmedCmd = cmd.trim().toLowerCase();
    
    // Add input line
    const newLines: TerminalLine[] = [
      ...lines,
      { type: 'input', content: `visitor@soup:~$ ${cmd}` }
    ];

    if (trimmedCmd === '') {
      setLines(newLines);
      return;
    }

    // Add to history
    setCommandHistory(prev => [...prev, cmd]);
    setHistoryIndex(-1);

    if (trimmedCmd === 'clear' || trimmedCmd === 'cls') {
      setLines([
        { type: 'system', content: 'SoupOS v2.0 - Portfolio Terminal' },
        { type: 'system', content: 'Type "help" for available commands' },
        { type: 'system', content: '' },
      ]);
      return;
    }

    if (trimmedCmd === 'resume') {
      // Trigger download
      const link = document.createElement('a');
      link.href = '/resume.pdf';
      link.download = 'Souparno_Resume.pdf';
      link.click();
    }

    const response = commands[trimmedCmd];
    
    if (response) {
      const outputLines = Array.isArray(response) ? response : [response];
      outputLines.forEach(line => {
        newLines.push({ type: 'output', content: line });
      });
    } else if (trimmedCmd.startsWith('sudo') && trimmedCmd !== 'sudo hire') {
      newLines.push({ type: 'error', content: `Permission denied: ${cmd}` });
      newLines.push({ type: 'output', content: 'Try "sudo hire" instead ;)' });
    } else if (trimmedCmd === 'projects --detail') {
      newLines.push({ type: 'output', content: 'Scroll down to view full project cards.' });
      newLines.push({ type: 'output', content: 'Or visit: #projects' });
    } else if (trimmedCmd === 'exit' || trimmedCmd === 'quit') {
      newLines.push({ type: 'output', content: 'Nice try! But you cannot escape the TechZone.' });
      newLines.push({ type: 'output', content: 'Type "help" to explore more.' });
    } else if (trimmedCmd === 'ls') {
      newLines.push({ type: 'output', content: 'about/  projects/  skills/  contact/  resume.pdf' });
    } else if (trimmedCmd === 'pwd') {
      newLines.push({ type: 'output', content: '/home/visitor/souparno-portfolio' });
    } else if (trimmedCmd === 'date') {
      newLines.push({ type: 'output', content: new Date().toString() });
    } else if (trimmedCmd === 'echo hello') {
      newLines.push({ type: 'output', content: 'Hello! Welcome to my portfolio.' });
    } else if (trimmedCmd.startsWith('echo ')) {
      newLines.push({ type: 'output', content: cmd.slice(5) });
    } else if (trimmedCmd === 'cat readme.md') {
      newLines.push({ type: 'output', content: '# Welcome to Souparno Portfolio' });
      newLines.push({ type: 'output', content: '' });
      newLines.push({ type: 'output', content: 'A cyberpunk-themed developer portfolio.' });
      newLines.push({ type: 'output', content: 'Built with React, TypeScript, and passion.' });
    } else {
      newLines.push({ type: 'error', content: `Command not found: ${cmd}` });
      newLines.push({ type: 'output', content: 'Type "help" for available commands' });
    }

    newLines.push({ type: 'output', content: '' });
    setLines(newLines);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      executeCommand(currentInput);
      setCurrentInput('');
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (commandHistory.length > 0) {
        const newIndex = historyIndex < commandHistory.length - 1 ? historyIndex + 1 : historyIndex;
        setHistoryIndex(newIndex);
        setCurrentInput(commandHistory[commandHistory.length - 1 - newIndex] || '');
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIndex > 0) {
        const newIndex = historyIndex - 1;
        setHistoryIndex(newIndex);
        setCurrentInput(commandHistory[commandHistory.length - 1 - newIndex] || '');
      } else {
        setHistoryIndex(-1);
        setCurrentInput('');
      }
    } else if (e.key === 'Tab') {
      e.preventDefault();
      const availableCommands = Object.keys(commands);
      const match = availableCommands.find(cmd => cmd.startsWith(currentInput.toLowerCase()));
      if (match) {
        setCurrentInput(match);
      }
    }
  };

  const focusInput = () => {
    inputRef.current?.focus();
  };

  return (
    <section id="terminal" className="py-20 relative overflow-hidden section-with-neon-border">
      <div className="neon-dotted-top-border" />
      <TerminalBackgroundAnimations />
      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <div className="flex items-center gap-4 mb-8">
          <div className="h-px flex-1 bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
          <h2 className="font-orbitron text-3xl md:text-4xl text-primary neon-glow neon-blue-border-wrapper relative inline-block">
            <div className="neon-blue-border-top-left" />
            <div className="neon-blue-border-top-right" />
            <div className="neon-blue-border-bottom-left" />
            <div className="neon-blue-border-bottom-right" />
            TERMINAL
          </h2>
          <div className="h-px flex-1 bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
        </div>

        {/* Terminal Window */}
        <div 
          className="max-w-4xl mx-auto bg-card/80 border border-primary/30 rounded-lg overflow-hidden box-glow cursor-text relative z-10"
          onClick={focusInput}
        >
          {/* Terminal Header */}
          <div className="flex items-center gap-2 px-4 py-2 bg-muted/50 border-b border-primary/20">
            <div className="flex gap-2">
              <span className="w-3 h-3 rounded-full bg-accent" />
              <span className="w-3 h-3 rounded-full bg-yellow-500" />
              <span className="w-3 h-3 rounded-full bg-green-500" />
            </div>
            <span className="flex-1 text-center font-mono text-xs text-muted-foreground">
              visitor@souparno-portfolio ~ zsh
            </span>
          </div>

          {/* Terminal Body */}
          <div 
            ref={terminalRef}
            className="h-80 md:h-96 overflow-y-auto p-4 font-mono text-sm"
          >
            {lines.map((line, index) => (
              <div 
                key={index}
                className={cn(
                  'whitespace-pre-wrap break-all',
                  line.type === 'input' && 'text-primary',
                  line.type === 'output' && 'text-foreground/80',
                  line.type === 'error' && 'text-accent',
                  line.type === 'system' && 'text-muted-foreground'
                )}
              >
                {line.content}
              </div>
            ))}
            
            {/* Input Line */}
            <div className="flex items-center text-primary">
              <span>visitor@soup:~$&nbsp;</span>
              <input
                ref={inputRef}
                type="text"
                value={currentInput}
                onChange={(e) => setCurrentInput(e.target.value)}
                onKeyDown={handleKeyDown}
                className="flex-1 bg-transparent outline-none text-foreground caret-primary"
                autoFocus
                spellCheck={false}
                autoComplete="off"
              />
              <span className="animate-flicker">█</span>
            </div>
          </div>

          {/* Terminal Footer */}
          <div className="px-4 py-2 bg-muted/30 border-t border-primary/20 flex justify-between items-center">
            <span className="font-mono text-xs text-muted-foreground">
              Press Tab to autocomplete
            </span>
            <span className="font-mono text-xs text-primary">
              {commandHistory.length} commands in history
            </span>
          </div>
        </div>

        {/* Quick Commands */}
        <div className="max-w-4xl mx-auto mt-6 flex flex-wrap justify-center gap-2">
          {['help', 'about', 'skills', 'projects', 'neofetch'].map((cmd) => (
            <button
              key={cmd}
              onClick={() => {
                setCurrentInput(cmd);
                inputRef.current?.focus();
              }}
              className="px-3 py-1 font-mono text-xs border border-primary/30 text-muted-foreground hover:text-primary hover:border-primary/60 transition-colors"
            >
              {cmd}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};

export default InteractiveTerminal;
