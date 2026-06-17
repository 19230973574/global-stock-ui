export default function Footer() {
  return (
    <footer className="border-t border-slate-800 mt-16">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold">M</span>
              </div>
              <span className="font-bold text-xl">MarketFlow</span>
            </div>
            <p className="text-slate-400 text-sm">
              全球领先的市场数据基础设施提供商
            </p>
          </div>
          <div>
            <h4 className="font-bold mb-4">产品</h4>
            <ul className="space-y-2 text-slate-400 text-sm">
              <li><a href="#" className="hover:text-white transition-colors">美股API</a></li>
              <li><a href="#" className="hover:text-white transition-colors">A股API</a></li>
              <li><a href="#" className="hover:text-white transition-colors">基金数据</a></li>
              <li><a href="#" className="hover:text-white transition-colors">因子数据</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-4">资源</h4>
            <ul className="space-y-2 text-slate-400 text-sm">
              <li><a href="#" className="hover:text-white transition-colors">文档中心</a></li>
              <li><a href="#" className="hover:text-white transition-colors">API参考</a></li>
              <li><a href="#" className="hover:text-white transition-colors">示例代码</a></li>
              <li><a href="#" className="hover:text-white transition-colors">状态页面</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-4">公司</h4>
            <ul className="space-y-2 text-slate-400 text-sm">
              <li><a href="#" className="hover:text-white transition-colors">关于我们</a></li>
              <li><a href="#" className="hover:text-white transition-colors">博客</a></li>
              <li><a href="#" className="hover:text-white transition-colors">招聘</a></li>
              <li><a href="#" className="hover:text-white transition-colors">联系我们</a></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-slate-800 pt-8 text-slate-500 text-sm">
          © 2026 MarketFlow。保留所有权利。
        </div>
      </div>
    </footer>
  )
}
