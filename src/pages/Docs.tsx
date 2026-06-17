import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

const documentationSections = [
  {
    category: '快速开始',
    items: [
      { title: '注册账户', desc: '5分钟快速开始使用MarketFlow' },
      { title: '获取API Key', desc: '如何获取和管理您的API密钥' },
      { title: '第一个请求', desc: '发送您的第一个API请求' },
      { title: 'SDK安装', desc: '使用官方SDK快速集成' },
    ],
  },
  {
    category: 'API参考',
    items: [
      { title: '认证', desc: 'API认证方式详解' },
      { title: '错误处理', desc: '理解和处理API错误' },
      { title: '分页', desc: '处理大量数据的分页方法' },
      { title: '限流', desc: '了解API速率限制' },
    ],
  },
  {
    category: '教程',
    items: [
      { title: '实时行情', desc: '获取实时股票行情数据' },
      { title: '历史数据分析', desc: '分析历史数据进行回测' },
      { title: '因子投资', desc: '使用因子数据进行投资' },
      { title: '投资组合分析', desc: '分析您的投资组合表现' },
    ],
  },
  {
    category: 'SDK',
    items: [
      { title: 'JavaScript SDK', desc: 'JavaScript/TypeScript SDK文档' },
      { title: 'Python SDK', desc: 'Python SDK文档' },
      { title: 'Go SDK', desc: 'Go SDK文档' },
      { title: 'Java SDK', desc: 'Java SDK文档' },
    ],
  },
]

const quickLinks = [
  { title: 'API参考', href: '/api', icon: '📡' },
  { title: '价格方案', href: '/pricing', icon: '💰' },
  { title: '社区论坛', href: '#', icon: '👥' },
  { title: '状态页面', href: '#', icon: '🟢' },
]

export default function Docs() {
  const [, setActiveSection] = useState(0)

  return (
    <div className="gridbg min-h-screen bg-[#030712] text-[#f8fafc]">
      <Navbar />
      <main className="pt-24 pb-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h1 className="text-5xl font-bold mb-6">文档中心</h1>
            <p className="text-slate-400 text-xl max-w-3xl mx-auto">
              从入门到精通，这里有您需要的所有文档和资源
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-6 mb-16">
            {quickLinks.map((link, index) => (
              <Link key={index} to={link.href}>
                <Card className="bg-slate-900 border-slate-800 hover:border-blue-500/50 transition-all duration-300 hover:transform hover:-translate-y-1 cursor-pointer">
                  <CardContent className="p-6 text-center">
                    <div className="text-4xl mb-3">{link.icon}</div>
                    <h3 className="font-bold text-lg">{link.title}</h3>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>

          <div className="grid lg:grid-cols-4 gap-8">
            <div className="lg:col-span-1">
              <div className="bg-slate-900 rounded-2xl p-6 sticky top-24">
                <h3 className="font-bold text-lg mb-6">文档目录</h3>
                <nav className="space-y-6">
                  {documentationSections.map((section, secIndex) => (
                    <div key={secIndex}>
                      <h4 className="text-sm font-semibold text-slate-400 mb-3">{section.category}</h4>
                      <ul className="space-y-2">
                        {section.items.map((item, itemIndex) => (
                          <li key={itemIndex}>
                            <button
                              onClick={() => setActiveSection(secIndex * 10 + itemIndex)}
                              className="w-full text-left px-3 py-2 rounded-lg hover:bg-slate-800 transition-colors text-sm text-slate-300 hover:text-white"
                            >
                              {item.title}
                            </button>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </nav>
              </div>
            </div>

            <div className="lg:col-span-3 space-y-8">
              {documentationSections.map((section, secIndex) => (
                <div key={secIndex}>
                  <h2 className="text-3xl font-bold mb-8">{section.category}</h2>
                  <div className="grid md:grid-cols-2 gap-6">
                    {section.items.map((item, itemIndex) => (
                      <Card key={itemIndex} className="bg-slate-900 border-slate-800 hover:border-blue-500/30 transition-colors cursor-pointer">
                        <CardHeader>
                          <CardTitle className="text-xl">{item.title}</CardTitle>
                        </CardHeader>
                        <CardContent>
                          <p className="text-slate-400">{item.desc}</p>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>
              ))}

              <Card className="bg-slate-900 border-slate-800">
                <CardHeader>
                  <CardTitle>需要帮助？</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-slate-400">
                    如果您在文档中找不到答案，可以通过以下方式获取帮助：
                  </p>
                  <ul className="space-y-2 text-slate-300">
                    <li className="flex items-center gap-2">
                      <span>📧</span> 邮件支持：support@marketflow.com
                    </li>
                    <li className="flex items-center gap-2">
                      <span>💬</span> 社区论坛
                    </li>
                    <li className="flex items-center gap-2">
                      <span>📞</span> 企业客户专属支持
                    </li>
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
