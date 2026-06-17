import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import StockCard from '@/components/StockCard'
import { useStockData } from '@/hooks/useStockData'

export default function Hero() {
  const { stocks, isUpdating, refreshStocks } = useStockData()

  return (
    <section className="max-w-7xl mx-auto px-6 py-24 fade">
      <div className="grid lg:grid-cols-2 gap-10 items-center">
        <div className="space-y-6">
          <span className="inline-flex items-center px-3 py-1 rounded-full border border-blue-500 text-blue-400 text-sm animate-pulse">
            <span className="w-2 h-2 bg-blue-400 rounded-full mr-2 animate-pulse"></span>
            实时数据 · 机构级品质
          </span>
          <h1 className="text-5xl md:text-6xl font-bold leading-tight">
            将市场数据转化为
            <span className="text-blue-400 block">投资优势</span>
          </h1>
          <p className="text-slate-400 text-xl leading-relaxed">
            面向投资者、开发者和研究团队的实时美股、A股、ETF、基金和量化数据API。一站式获取所有市场数据。
          </p>
          <div className="flex flex-wrap gap-4 pt-4">
            <Button className="bg-blue-600 px-8 py-6 rounded-xl h-auto text-base text-lg hover:bg-blue-700 transition-all hover:scale-105">
              开始免费试用
            </Button>
            <Button variant="outline" className="border border-slate-700 px-8 py-6 rounded-xl h-auto text-base text-lg hover:bg-slate-800 transition-all">
              查看API文档
            </Button>
          </div>
          <div className="flex items-center gap-6 pt-4 text-slate-400 text-sm">
            <div className="flex items-center gap-2">
              <svg className="w-5 h-5 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              无需信用卡
            </div>
            <div className="flex items-center gap-2">
              <svg className="w-5 h-5 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              7天免费试用
            </div>
          </div>
        </div>

        <div className="relative">
          <div className="absolute inset-0 bg-blue-500/20 rounded-full blur-3xl"></div>
          <Card className="bg-slate-900 rounded-3xl p-6 glow relative border-slate-700">
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-bold text-lg">实时行情</h3>
              <Button 
                variant="ghost" 
                size="sm" 
                onClick={refreshStocks}
                className="text-slate-400 hover:text-white hover:bg-slate-800"
              >
                <svg className={cn("w-4 h-4 mr-1", isUpdating && "animate-spin")} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                </svg>
                刷新
              </Button>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {stocks.map((stock) => (
                <StockCard 
                  key={stock.symbol} 
                  stock={stock} 
                  isUpdating={isUpdating}
                />
              ))}
            </div>
          </Card>
        </div>
      </div>
    </section>
  )
}

import { cn } from '@/lib/utils'
