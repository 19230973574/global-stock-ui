import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import type { PricingPlan } from '@/types'

interface PricingCardProps {
  plan: PricingPlan
}

export default function PricingCard({ plan }: PricingCardProps) {
  return (
    <Card className={cn(
      "rounded-3xl overflow-hidden transition-all duration-300 hover:transform hover:-translate-y-2",
      plan.popular 
        ? "bg-blue-600 text-white border-blue-500 shadow-2xl shadow-blue-500/25"
        : "bg-slate-900 border-slate-800"
    )}>
      <CardHeader className="p-8 pb-4">
        {plan.popular && (
          <Badge className="mb-4 bg-white/20 hover:bg-white/30 text-white border-none">最受欢迎</Badge>
        )}
        <CardTitle className="text-2xl">{plan.name}</CardTitle>
        <div className="text-5xl font-bold mt-4">{plan.price}</div>
        {plan.price !== '定制' && <span className="text-sm opacity-75">/月</span>}
      </CardHeader>
      <CardContent className="p-8 pt-0">
        <ul className="space-y-3 mb-8">
          {plan.features.map((feature, index) => (
            <li key={index} className="flex items-center gap-2">
              <svg className="w-5 h-5 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              {feature}
            </li>
          ))}
        </ul>
        <Button className={cn(
          "w-full py-6 text-base",
          plan.popular 
            ? "bg-white text-blue-600 hover:bg-slate-100"
            : "bg-blue-600 hover:bg-blue-700"
        )}>
          立即购买
        </Button>
      </CardContent>
    </Card>
  )
}

import { cn } from '@/lib/utils'
