import { statusStyles, getProgressColor } from '@/data/projects';

export default function ProgressBar({ value, status, size = 'md' }) {
  const dynamicColor = getProgressColor(value, status);
  const height = size === 'sm' ? 'h-1.5' : 'h-2';

  return (
    <div className={`w-full overflow-hidden rounded-full bg-slate-100 ${height}`}>
      <div
        className={`${height} rounded-full ${dynamicColor.bar} transition-all duration-300`}
        style={{ width: `${Math.min(100, Math.max(0, value))}%` }}
      />
    </div>
  );
}
