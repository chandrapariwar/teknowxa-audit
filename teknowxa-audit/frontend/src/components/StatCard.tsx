interface StatCardProps {
  title: string;
  value: string | number;
  trend?: string;
  subtitle?: string;
  icon?: React.ReactNode;
}

export default function StatCard({ title, value, trend, subtitle, icon }: StatCardProps) {
  return (
    <div className="bg-[#111827] rounded-xl p-4 border border-[#1E2A3A]">
      <div className="flex justify-between items-start">
        <div>
          <p className="text-gray-400 text-sm">{title}</p>
          <p className="text-white text-2xl font-bold mt-1">{value}</p>
          {subtitle && <p className="text-gray-500 text-xs mt-1">{subtitle}</p>}
        </div>
        {icon}
      </div>
      {trend && <p className={`text-xs mt-2 ${trend.startsWith('+') ? 'text-green-400' : 'text-red-400'}`}>{trend} vs last month</p>}
    </div>
  );
}