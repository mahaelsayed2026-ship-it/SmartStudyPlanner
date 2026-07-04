import { useState, useEffect } from 'react';
import DashboardView from "./Pages/Dashboard/dashboard";
import PomodoroView from "./Pages/Pomodoro/pomodoro";
import type { Subject, StudySession } from './types';


const DEFAULT_SUBJECTS: Subject[] = [];
const DEFAULT_SESSIONS: StudySession[] = [];

export default function App() {
  const [userName] = useState('Maha');

  const [pomodorosCompleted, setPomodorosCompleted] = useState(0);
  const [pomodoroGoal] = useState(8);

  const [subjects] = useState<Subject[]>(DEFAULT_SUBJECTS);
  const [sessions] = useState<StudySession[]>(DEFAULT_SESSIONS);

  useEffect(() => {
    localStorage.setItem('studyplan_pomo_count', pomodorosCompleted.toString());
  }, [pomodorosCompleted]);

  return (
    <div className="flex h-screen w-screen bg-[#121214] overflow-hidden text-zinc-100 font-sans antialiased">
      
      <main className="flex-1 flex flex-col min-w-0 bg-[#121214] overflow-y-auto">
        <DashboardView
          userName={userName}
          subjects={subjects}
          sessions={sessions}
          pomodorosCompleted={pomodorosCompleted}
          pomodoroGoal={pomodoroGoal}
          onAddNewPlan={() => alert('This will connect to the Study Plan feature later.')}
        />

        
        <div className="px-8 py-4">
          <div className="border-t border-zinc-800/80" />
        </div>

        <div className="pb-8">
          <PomodoroView
            pomodorosCompleted={pomodorosCompleted}
            setPomodorosCompleted={setPomodorosCompleted}
          />
        </div>
      </main>
    </div>
  );
}
