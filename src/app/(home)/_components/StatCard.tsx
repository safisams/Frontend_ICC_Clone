type StatCardProps = { value: string; label: string };

/** White stat tile used in the About section. */
export function StatCard({ value, label }: StatCardProps) {
  return (
    <div className="h-full rounded-[14px] bg-white px-4 py-6 shadow-[0_10px_30px_rgba(0,0,0,0.05)]">
      <strong className="block text-[1.8rem] text-primary">{value}</strong>
      <span className="text-[0.95rem] text-body">{label}</span>
    </div>
  );
}
