export default function PageHero({ eyebrow, title, desc }) {
  return (
    <div className="bg-hero-gradient text-white">
      <div className="container-page py-14 md:py-16">
        {eyebrow && <p className="mb-2 text-[13px] font-bold text-cyan">{eyebrow}</p>}
        <h1 className="text-3xl font-bold md:text-4xl">{title}</h1>
        {desc && <p className="mt-3 max-w-2xl text-[14px] leading-relaxed text-white/70">{desc}</p>}
      </div>
    </div>
  );
}
