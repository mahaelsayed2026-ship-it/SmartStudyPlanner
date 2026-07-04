import { useState, useRef, useEffect } from 'react';
import type { Dispatch, SetStateAction } from 'react';
import {
    Play,
    Pause,
    SkipForward,
    SkipBack,
    RotateCcw,

    Volume2,
    VolumeX
} from 'lucide-react';

interface PomodoroSession {
  id: string;
  name: string;
  duration: number; 
  completed: boolean;
}

interface PomodoroViewProps {
  pomodorosCompleted: number;
  setPomodorosCompleted: Dispatch<SetStateAction<number>>;
}


const DEFAULT_SESSION: PomodoroSession = {
  id: 'default',
  name: 'Untitled focus session',
  duration: 25,
  completed: false,
};

export default function PomodoroView({  setPomodorosCompleted }: PomodoroViewProps) {
  const [sessions, setSessions] = useState<PomodoroSession[]>([DEFAULT_SESSION]);
  const [activeSessionIndex, setActiveSessionIndex] = useState(0);

  const [timeLeft, setTimeLeft] = useState(25 * 60);
  const [isTimerRunning, setIsTimerRunning] = useState(false);
  const [isMuted, setIsMuted] = useState(true);

  const initialDurationRef = useRef(25 * 60);
  const activeSession = sessions[activeSessionIndex] || DEFAULT_SESSION;

  useEffect(() => {
    if (!isTimerRunning) {
      const secs = activeSession.duration * 60;
      setTimeLeft(secs);
      initialDurationRef.current = secs;
    }
    
  }, [activeSessionIndex]);

  useEffect(() => {
    let timerId: ReturnType<typeof setInterval> | null = null;
    if (isTimerRunning) {
      timerId = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            setIsTimerRunning(false);
            if (timerId) clearInterval(timerId);
            handleComplete();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => {
      if (timerId) clearInterval(timerId);
    };
    
  }, [isTimerRunning, activeSessionIndex]);

  const handleComplete = () => {
    const updated = [...sessions];
    if (updated[activeSessionIndex]) {
      updated[activeSessionIndex].completed = true;
    }
    setSessions(updated);
    setPomodorosCompleted((prev) => prev + 1);

    if (!isMuted) {
      try {
        const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.type = 'sine';
        osc.frequency.setValueAtTime(587.33, audioCtx.currentTime);
        gain.gain.setValueAtTime(0.2, audioCtx.currentTime);
        osc.start();
        osc.stop(audioCtx.currentTime + 0.5);
      } catch (err) {
        console.warn('Audio alert not fully supported inside this sandbox frame', err);
      }
    }
  };

  const toggleTimer = () => setIsTimerRunning(!isTimerRunning);

  const skipForward = () => {
    if (activeSessionIndex < sessions.length - 1) {
      setActiveSessionIndex((prev) => prev + 1);
    }
  };

  const skipBackward = () => {
    if (activeSessionIndex > 0) {
      setActiveSessionIndex((prev) => prev - 1);
    }
  };

  const resetTimer = () => {
    setIsTimerRunning(false);
    setTimeLeft(activeSession.duration * 60);
    initialDurationRef.current = activeSession.duration * 60;
  };

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const totalDurationSeconds = activeSession.duration * 60;
  const percentage = (timeLeft / totalDurationSeconds) * 100;

  const radius = 70;
  const strokeWidth = 6;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (percentage / 100) * circumference;

  const totalTodayMinutes = sessions.filter((s) => s.completed).reduce((acc, s) => acc + s.duration, 0);

  return (
    <div className="p-8 bg-[#121214]">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="font-display text-2xl font-bold text-white tracking-tight">Pomodoro Timer</h1>
          <p className="text-zinc-400 text-sm mt-1">Stay focused with structured sessions</p>
        </div>
        <button
          onClick={() => setIsMuted(!isMuted)}
          className="p-2.5 bg-zinc-800 hover:bg-zinc-700/80 border border-zinc-700/60 rounded-xl text-zinc-400 hover:text-zinc-200 transition-colors cursor-pointer flex items-center gap-2 text-xs font-semibold"
        >
          {isMuted ? <VolumeX className="h-4 w-4 text-rose-400" /> : <Volume2 className="h-4 w-4 text-[#10b981]" />}
          <span>{isMuted ? 'Muted' : 'Sound On'}</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        <div className="lg:col-span-3 bg-[#1c1c1e] border border-zinc-800 rounded-3xl p-8 flex flex-col items-center justify-center relative min-h-[440px]">
          <span className="absolute top-6 left-6 text-xs font-bold tracking-wider text-zinc-500 uppercase">Focus session</span>

          <div className="relative flex items-center justify-center my-6">
            <svg className="w-56 h-56 transform -rotate-90">
              <circle cx="112" cy="112" r={radius} className="stroke-zinc-800/80" strokeWidth={strokeWidth} fill="transparent" />
              <circle
                cx="112"
                cy="112"
                r={radius}
                className="stroke-[#10b981] transition-all duration-300"
                strokeWidth={strokeWidth}
                fill="transparent"
                strokeDasharray={circumference}
                strokeDashoffset={strokeDashoffset}
                strokeLinecap="round"
              />
            </svg>
            <div className="absolute text-center">
              <span className="text-4xl font-mono font-bold text-white tracking-tight block">
                {formatTime(timeLeft)}
              </span>
              <span className="text-xs text-zinc-500 font-medium block mt-1">
                {isTimerRunning ? 'Running' : 'Paused'}
              </span>
            </div>
          </div>

          <div className="text-center mb-6">
            <h3 className="font-display font-bold text-base text-zinc-300">{activeSession.name}</h3>
            <span className="text-[11px] text-zinc-500 font-mono mt-1 block">Active Pomodoro Block</span>
          </div>

          <div className="flex items-center gap-6 mb-6">
            <button
              onClick={skipBackward}
              disabled={activeSessionIndex === 0}
              className="p-3 bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-white rounded-xl disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer transition-all active:scale-90"
              title="Previous Session"
            >
              <SkipBack className="h-4 w-4" />
            </button>

            <button
              onClick={toggleTimer}
              className="px-6 py-4 bg-[#10b981] hover:bg-[#059669] text-[#121214] font-bold rounded-2xl flex items-center justify-center shadow-lg shadow-emerald-500/10 cursor-pointer transition-all transform active:scale-95"
              title={isTimerRunning ? 'Pause Session' : 'Start Focus'}
            >
              {isTimerRunning ? <Pause className="h-5 w-5" /> : <Play className="h-5 w-5 fill-current" />}
            </button>

            <button
              onClick={skipForward}
              disabled={activeSessionIndex === sessions.length - 1}
              className="p-3 bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-white rounded-xl disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer transition-all active:scale-90"
              title="Skip Session"
            >
              <SkipForward className="h-4 w-4" />
            </button>

            <button
              onClick={resetTimer}
              className="p-3 bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-white rounded-xl cursor-pointer transition-all active:scale-90"
              title="Reset Timer"
            >
              <RotateCcw className="h-4 w-4" />
            </button>
          </div>

          <div className="flex flex-col items-center">
            <div className="flex gap-2.5 mb-2">
              {sessions.map((session, index) => {
                const isActive = index === activeSessionIndex;
                const isCompleted = session.completed;
                return (
                  <span
                    key={session.id}
                    onClick={() => setActiveSessionIndex(index)}
                    className={`w-3 h-3 rounded-full cursor-pointer transition-all ${
                      isActive
                        ? 'bg-[#10b981] ring-4 ring-[#10b981]/20 scale-110'
                        : isCompleted
                        ? 'bg-[#10b981]/60'
                        : 'bg-zinc-800 hover:bg-zinc-700'
                    }`}
                    title={session.name}
                  />
                );
              })}
            </div>
            <span className="text-[11px] text-zinc-500 font-mono font-medium uppercase mt-1">
              Session {activeSessionIndex + 1} of {sessions.length}
            </span>
          </div>
        </div>

        <div className="lg:col-span-2 bg-[#1c1c1e] border border-zinc-800 rounded-3xl p-6 flex flex-col justify-between">
          <div>
            <h2 className="font-display font-bold text-base text-white mb-6">Today's sessions</h2>

            {sessions.length === 1 && sessions[0].id === 'default' ? (
              <p className="text-sm text-zinc-500">
                No sessions scheduled yet. Once the study plan is connected, today's sessions will appear here.
              </p>
            ) : (
              <div className="flex flex-col gap-3 max-h-[300px] overflow-y-auto no-scrollbar">
                {sessions.map((session, index) => {
                  const isActive = index === activeSessionIndex;
                  const isCompleted = session.completed;
                  return (
                    <button
                      key={session.id}
                      onClick={() => setActiveSessionIndex(index)}
                      className={`flex items-center justify-between p-3.5 rounded-xl border transition-all text-left w-full cursor-pointer ${
                        isActive
                          ? 'bg-zinc-800/80 border-[#10b981]/60 text-white'
                          : 'bg-zinc-900/30 border-zinc-800/50 hover:bg-zinc-800/20 text-zinc-400'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <span className={`w-2.5 h-2.5 rounded-full ${
                          isCompleted ? 'bg-[#10b981]' : isActive ? 'bg-[#10b981] animate-pulse' : 'bg-zinc-700'
                        }`} />
                        <span className={`text-sm font-semibold ${isActive ? 'text-white' : 'text-zinc-300'}`}>
                          {session.name}
                        </span>
                      </div>
                      <span className="text-xs font-mono text-zinc-400">{session.duration} min</span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          <div className="mt-6 pt-4 border-t border-zinc-800/80 flex items-center justify-between text-sm font-medium">
            <span className="text-zinc-400">Total today</span>
            <span className="font-mono text-white font-bold">{totalTodayMinutes} min</span>
          </div>
        </div>
      </div>
    </div>
  );
}
