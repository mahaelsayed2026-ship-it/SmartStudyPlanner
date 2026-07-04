import { ArrowUpRight, Award, BookOpen, CheckCircle2, Flame, Plus, Timer } from 'lucide-react';
import type { Subject, StudySession } from '../../types';
import CompletionDonutChart from '../../components/CompletionDonutChart';

interface DashboardViewProps {
  userName: string;
  subjects: Subject[];
  sessions: StudySession[];
  pomodorosCompleted: number;
  pomodoroGoal: number;
  onAddNewPlan: () => void;
}

export default function DashboardView({
  userName,
  subjects,
  sessions,
  pomodorosCompleted,
  pomodoroGoal,
  onAddNewPlan,
}: DashboardViewProps) {
  const subjectsTrackedCount = subjects.length;

  const completedSessions = sessions.filter(s => s.status === 'Done');
  const totalCompletedMinutes = completedSessions.reduce((acc, s) => acc + s.duration, 0);
  const studyHoursThisWeek = parseFloat((totalCompletedMinutes / 60).toFixed(1));
  
const lastWeekHours = 0;
const hoursDifference = parseFloat((studyHoursThisWeek - lastWeekHours).toFixed(1));
const isImprovement = hoursDifference >= 0;

  const totalSessionsCount = sessions.length;
  const tasksCompletedPercent = totalSessionsCount > 0
    ? Math.round((completedSessions.length / totalSessionsCount) * 100)
    : 0;

  const examsThisWeek = subjects.filter(sub => {
    const dateStr = sub.examDate.toLowerCase();
    return dateStr.includes('may 8') || dateStr.includes('may 12') || dateStr.includes('this week');
  }).length;

  

  const todaySessionsCount = sessions.filter(s => s.status === 'Today').length;

const getStatusLabel = (percent: number) => {
  if (percent >= 70) return 'On track';
  if (percent >= 40) return 'Needs attention';
  return 'Behind schedule';
};

const getStatusColor = (percent: number) => {
  if (percent >= 70) return 'text-[#10b981]';
  if (percent >= 40) return 'text-amber-400';
  return 'text-rose-400';
};

  const chartData = [
    { day: 'M', hours: 0, heightPercent: 0, label: '0 hrs' },
    { day: 'T', hours: 0, heightPercent: 0, label: '0 hrs' },
    { day: 'W', hours: 0, heightPercent: 0, label: '0 hrs' },
    { day: 'T', hours: 0, heightPercent: 0, label: '0 hrs' },
    { day: 'F', hours: 0, heightPercent: 0, label: '0 hrs' },
    { day: 'S', hours: 0, heightPercent: 0, label: '0 hrs' },
    { day: 'S', hours: 0, heightPercent: 0, label: '0 hrs' },
  ];

  return (
    <div className="p-8 bg-[#121214]">
      
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="font-display text-2xl font-bold text-white tracking-tight">
            Good morning, {userName}
          </h1>
          <p className="text-zinc-400 text-sm mt-1">
            {todaySessionsCount > 0
              ? `You have ${todaySessionsCount} sessions scheduled today`
              : 'All caught up for today! Add a new task to get started.'}
          </p>
        </div>
        <button
          onClick={onAddNewPlan}
          className="flex items-center gap-2 px-5 py-2.5 bg-zinc-800 hover:bg-zinc-700 active:bg-zinc-600 text-white rounded-xl text-sm font-semibold border border-zinc-700/60 transition-all cursor-pointer shadow-sm shadow-black/10"
        >
          <Plus className="h-4 w-4 text-[#10b981]" />
          <span>New Plan</span>
        </button>
      </div>

      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
        <div className="bg-[#1c1c1e] border border-zinc-800/80 rounded-2xl p-5 hover:border-zinc-700/40 transition-all">
          <div className="flex justify-between items-start text-zinc-400 mb-3">
            <span className="text-xs font-semibold tracking-wide uppercase">Study hours this week</span>
            <div className="bg-[#10b981]/10 text-[#10b981] p-1.5 rounded-lg">
              <Flame className="h-4 w-4" />
            </div>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-display font-bold text-white">{studyHoursThisWeek}</span>
          </div>
          <div className={`flex items-center gap-1 mt-2 text-xs font-medium ${isImprovement ? 'text-[#10b981]' : 'text-rose-400'}`}>
  <ArrowUpRight className={`h-3 w-3 ${isImprovement ? '' : 'rotate-90'}`} />
  <span>{isImprovement ? '+' : ''}{hoursDifference} vs last week</span>
</div>
        </div>

        <div className="bg-[#1c1c1e] border border-zinc-800/80 rounded-2xl p-5 hover:border-zinc-700/40 transition-all">
          <div className="flex justify-between items-start text-zinc-400 mb-3">
            <span className="text-xs font-semibold tracking-wide uppercase">Subjects tracked</span>
            <div className="bg-indigo-500/10 text-indigo-400 p-1.5 rounded-lg">
              <BookOpen className="h-4 w-4" />
            </div>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-display font-bold text-white">{subjectsTrackedCount}</span>
          </div>
          <span className="text-xs text-zinc-400 block mt-2 font-medium">
            {examsThisWeek} exams scheduled soon
          </span>
        </div>

        <div className="bg-[#1c1c1e] border border-zinc-800/80 rounded-2xl p-5 hover:border-zinc-700/40 transition-all">
          <div className="flex justify-between items-start text-zinc-400 mb-3">
            <span className="text-xs font-semibold tracking-wide uppercase">Tasks completed</span>
            <div className="bg-emerald-500/10 text-emerald-400 p-1.5 rounded-lg">
              <CheckCircle2 className="h-4 w-4" />
            </div>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-display font-bold text-white">{tasksCompletedPercent}%</span>
          </div>
          <div className={`flex items-center gap-1 mt-2 text-xs font-medium ${getStatusColor(tasksCompletedPercent)}`}>
  <span>{getStatusLabel(tasksCompletedPercent)}</span>
</div>
        </div>

        <div className="bg-[#1c1c1e] border border-zinc-800/80 rounded-2xl p-5 hover:border-zinc-700/40 transition-all">
          <div className="flex justify-between items-start text-zinc-400 mb-3">
            <span className="text-xs font-semibold tracking-wide uppercase">Pomodoros today</span>
            <div className="bg-amber-500/10 text-amber-400 p-1.5 rounded-lg">
              <Timer className="h-4 w-4" />
            </div>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-display font-bold text-white">{pomodorosCompleted}</span>
          </div>
          <span className="text-xs text-zinc-400 block mt-2 font-medium">
            Goal: {pomodoroGoal}
          </span>
        </div>
      </div>

      
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 mb-6">
        
        <div className="lg:col-span-3 bg-[#1c1c1e] border border-zinc-800/80 rounded-3xl p-6 flex flex-col">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h2 className="font-display font-bold text-base text-white">Weekly study hours</h2>
              <span className="text-[11px] text-zinc-500 font-mono">Mon—Sun</span>
            </div>
          </div>

          
          <div className="flex justify-between items-end gap-2 px-2" style={{ height: 208 }}>
            {chartData.map((data, index) => (
              <div key={index} className="flex flex-col items-center justify-end flex-1 h-full group relative">
                <div className="opacity-0 group-hover:opacity-100 absolute bottom-full mb-2 bg-zinc-800 text-xs text-white py-1.5 px-2.5 rounded-lg pointer-events-none transition-opacity duration-200 shadow-md border border-zinc-700/50 whitespace-nowrap">
                  {data.label}
                </div>
                <div className="w-8 sm:w-10 bg-[#34d399]/20 hover:bg-[#34d399]/30 rounded-t-lg flex items-end w-full h-full transition-all duration-300">
                  <div
                    className="w-full bg-[#10b981] rounded-t-lg transition-all duration-500 group-hover:brightness-110"
                    style={{ height: `${data.heightPercent}%` }}
                  />
                </div>
                <span className="text-[11px] font-bold text-zinc-500 mt-3">{data.day}</span>
              </div>
            ))}
          </div>
        </div>

        
        <div className="lg:col-span-2 bg-[#1c1c1e] border border-zinc-800/80 rounded-3xl p-6 flex flex-col justify-between">
          <div>
            <h2 className="font-display font-bold text-base text-white mb-6">Subject progress</h2>
            <div className="flex flex-col gap-5">
              {subjects.slice(0, 4).map((subject) => {
                const colorMap: Record<string, string> = {
                  teal: 'bg-[#10b981]',
                  indigo: 'bg-indigo-400',
                  orange: 'bg-amber-400',
                  red: 'bg-rose-500',
                  purple: 'bg-purple-500',
                  blue: 'bg-blue-400'
                };
                const barColor = colorMap[subject.color] || 'bg-zinc-500';
  

                return (
                  <div key={subject.id} className="group">
                    <div className="flex justify-between items-center text-sm mb-2">
                      <div className="flex items-center gap-2">
                        <span className={`w-2 h-2 rounded-full ${barColor}`} />
                        <span className="font-medium text-zinc-300 group-hover:text-white transition-colors">
                          {subject.name}
                        </span>
                      </div>
                      <span className="font-mono text-xs text-zinc-400">{subject.progress}%</span>
                    </div>
                    <div className="w-full h-2 bg-zinc-800 rounded-full overflow-hidden">
                      <div
                        className={`h-full ${barColor} rounded-full transition-all duration-500`}
                        style={{ width: `${subject.progress}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-zinc-800/80 flex items-center justify-between text-xs text-zinc-400">
            <span className="flex items-center gap-1.5 font-medium text-emerald-400">
              <Award className="h-3.5 w-3.5" /> Keep up the focus!
            </span>
            <span>Based on scheduled plans</span>
          </div>
        </div>
      </div>

      
      <div className="grid grid-cols-1 gap-6 mb-4">
        <CompletionDonutChart subjects={subjects} />
      </div>
    </div>
  );
}
