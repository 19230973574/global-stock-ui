import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import { marketCoverageData } from '@/data/mockData'

export default function Products() {
  return (
    <div className="gridbg min-h-screen bg-[#030712] text-[#f8fafc]">
      <Navbar />
      <main className="pt-24 pb-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h1 className="text-5xl font-bold mb-6">产品与服务</h1>
            <p className="text-slate-400 text-xl max-w-3xl mx-auto">
              从实时行情到深度分析，MarketFlow提供全面的市场数据解决方案
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
            {marketCoverageData.map((item) => (
              <Card key={item.id} className="bg-slate-900 border-slate-800 hover:border-blue-500/50 transition-all duration-300 group">
                <CardHeader>
                  <div className="text-5xl mb-4 group-hover:scale-110 transition-transform duration-300">
                    {item.icon}
                  </div>
                  <CardTitle className="text-2xl">{item.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-slate-400 mb-6">{item.description}</p>
                  <Button variant="outline" className="w-full">了解更多</Button>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="bg-slate-900 rounded-3xl p-12 mb-16">
            <h2 className="text-3xl font-bold mb-8 text-center">核心优势</h2>
            <div className="grid md:grid-cols-3 gap-8">
              {[
                { title: '实时性', desc: '毫秒级数据推送，与交易所同步' },
                { title: '可靠性', desc: '99.99%可用性SLA保障' },
                { title: '易用性', desc: '简洁API设计，5分钟快速集成' },
              ].map((feature, index) => (
                <div key={index} className="text-center">
                  <div className="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
                    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                  <p className="text-slate-400">{feature.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="text-center">
            <h2 className="text-3xl font-bold mb-6">准备开始了吗？</h2>
            <p className="text-slate-400 text-lg mb-8">立即注册，享受7天免费试用</p>
            <div className="flex gap-4 justify-center">
              <Button className="bg-blue-600 px-8 py-6 h-auto text-lg">免费试用</Button>
              <Button variant="outline" className="px-8 py-6 h-auto text-lg">联系销售</Button>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
