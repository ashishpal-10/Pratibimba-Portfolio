export default function SkillCard({ title, items, highlight = false, className = '' }: { title: string; items: readonly string[]; highlight?: boolean; className?: string }) {
  return (
    <div className={`rounded-card border p-5 ${highlight ? 'border-hi bg-hi text-bg' : 'card'} ${className}`}>
      <h3 className="font-sans text-[16px] font-bold">{title}</h3>
      <p className="mt-3 font-mono text-[11px] leading-[1.9] tracking-wider md:text-[12px]">{items.join(' / ')}</p>
    </div>
  );
}
