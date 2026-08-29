import { statusStyles } from '@/data/projects';

export default function StatusBadge({ status }) {
  const style = statusStyles[status] || statusStyles['기획중'];
  return (
    <span
      className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-bold ${style.bg} ${style.text} ${style.border || 'border-transparent'}`}
    >
      <span className={`mr-1.5 h-1.5 w-1.5 rounded-full ${style.dot}`} />
      {status}
    </span>
  );
}
