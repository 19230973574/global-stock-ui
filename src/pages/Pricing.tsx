import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

const plans = [
  {
    id: 'starter',
    name: '入门版',
    price: { monthly: '$29', yearly: '$24' },
    description: '适合个人投资者和开发者',
    features: [
      '美股基础数据',
      'ETF数据',
      '10,000 API调用/月',
      '社区支持',
      '标准延迟',
      '基础技术指标',
    ],
    limits: {
      requests: '10,000/月',
      symbols: '500',
      history: '1年',
    },
  },
  {
    id: 'pro',
    name: '专业版',
    price: { monthly: '$99', yearly: '$79' },
    description: '适合专业投资者和小型团队',
    features: [
      '实时行情数据',
      '基金持仓数据',
      '因子数据',
      '无限API调用',
      '邮件支持',
      '高级技术指标',
      '财务报表数据',
    ],
    limits: {
      requests: '无限',
      symbols: '5,000',
      history: '10年',
    },
    popular: true,
  },
  {
    id: 'enterprise',
    name: '机构版',
    price: { monthly: '定制', yearly: '定制' },
    description: '适合机构投资者和大型企业',
    features: [
      '全市场覆盖',
      'SLA 99.99%保障',
      '专属客户经理',
      '私有化部署选项',
      '定制化开发',
      '7x24小时支持',
      'API白标服务',
    ],
    limits: {
      requests: '无限',
      symbols: '无限',
      history: '完整历史',
    },
  },
]

const featureComparison = [
  { feature: '美股数据', starter: true, pro: true, enterprise: true },
  { feature: 'A股数据', starter: false, pro: true, enterprise: true },
  { feature: 'ETF数据', starter: true, pro: true, enterprise: true },
  { feature: '基金数据', starter: false, pro: true, enterprise: true },
  { feature: '因子数据', starter: false, pro: true, enterprise: true },
  { feature: '实时行情', starter: false, pro: true, enterprise: true },
  { feature: '技术支持', starter: '社区', pro: '邮件', enterprise: '7x24' },
  { feature: 'SLA保障', starter: '99.9%', pro: '99.95%', enterprise: '99.99%' },
]

export default function PricingPage() {
  const [isYearly, setIsYearly] = useState(false)

  return (
    <div className="gridbg min-h-screen bg-[#030712] text-[#f8fafc]">
      <Navbar />
      <main className="pt-24 pb-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h1 className="text-5xl font-bold mb-6">简单透明的价格</h1>
            <p className="text-slate-400 text-xl max-w-3xl mx-auto mb-8">
              选择适合你的方案，随时可以升级或降级
            </p>
            <div className="flex items-center justify-center gap-4">
              <span className={cn("text-sm", !isYearly && "text-white font-semibold", isYearly && "text-slate-400")}>月付</span>
              <button
                onClick={() => setIsYearly(!isYearly)}
                className="relative w-14 h-7 bg-slate-700 rounded-full transition-colors"
              >
                <div className={cn(
                  "absolute top-1 left-1 w-5 h-5 bg-white rounded-full transition-transform",
                  isYearly && "translate-x-7"
                )} />
              </button>
              <span className={cn("text-sm", isYearly && "text-white font-semibold", !isYearly && "text-slate-400")}>
                年付 <span className="text-green-400">省20%</span>
              </span>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-20">
            {plans.map((plan) => (
              <Card
                key={plan.id}
                className={cn(
                  "rounded-3xl overflow-hidden transition-all duration-300",
                  plan.popular
                    ? "bg-blue-600 text-white border-blue-500 shadow-2xl shadow-blue-500/25 scale-105"
                    : "bg-slate-900 border-slate-800 hover:border-slate-700"
                )}
              >
                <CardHeader className="p-8 pb-4">
                  {plan.popular && (
                    <Badge className="mb-4 bg-white/20 hover:bg-white/30 text-white border-none">最受欢迎</Badge>
                  )}
                  <CardTitle className="text-2xl">{plan.name}</CardTitle>
                  <p className="text-slate-400 dark:text-slate-300 mt-2">{plan.description}</p>
                  <div className="mt-6">
                    <span className="text-5xl font-bold">{isYearly ? plan.price.yearly : plan.price.monthly}</span>
                    {plan.price.monthly !== '定制' && (
                      <span className={cn("text-sm ml-2", plan.popular ? "text-slate-200" : "text-slate-400")}>/月</span>
                    )}
                  </div>
                </CardHeader>
                <CardContent className="p-8 pt-0">
                  <ul className="space-y-4 mb-8">
                    {plan.features.map((feature, i) => (
                      <li key={i} className="flex items-center gap-3">
                        <svg className={cn("w-5 h-5 flex-shrink-0", plan.popular ? "text-green-300" : "text-green-400")} fill="none" stroke="currentColor" viewBox="0 0 24 24">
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
                    {plan.id === 'enterprise' ? '联系销售' : '立即购买'}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="mb-20">
            <h2 className="text-3xl font-bold text-center mb-12">功能对比</h2>
            <div className="overflow-x-auto">
              <Card className="bg-slate-900 border-slate-800">
                <CardContent className="p-0">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-slate-800">
                        <th className="text-left p-6 font-semibold">功能</th>
                        {plans.map(plan => (
                          <th key={plan.id} className="text-center p-6 font-semibold">{plan.name}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {featureComparison.map((item, index) => (
                        <tr key={index} className="border-b border-slate-800 last:border-0">
                          <td className="p-6">{item.feature}</td>
                          <td className="p-6 text-center">
                            {typeof item.starter === 'boolean' ? (
                              item.starter ? (
                                <svg className="w-6 h-6 mx-auto text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                </svg>
                              ) : (
                                <span className="text-slate-500">—</span>
                              )
                            ) : (
                              <span className="text-slate-400">{item.starter}</span>
                            )}
                          </td>
                          <td className="p-6 text-center">
                            {typeof item.pro === 'boolean' ? (
                              item.pro ? (
                                <svg className="w-6 h-6 mx-auto text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                </svg>
                              ) : (
                                <span className="text-slate-500">—</span>
                              )
                            ) : (
                              <span className="text-slate-400">{item.pro}</span>
                            )}
                          </td>
                          <td className="p-6 text-center">
                            {typeof item.enterprise === 'boolean' ? (
                              item.enterprise ? (
                                <svg className="w-6 h-6 mx-auto text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                </svg>
                              ) : (
                                <span className="text-slate-500">—</span>
                              )
                            ) : (
                              <span className="text-slate-400">{item.enterprise}</span>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </CardContent>
              </Card>
            </div>
          </div>

          <div className="bg-slate-900 rounded-3xl p-12 text-center">
            <h2 className="text-3xl font-bold mb-4">还有其他问题？</h2>
            <p className="text-slate-400 text-lg mb-8 max-w-2xl mx-auto">
              我们的销售团队可以根据您的具体需求提供定制化解决方案
            </p>
            <div className="flex gap-4 justify-center flex-wrap">
              <Button className="bg-blue-600 px-8 py-6 h-auto text-lg">联系销售</Button>
              <Button variant="outline" className="px-8 py-6 h-auto text-lg">查看常见问题</Button>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}

import { cn } from '@/lib/utils'
