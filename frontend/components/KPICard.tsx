interface KPICardProps {
  title: string;
  value: number | string;
  icon: string;
  color: 'blue' | 'red' | 'green' | 'yellow';
}

const colorMap = {
  blue: { bg: 'bg-blue-50', icon: 'bg-blue-100 text-blue-600', value: 'text-blue-700' },
  red: { bg: 'bg-red-50', icon: 'bg-red-100 text-red-600', value: 'text-red-700' },
  green: { bg: 'bg-green-50', icon: 'bg-green-100 text-green-600', value: 'text-green-700' },
  yellow: { bg: 'bg-yellow-50', icon: 'bg-yellow-100 text-yellow-600', value: 'text-yellow-700' },
};

export default function KPICard({ title, value, icon, color }: KPICardProps) {
  const c = colorMap[color];
  return (
    <div className={`${c.bg} rounded-xl p-6 flex items-center gap-4`}>
      <div className={`${c.icon} w-12 h-12 rounded-full flex items-center justify-center text-2xl`}>{icon}</div>
      <div>
        <p className="text-gray-500 text-sm">{title}</p>
        <p className={`text-3xl font-bold ${c.value}`}>{value}</p>
      </div>
    </div>
  );
}
