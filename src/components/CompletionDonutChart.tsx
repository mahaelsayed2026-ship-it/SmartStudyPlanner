import type { Subject } from '../types';

interface CompletionDonutChartProps {
  subjects: Subject[];
}

const COLOR_HEX: Record<string, string> = {
  teal: '#10b981',
  indigo: '#818cf8',
  orange: '#fbbf24',
  red: '#f43f5e',
  purple: '#a855f7',
  blue: '#60a5fa',
};

export default function CompletionDonutChart({ subjects }: CompletionDonutChartProps) {
  const radius = 70;
  const strokeWidth = 20;
  const circumference = 2 * Math.PI * radius;

  // Each subject gets a slice sized by its share of total progress points.
  const totalProgress = subjects.reduce((sum, s) => sum + s.progress, 0) || 1;

  let offsetAccumulator = 0;
  const slices = subjects.map((subject) => {
    const fraction = subject.progress / totalProgress;
    const dash = fraction * circumference;
    const slice = {
      subject,
      dasharray: `${dash} ${circumference - dash}`,
      dashoffset: -offsetAccumulator,
      color: COLOR_HEX[subject.color] || '#71717a',
    };
    offsetAccumulator += dash;
    return slice;
  });

  const overallAverage = subjects.length
    ? Math.round(subjects.reduce((sum, s) => sum + s.progress, 0) / subjects.length)
    : 0;

  return (
    <div className="bg-[#1c1c1e] border border-zinc-800/80 rounded-3xl p-6 flex flex-col">
      <h2 className="font-display font-bold text-base text-white mb-6">Completion by subject</h2>

      <div className="flex items-center gap-6">
        <div className="relative flex-shrink-0" style={{ width: 176, height: 176 }}>
          <svg width="176" height="176" viewBox="0 0 176 176" className="-rotate-90">
            <circle cx="88" cy="88" r={radius} fill="transparent" stroke="#27272a" strokeWidth={strokeWidth} />
            {slices.map(({ subject, dasharray, dashoffset, color }) => (
              <circle
                key={subject.id}
                cx="88"
                cy="88"
                r={radius}
                fill="transparent"
                stroke={color}
                strokeWidth={strokeWidth}
                strokeDasharray={dasharray}
                strokeDashoffset={dashoffset}
              />
            ))}
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-2xl font-display font-bold text-white">{overallAverage}%</span>
            <span className="text-[11px] text-zinc-500">average</span>
          </div>
        </div>

        <div className="flex flex-col gap-2.5 min-w-0">
          {subjects.map((subject) => (
            <div key={subject.id} className="flex items-center gap-2 text-xs">
              <span
                className="w-2.5 h-2.5 rounded-full flex-shrink-0"
                style={{ backgroundColor: COLOR_HEX[subject.color] || '#71717a' }}
              />
              <span className="text-zinc-300 truncate">{subject.name}</span>
              <span className="text-zinc-500 font-mono ml-auto">{subject.progress}%</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
