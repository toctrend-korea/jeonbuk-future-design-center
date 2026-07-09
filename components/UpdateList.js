import { updateStatusStyles } from '@/data/updates';

export default function UpdateList({ items }) {
  return (
    <ul className="divide-y divide-slate-100">
      {items.map((u, i) => (
        <li key={i} className="flex items-center justify-between gap-3 py-3.5">
          <div className="flex items-center gap-3 overflow-hidden">
            <span className="shrink-0 text-[12px] font-medium text-slate-400">{u.date}</span>
            <span className="truncate text-[13.5px] text-navy">{u.text}</span>
          </div>
          <span
            className={`shrink-0 rounded-full px-2.5 py-1 text-[11px] font-bold ${updateStatusStyles[u.status]}`}
          >
            {u.status}
          </span>
        </li>
      ))}
    </ul>
  );
}
