export function StatBlock({
  label,
  value,
  helper,
}: {
  label: string;
  value: string;
  helper?: string;
}) {
  return (
    <div className="rounded-3xl border border-sand-200 bg-sand-50/70 p-4">
      <p className="text-xs uppercase tracking-[0.26em] text-ink-500">{label}</p>
      <p className="mt-2 break-words text-2xl font-semibold tracking-tight text-ink-950">{value}</p>
      {helper ? <p className="mt-2 text-sm text-ink-600">{helper}</p> : null}
    </div>
  );
}
