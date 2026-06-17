import { Card } from '@/components/ui/card'
import type { MarketCoverage } from '@/types'

interface MarketCoverageCardProps {
  item: MarketCoverage
}

export default function MarketCoverageCard({ item }: MarketCoverageCardProps) {
  return (
    <Card className="bg-slate-900 p-6 rounded-2xl border-slate-800 hover:border-blue-500/50 transition-all duration-300 hover:transform hover:-translate-y-1 group">
      <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300">
        {item.icon}
      </div>
      <h3 className="text-xl font-bold mb-2">{item.title}</h3>
      <p className="text-slate-400 text-sm">{item.description}</p>
    </Card>
  )
}
