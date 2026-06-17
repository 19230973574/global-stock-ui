export default function ApiDemo() {
  return (
    <section className="max-w-7xl mx-auto px-6 py-24">
      <div className="text-center mb-12">
        <h2 className="text-4xl font-bold mb-4">开发者优先API</h2>
        <p className="text-slate-400 text-xl">简洁、强大、易于集成的API设计</p>
      </div>
      <div className="relative">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-500/10 to-purple-500/10 rounded-3xl blur-xl"></div>
        <div className="bg-black rounded-3xl p-8 overflow-auto relative border border-slate-800">
          <div className="flex items-center gap-2 mb-6">
            <div className="w-3 h-3 rounded-full bg-red-500"></div>
            <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
            <div className="w-3 h-3 rounded-full bg-green-500"></div>
            <span className="ml-4 text-slate-500 text-sm">api-demo.js</span>
          </div>
          <pre className="text-slate-300 font-mono text-sm leading-relaxed">
            <code>
              <span className="text-blue-400">GET</span> <span className="text-green-400">/v1/stocks/NVDA</span>
              <br /><br />
              <span className="text-purple-400">{'{'}</span>
              <br />  <span className="text-yellow-300">"symbol"</span>: <span className="text-green-300">"NVDA"</span>,
              <br />  <span className="text-yellow-300">"price"</span>: <span className="text-orange-400">142.31</span>,
              <br />  <span className="text-yellow-300">"change"</span>: <span className="text-orange-400">2.11</span>,
              <br />  <span className="text-yellow-300">"volume"</span>: <span className="text-orange-400">12345678</span>
              <br /><span className="text-purple-400">{'}'}</span>
              <br /><br />
              <span className="text-blue-400">GET</span> <span className="text-green-400">/v1/funds/holdings/ARKK</span>
              <br />
              <span className="text-blue-400">GET</span> <span className="text-green-400">/v1/etf/constituents/QQQ</span>
              <br />
              <span className="text-blue-400">GET</span> <span className="text-green-400">/v1/factors/momentum/AAPL</span>
            </code>
          </pre>
        </div>
      </div>
    </section>
  )
}
