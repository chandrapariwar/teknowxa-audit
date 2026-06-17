interface StatusBadgeProps {
  status: 'operational' | 'degraded' | 'down';
  label: string;
}

export default function StatusBadge({ status, label }: StatusBadgeProps) {
  const colors: Record<string, string> = {
    operational: 'text-green-400 bg-green-400/10',
    degraded: 'text-amber-400 bg-amber-500/10',
    down: 'text-red-400 bg-red-400/10'
  };

  return (
    <div className={`px-3 py-1 rounded-full text-xs font-medium ${colors[status]}`}>
      {label}
    </div>
  );
}