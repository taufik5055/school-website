import type { LucideIcon } from "lucide-react"

interface StatCardProps {
  icon: LucideIcon
  label: string
  value: string | number
  change?: string
}

export function StatCard({ icon: Icon, label, value, change }: StatCardProps) {
  return (
    <div className="p-5 rounded-xl bg-white border border-navy-100 flex items-center gap-4">
      <div className="w-12 h-12 rounded-lg bg-gold-500/10 flex items-center justify-center flex-shrink-0"><Icon className="text-gold-600" size={20} /></div>
      <div><p className="text-2xl font-display font-bold text-navy-600">{value}</p><p className="text-xs text-navy-400">{label}</p></div>
      {change && <span className="ml-auto text-xs font-medium text-green-600">{change}</span>}
    </div>
  )
}