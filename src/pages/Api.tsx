import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import { cn } from '@/lib/utils'

const apiEndpoints = [
  {
    category: '股票数据',
    endpoints: [
      { method: 'GET', path: '/v1/stocks/{symbol}', desc: '获取单只股票详情' },
      { method: 'GET', path: '/v1/stocks/quote', desc: '获取股票实时报价' },
      { method: 'GET', path: '/v1/stocks/history', desc: '获取历史行情数据' },
    ],
  },
  {
    category: '基金数据',
    endpoints: [
      { method: 'GET', path: '/v1/funds/{fundId}', desc: '获取基金详情' },
      { method: 'GET', path: '/v1/funds/holdings', desc: '获取基金持仓' },
      { method: 'GET', path: '/v1/funds/nav', desc: '获取基金净值' },
    ],
  },
  {
    category: 'ETF数据',
    endpoints: [
      { method: 'GET', path: '/v1/etf/{etfId}', desc: '获取ETF详情' },
      { method: 'GET', path: '/v1/etf/constituents', desc: '获取ETF成分股' },
    ],
  },
]

const codeExample = `// JavaScript 示例
import axios from 'axios';

const api = axios.create({
  baseURL: 'https://api.marketflow.com',
  headers: {
    'Authorization': 'Bearer YOUR_API_KEY',
    'Content-Type': 'application/json'
  }
});

// 获取股票详情
async function getStock(symbol) {
  try {
    const response = await api.get('/v1/stocks/' + symbol);
    console.log(response.data);
    return response.data;
  } catch (error) {
    console.error('获取股票数据失败:', error);
  }
}

// 获取实时报价
async function getQuote(symbol) {
  const response = await api.get('/v1/stocks/quote', {
    params: { symbol }
  });
  return response.data;
}`;

export default function Api() {
  const [, setSelectedEndpoint] = useState(0);

  return (
    <div className="gridbg min-h-screen bg-[#030712] text-[#f8fafc]">
      <Navbar />
      <main className="pt-24 pb-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h1 className="text-5xl font-bold mb-6">API 文档</h1>
            <p className="text-slate-400 text-xl max-w-3xl mx-auto">
              简洁、强大、易于集成的API。完整的RESTful设计，详尽的文档支持。
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-1">
              <div className="bg-slate-900 rounded-2xl p-6 sticky top-24">
                <h3 className="font-bold text-lg mb-4">API 目录</h3>
                <div className="space-y-6">
                  {apiEndpoints.map((category, catIndex) => (
                    <div key={catIndex}>
                      <h4 className="text-sm font-semibold text-slate-400 mb-2">{category.category}</h4>
                      <ul className="space-y-2">
                        {category.endpoints.map((endpoint, endIndex) => (
                          <li key={endIndex}>
                            <button
                              onClick={() => setSelectedEndpoint(endIndex)}
                              className="w-full text-left px-3 py-2 rounded-lg hover:bg-slate-800 transition-colors text-sm"
                            >
                              <span className="text-blue-400 font-mono mr-2">{endpoint.method}</span>
                              {endpoint.desc}
                            </button>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="lg:col-span-2 space-y-8">
              {apiEndpoints.map((category, catIndex) => (
                <Card key={catIndex} className="bg-slate-900 border-slate-800">
                  <CardHeader>
                    <CardTitle>{category.category}</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    {category.endpoints.map((endpoint, endIndex) => (
                      <div key={endIndex} className="border-b border-slate-800 pb-6 last:border-0">
                        <div className="flex items-center gap-3 mb-4">
                          <span className={cn(
                            "px-3 py-1 rounded-full text-xs font-bold",
                            endpoint.method === 'GET' ? "bg-green-500/20 text-green-400" :
                            endpoint.method === 'POST' ? "bg-blue-500/20 text-blue-400" :
                            "bg-yellow-500/20 text-yellow-400"
                          )}>
                            {endpoint.method}
                          </span>
                          <code className="text-sm font-mono text-slate-300">{endpoint.path}</code>
                        </div>
                        <p className="text-slate-400 text-sm">{endpoint.desc}</p>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              ))}

              <Card className="bg-slate-900 border-slate-800">
                <CardHeader>
                  <CardTitle>代码示例</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="bg-black rounded-xl p-6 overflow-auto">
                    <pre className="text-sm font-mono text-slate-300">
                      <code>{codeExample}</code>
                    </pre>
                  </div>
                </CardContent>
              </Card>

              <div className="flex gap-4 pt-4">
                <Button className="bg-blue-600">获取 API Key</Button>
                <Button variant="outline">查看完整文档</Button>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
