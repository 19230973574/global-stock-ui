import type { Stock, MarketCoverage, PricingPlan } from '@/types'

export const mockStocks: Stock[] = [
  { symbol: 'NVDA', name: 'NVIDIA', price: 142.31, change: 2.11, changePercent: 2.31, volume: 12345678 },
  { symbol: 'TSLA', name: 'Tesla', price: 238.45, change: -2.76, changePercent: -1.14, volume: 9876543 },
  { symbol: 'META', name: 'Meta', price: 485.22, change: 5.18, changePercent: 1.08, volume: 7654321 },
  { symbol: 'PLTR', name: 'Palantir', price: 21.89, change: 0.82, changePercent: 3.91, volume: 4567890 },
]

export const marketCoverageData: MarketCoverage[] = [
  { id: 'us-stocks', title: '美股', icon: '🇺🇸', description: '覆盖6000+美股实时数据' },
  { id: 'a-stocks', title: 'A股', icon: '🇨🇳', description: '沪深300、中证500等核心指数' },
  { id: 'etf', title: 'ETF数据', icon: '📈', description: '全市场ETF产品详情与持仓' },
  { id: 'funds', title: '基金持仓', icon: '💼', description: '公募、私募基金持仓追踪' },
  { id: 'factors', title: '因子数据', icon: '⚡', description: '多因子量化投资数据' },
  { id: 'financials', title: '财务数据', icon: '📊', description: '上市公司财务报表数据' },
  { id: 'alternative', title: '另类数据', icon: '🔍', description: '卫星、电商、供应链等另类数据' },
  { id: 'ai-agent', title: 'AI代理API', icon: '🤖', description: '智能投研AI代理服务' },
]

export const pricingPlans: PricingPlan[] = [
  {
    id: 'starter',
    name: '入门版',
    price: '$29',
    features: ['美股数据', 'ETF数据', '10,000 API调用/月', '社区支持'],
  },
  {
    id: 'pro',
    name: '专业版',
    price: '$99',
    features: ['实时行情', '基金数据', '因子数据', '无限API调用', '邮件支持'],
    popular: true,
  },
  {
    id: 'enterprise',
    name: '机构版',
    price: '定制',
    features: ['全市场覆盖', 'SLA保障', '专属客户经理', '私有化部署', '定制化开发'],
  },
]
