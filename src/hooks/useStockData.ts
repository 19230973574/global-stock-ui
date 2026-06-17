import { useState, useEffect, useCallback } from 'react'
import type { Stock } from '@/types'
import { mockStocks } from '@/data/mockData'

export function useStockData() {
  const [stocks, setStocks] = useState<Stock[]>(mockStocks)
  const [isUpdating, setIsUpdating] = useState(false)

  const updateStockPrice = useCallback((stock: Stock): Stock => {
    const volatility = 0.002
    const change = stock.price * volatility * (Math.random() * 2 - 1)
    const newPrice = Math.max(stock.price + change, 0.01)
    const newChange = newPrice - (stock.price - stock.change)
    const newChangePercent = (newChange / (stock.price - stock.change)) * 100

    return {
      ...stock,
      price: Number(newPrice.toFixed(2)),
      change: Number(newChange.toFixed(2)),
      changePercent: Number(newChangePercent.toFixed(2)),
    }
  }, [])

  const refreshStocks = useCallback(() => {
    setIsUpdating(true)
    setTimeout(() => {
      setStocks(prev => prev.map(updateStockPrice))
      setIsUpdating(false)
    }, 300)
  }, [updateStockPrice])

  useEffect(() => {
    const interval = setInterval(() => {
      refreshStocks()
    }, 3000)

    return () => clearInterval(interval)
  }, [refreshStocks])

  return {
    stocks,
    isUpdating,
    refreshStocks,
  }
}
