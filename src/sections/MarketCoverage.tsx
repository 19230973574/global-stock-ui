import MarketCoverageCard from '@/components/MarketCoverageCard'
import { marketCoverageData } from '@/data/mockData'

export default function MarketCoverage() {
  return (
    <section className="max-w-7xl mx-auto px-6 py-24">
      <div className="text-center mb-16">
        <h2 className="text-4xl font-bold mb-4">全面市场覆盖</h2>
        <p className="text-slate-400 text-xl max-w-2xl mx-auto">
          从美股到A股，从ETF到因子数据，一站式获取所有你需要的市场数据
        </p>
      </div>
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        {marketCoverageData.map((item, index) => (
          <div 
            key={item.id}
            style={{ animationDelay: `${index * 100}ms` }}
            className="animate-fade-in-up"
          >
            <MarketCoverageCard item={item} />
          </div>
        ))}
      </div>
    </section>
  )
}
