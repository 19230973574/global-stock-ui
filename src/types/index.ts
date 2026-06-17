export interface Stock {
  symbol: string
  name?: string
  price: number
  change: number
  changePercent: number
  volume: number
}

export interface MarketCoverage {
  id: string
  title: string
  icon: string
  description: string
}

export interface PricingPlan {
  id: string
  name: string
  price: string
  features: string[]
  popular?: boolean
}
