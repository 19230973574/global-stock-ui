import { Card } from '@/components/ui/card'
import { cn } from '@/lib/utils'
import type { Stock } from '@/types'

interface StockCardProps {
  stock: Stock
  isUpdating?: boolean
}

export default function StockCard({ stock, isUpdating }: StockCardProps) {
  const isPositive = stock.changePercent >= 0

  return (
    <Card className={cn(
      "bg-slate-800 p-4 rounded-xl border-none transition-all duration-300",
      isUpdating && "scale-105 ring-2 ring-blue-500/50"
    )}>
      <div className="flex items-center justify-between mb-2">
        <span className="font-bold text-lg">{stock.symbol}</span>
        <span className="text-xs text-slate-400">{stock.name}</span>
      </div>
      <div className="flex items-end justify-between">
        <div>
          <div className="text-2xl font-mono font-bold">
            ${stock.price.toFixed(2)}
          </div>
        </div>
        <div className={cn(
          "text-2xl font-bold transition-colors duration-300",
          isPositive ? "text-green-400" : "text-red-400"
        )}>
          {isPositive ? '+' : ''}{stock.changePercent.toFixed(2)}%
        </div>
      </div>
      <div className="mt-2 text-xs text-slate-500 font-mono">
        成交量: {stock.volume.toLocaleString()}
      </div>
      {isUpdating && (
        <div className="absolute inset-0 bg-blue-500/10 rounded-xl animate-pulse pointer-events-none" />
      )}
    </Card>
  )
}
