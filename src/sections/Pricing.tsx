import PricingCard from '@/components/PricingCard'
import { pricingPlans } from '@/data/mockData'

export default function Pricing() {
  return (
    <section className="max-w-7xl mx-auto px-6 py-24">
      <div className="text-center mb-16">
        <h2 className="text-4xl font-bold mb-4">简单透明的价格</h2>
        <p className="text-slate-400 text-xl max-w-2xl mx-auto">
          选择适合你的方案，随时可以升级或降级
        </p>
      </div>
      <div className="grid md:grid-cols-3 gap-8">
        {pricingPlans.map((plan, index) => (
          <div 
            key={plan.id}
            style={{ animationDelay: `${index * 150}ms` }}
            className="animate-fade-in-up"
          >
            <PricingCard plan={plan} />
          </div>
        ))}
      </div>
    </section>
  )
}
