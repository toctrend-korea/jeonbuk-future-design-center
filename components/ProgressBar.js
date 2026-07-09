import { statusStyles } from '@/data/projects';

export default function ProgressBar({ value, status, size = 'md' }) {
  const style = statusStyles[status] || statusStyles['기획중'];
  const height = size === 'sm' ? 'h-1.5' : 'h-2';

  return (
    <div className={`w-full overflow-hidden rounded-full bg-slate-100 ${height}`}>
      <div
        className={`${height} rounded-full ${style.bar} transition-all`}
        style={{ width: `${value}%` }}
      />
    </div>
  );
}
