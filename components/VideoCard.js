import { Play } from 'lucide-react';

export default function VideoCard({ video }) {
  return (
    <div className="card group cursor-pointer overflow-hidden">
      <div
        className={`relative flex h-40 items-center justify-center bg-gradient-to-br ${video.theme}`}
      >
        <span className="flex h-12 w-12 items-center justify-center rounded-full bg-white/20 backdrop-blur transition group-hover:bg-white/30">
          <Play className="text-white" size={20} fill="white" />
        </span>
        <span className="absolute bottom-3 right-3 rounded bg-black/40 px-2 py-0.5 text-[11px] font-semibold text-white">
          {video.duration}
        </span>
        <span className="absolute left-3 top-3 rounded-md bg-white/15 px-2 py-1 text-[11px] font-bold text-white backdrop-blur">
          {video.projectId}
        </span>
      </div>
      <div className="p-4">
        <h3 className="text-[14px] font-bold leading-snug text-navy">{video.title}</h3>
        <span className="mt-1.5 block text-[12px] text-slate-400">{video.date}</span>
      </div>
    </div>
  );
}
