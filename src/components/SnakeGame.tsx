import { useState, useEffect, useCallback, useRef } from 'react';
import { cn } from '@/lib/utils';
import CyberButton from './CyberButton';
import { Play, Pause, RotateCcw, Trophy } from 'lucide-react';
import ArcadeBackgroundAnimations from './ArcadeBackgroundAnimations';

type Direction = 'UP' | 'DOWN' | 'LEFT' | 'RIGHT';
type Position = { x: number; y: number };

const GRID_SIZE = 20;
const CELL_SIZE = 16;
const INITIAL_SPEED = 150;

const SnakeGame = () => {
  const [snake, setSnake] = useState<Position[]>([{ x: 10, y: 10 }]);
  const [food, setFood] = useState<Position>({ x: 15, y: 10 });
  const [direction, setDirection] = useState<Direction>('RIGHT');
  const [isPlaying, setIsPlaying] = useState(false);
  const [gameOver, setGameOver] = useState(false);
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);
  const [speed, setSpeed] = useState(INITIAL_SPEED);
  const gameLoopRef = useRef<NodeJS.Timeout | null>(null);
  const directionRef = useRef<Direction>('RIGHT');
  const canvasRef = useRef<HTMLDivElement>(null);
  const audioContextRef = useRef<AudioContext | null>(null);

  // Initialize AudioContext
  useEffect(() => {
    audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
    return () => {
      if (audioContextRef.current) {
        audioContextRef.current.close();
      }
    };
  }, []);

  // Sound generation functions
  const playSound = useCallback((frequency: number, duration: number, type: 'sine' | 'square' | 'sawtooth' = 'sine') => {
    if (!audioContextRef.current) return;
    
    const oscillator = audioContextRef.current.createOscillator();
    const gainNode = audioContextRef.current.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(audioContextRef.current.destination);
    
    oscillator.frequency.value = frequency;
    oscillator.type = type;
    
    gainNode.gain.setValueAtTime(0.1, audioContextRef.current.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContextRef.current.currentTime + duration);
    
    oscillator.start(audioContextRef.current.currentTime);
    oscillator.stop(audioContextRef.current.currentTime + duration);
  }, []);

  const playEatSound = useCallback(() => {
    playSound(800, 0.1, 'sine');
    setTimeout(() => playSound(1000, 0.1, 'sine'), 50);
  }, [playSound]);

  const playGameOverSound = useCallback(() => {
    playSound(200, 0.3, 'sawtooth');
    setTimeout(() => playSound(150, 0.3, 'sawtooth'), 200);
    setTimeout(() => playSound(100, 0.4, 'sawtooth'), 400);
  }, [playSound]);

  const playMoveSound = useCallback(() => {
    playSound(200, 0.05, 'square');
  }, [playSound]);

  const generateFood = useCallback((snakeBody: Position[]): Position => {
    let newFood: Position;
    do {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE),
      };
    } while (snakeBody.some(segment => segment.x === newFood.x && segment.y === newFood.y));
    return newFood;
  }, []);

  const resetGame = useCallback(() => {
    const initialSnake = [{ x: 10, y: 10 }];
    setSnake(initialSnake);
    setFood(generateFood(initialSnake));
    setDirection('RIGHT');
    directionRef.current = 'RIGHT';
    setGameOver(false);
    setScore(0);
    setSpeed(INITIAL_SPEED);
    setIsPlaying(false);
  }, [generateFood]);

  const moveSnake = useCallback(() => {
    setSnake(prevSnake => {
      const head = { ...prevSnake[0] };
      const currentDirection = directionRef.current;

      switch (currentDirection) {
        case 'UP': head.y -= 1; break;
        case 'DOWN': head.y += 1; break;
        case 'LEFT': head.x -= 1; break;
        case 'RIGHT': head.x += 1; break;
      }

      // Check wall collision
      if (head.x < 0 || head.x >= GRID_SIZE || head.y < 0 || head.y >= GRID_SIZE) {
        setGameOver(true);
        setIsPlaying(false);
        playGameOverSound();
        return prevSnake;
      }

      // Check self collision
      if (prevSnake.some(segment => segment.x === head.x && segment.y === head.y)) {
        setGameOver(true);
        setIsPlaying(false);
        playGameOverSound();
        return prevSnake;
      }

      const newSnake = [head, ...prevSnake];

      // Check food collision
      if (head.x === food.x && head.y === food.y) {
        playEatSound();
        setScore(prev => {
          const newScore = prev + 10;
          if (newScore > highScore) {
            setHighScore(newScore);
          }
          return newScore;
        });
        setFood(generateFood(newSnake));
        // Increase speed every 50 points
        if ((score + 10) % 50 === 0) {
          setSpeed(prev => Math.max(prev - 10, 50));
        }
      } else {
        newSnake.pop();
        playMoveSound();
      }

      return newSnake;
    });
  }, [food, generateFood, highScore, score]);

  useEffect(() => {
    if (isPlaying && !gameOver) {
      gameLoopRef.current = setInterval(moveSnake, speed);
    }
    return () => {
      if (gameLoopRef.current) {
        clearInterval(gameLoopRef.current);
      }
    };
  }, [isPlaying, gameOver, moveSnake, speed]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isPlaying) return;

      const currentDir = directionRef.current;
      
      switch (e.key) {
        case 'ArrowUp':
        case 'w':
        case 'W':
          if (currentDir !== 'DOWN') {
            directionRef.current = 'UP';
            setDirection('UP');
          }
          e.preventDefault();
          break;
        case 'ArrowDown':
        case 's':
        case 'S':
          if (currentDir !== 'UP') {
            directionRef.current = 'DOWN';
            setDirection('DOWN');
          }
          e.preventDefault();
          break;
        case 'ArrowLeft':
        case 'a':
        case 'A':
          if (currentDir !== 'RIGHT') {
            directionRef.current = 'LEFT';
            setDirection('LEFT');
          }
          e.preventDefault();
          break;
        case 'ArrowRight':
        case 'd':
        case 'D':
          if (currentDir !== 'LEFT') {
            directionRef.current = 'RIGHT';
            setDirection('RIGHT');
          }
          e.preventDefault();
          break;
        case ' ':
          e.preventDefault();
          if (gameOver) {
            resetGame();
          } else {
            setIsPlaying(prev => !prev);
          }
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isPlaying, gameOver, resetGame]);

  const togglePlay = () => {
    if (gameOver) {
      resetGame();
      setTimeout(() => setIsPlaying(true), 100);
    } else {
      setIsPlaying(prev => !prev);
    }
  };

  return (
    <section id="game" className="py-20 relative overflow-hidden section-with-neon-border">
      <div className="neon-dotted-top-border" />
      <ArcadeBackgroundAnimations />
      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <div className="flex items-center gap-4 mb-8">
          <div className="h-px flex-1 bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
          <h2 className="font-orbitron text-3xl md:text-4xl text-primary neon-glow neon-blue-border-wrapper relative inline-block">
            <div className="neon-blue-border-top-left" />
            <div className="neon-blue-border-top-right" />
            <div className="neon-blue-border-bottom-left" />
            <div className="neon-blue-border-bottom-right" />
            ARCADE
          </h2>
          <div className="h-px flex-1 bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
        </div>

        {/* Game Description */}
        <div className="text-center mb-8">
          <p className="font-mono text-sm text-muted-foreground">
            [ SNAKE_PROTOCOL v1.0 ] - Use WASD or Arrow Keys to navigate
          </p>
        </div>

        {/* Game Container */}
        <div className="max-w-lg mx-auto">
          {/* Score Display */}
          <div className="flex justify-between items-center mb-4 px-2">
            <div className="font-mono text-sm">
              <span className="text-muted-foreground">SCORE: </span>
              <span className="text-primary font-bold">{String(score).padStart(5, '0')}</span>
            </div>
            <div className="flex items-center gap-2 font-mono text-sm">
              <Trophy size={16} className="text-accent" />
              <span className="text-muted-foreground">HIGH: </span>
              <span className="text-accent font-bold">{String(highScore).padStart(5, '0')}</span>
            </div>
          </div>

          {/* Game Board */}
          <div 
            ref={canvasRef}
            className="relative bg-card/60 border-2 border-primary/40 box-glow mx-auto"
            style={{ 
              width: GRID_SIZE * CELL_SIZE + 2, 
              height: GRID_SIZE * CELL_SIZE + 2 
            }}
          >
            {/* Grid Background */}
            <div 
              className="absolute inset-0 opacity-20"
              style={{
                backgroundImage: `
                  linear-gradient(hsl(var(--primary) / 0.3) 1px, transparent 1px),
                  linear-gradient(90deg, hsl(var(--primary) / 0.3) 1px, transparent 1px)
                `,
                backgroundSize: `${CELL_SIZE}px ${CELL_SIZE}px`
              }}
            />

            {/* Snake */}
            {snake.map((segment, index) => (
              <div
                key={index}
                className={cn(
                  'absolute transition-all duration-75',
                  index === 0 ? 'bg-primary shadow-[0_0_10px_hsl(var(--primary))]' : 'bg-primary/70'
                )}
                style={{
                  left: segment.x * CELL_SIZE + 1,
                  top: segment.y * CELL_SIZE + 1,
                  width: CELL_SIZE - 2,
                  height: CELL_SIZE - 2,
                  borderRadius: index === 0 ? '4px' : '2px',
                }}
              />
            ))}

            {/* Food */}
            <div
              className="absolute bg-accent animate-pulse shadow-[0_0_15px_hsl(var(--accent))]"
              style={{
                left: food.x * CELL_SIZE + 2,
                top: food.y * CELL_SIZE + 2,
                width: CELL_SIZE - 4,
                height: CELL_SIZE - 4,
                borderRadius: '50%',
              }}
            />

            {/* Game Over Overlay */}
            {gameOver && (
              <div className="absolute inset-0 bg-background/80 backdrop-blur-sm flex flex-col items-center justify-center">
                <div className="text-accent font-orbitron text-2xl mb-2 neon-glow-red">
                  GAME OVER
                </div>
                <div className="font-mono text-sm text-muted-foreground mb-4">
                  Final Score: {score}
                </div>
                <div className="font-mono text-xs text-primary animate-pulse">
                  Press SPACE to restart
                </div>
              </div>
            )}

            {/* Start Overlay */}
            {!isPlaying && !gameOver && score === 0 && (
              <div className="absolute inset-0 bg-background/60 backdrop-blur-sm flex flex-col items-center justify-center">
                <div className="text-primary font-orbitron text-xl mb-4">
                  SNAKE_PROTOCOL
                </div>
                <div className="font-mono text-xs text-muted-foreground mb-2">
                  WASD or Arrow Keys to move
                </div>
                <div className="font-mono text-xs text-primary animate-pulse">
                  Press SPACE or click START
                </div>
              </div>
            )}

            {/* Paused Overlay */}
            {!isPlaying && !gameOver && score > 0 && (
              <div className="absolute inset-0 bg-background/60 backdrop-blur-sm flex items-center justify-center">
                <div className="text-primary font-orbitron text-xl animate-pulse">
                  PAUSED
                </div>
              </div>
            )}
          </div>

          {/* Controls */}
          <div className="flex justify-center gap-4 mt-6">
            <CyberButton 
              variant="primary" 
              onClick={togglePlay}
              className="min-w-32"
            >
              {gameOver ? (
                <>
                  <RotateCcw size={18} />
                  RESTART
                </>
              ) : isPlaying ? (
                <>
                  <Pause size={18} />
                  PAUSE
                </>
              ) : (
                <>
                  <Play size={18} />
                  START
                </>
              )}
            </CyberButton>
            <CyberButton 
              variant="secondary" 
              onClick={resetGame}
              className="min-w-32"
            >
              <RotateCcw size={18} />
              RESET
            </CyberButton>
          </div>

          {/* Mobile Controls */}
          <div className="mt-6 grid grid-cols-3 gap-2 max-w-48 mx-auto md:hidden">
            <div />
            <button
              onTouchStart={() => { if (directionRef.current !== 'DOWN') { directionRef.current = 'UP'; setDirection('UP'); }}}
              className="p-4 border border-primary/30 text-primary active:bg-primary/20"
            >
              ▲
            </button>
            <div />
            <button
              onTouchStart={() => { if (directionRef.current !== 'RIGHT') { directionRef.current = 'LEFT'; setDirection('LEFT'); }}}
              className="p-4 border border-primary/30 text-primary active:bg-primary/20"
            >
              ◀
            </button>
            <button
              onTouchStart={() => { if (directionRef.current !== 'UP') { directionRef.current = 'DOWN'; setDirection('DOWN'); }}}
              className="p-4 border border-primary/30 text-primary active:bg-primary/20"
            >
              ▼
            </button>
            <button
              onTouchStart={() => { if (directionRef.current !== 'LEFT') { directionRef.current = 'RIGHT'; setDirection('RIGHT'); }}}
              className="p-4 border border-primary/30 text-primary active:bg-primary/20"
            >
              ▶
            </button>
          </div>

          {/* Game Stats */}
          <div className="mt-6 flex justify-center gap-6 text-xs font-mono text-muted-foreground">
            <span>LENGTH: {snake.length}</span>
            <span>SPEED: {Math.round((INITIAL_SPEED / speed) * 100)}%</span>
            <span>DIRECTION: {direction}</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SnakeGame;
