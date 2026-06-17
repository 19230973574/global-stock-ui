import { Link, useLocation } from 'react-router-dom'
import { Button } from '@/components/ui/button'

export default function Navbar() {
  const location = useLocation()

  const isActive = (path: string) => location.pathname === path

  return (
    <nav className="border-b border-slate-800 sticky top-0 z-50 bg-[#030712]/80 backdrop-blur-lg">
      <div className="max-w-7xl mx-auto px-6 py-5 flex justify-between items-center">
        <Link to="/" className="flex items-center gap-2">
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
            <span className="text-white font-bold">M</span>
          </div>
          <span className="font-bold text-xl">MarketFlow</span>
        </Link>
        <div className="hidden md:flex items-center space-x-8 text-slate-300">
          <Link
            to="/products"
            className={cn(
            "transition-colors",
            isActive('/products') ? "text-white font-semibold" : "hover:text-white"
          )}
          >
            产品
          </Link>
          <Link
            to="/api"
            className={cn(
            "transition-colors",
            isActive('/api') ? "text-white font-semibold" : "hover:text-white"
          )}
          >
            API
          </Link>
          <Link
            to="/pricing"
            className={cn(
            "transition-colors",
            isActive('/pricing') ? "text-white font-semibold" : "hover:text-white"
          )}
          >
            价格
          </Link>
          <Link
            to="/docs"
            className={cn(
            "transition-colors",
            isActive('/docs') ? "text-white font-semibold" : "hover:text-white"
          )}
          >
            文档
          </Link>
        </div>
        <div className="flex items-center gap-4">
          <Button variant="ghost" className="text-slate-300 hover:text-white">登录</Button>
          <Button className="bg-blue-600 hover:bg-blue-700">开始使用</Button>
        </div>
      </div>
    </nav>
  )
}

import { cn } from '@/lib/utils'
