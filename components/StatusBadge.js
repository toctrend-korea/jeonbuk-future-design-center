import { statusStyles } from '@/data/projects';

export default function StatusBadge({ status }) {
  const style = statusStyles[status] || statusStyles['기획중'];
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-1 text-[11px] font-bold ${style.bg} ${style.text}`}
    >
      {status}
    </span>
  );
}
