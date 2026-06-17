# MarketFlow - 全球市场数据基础设施

基于 React + TypeScript + Vite + Tailwind CSS + Shadcn UI 构建的现代化金融数据平台。

## 技术栈

- **前端框架**: React 18 + TypeScript
- **构建工具**: Vite 5
- **样式方案**: Tailwind CSS
- **UI组件**: Shadcn UI
- **路由管理**: React Router DOM
- **类型安全**: TypeScript

## 项目架构

```
src/
├── components/           # 组件层
│   ├── ui/              # 通用UI组件
│   │   ├── button.tsx
│   │   ├── card.tsx
│   │   └── badge.tsx
│   ├── Navbar.tsx       # 导航栏组件
│   ├── Footer.tsx       # 页脚组件
│   ├── StockCard.tsx    # 股票卡片组件
│   ├── MarketCoverageCard.tsx  # 市场覆盖卡片
│   └── PricingCard.tsx  # 价格卡片组件
├── sections/            # 页面区块层
│   ├── Hero.tsx         # Hero区域
│   ├── MarketCoverage.tsx  # 市场覆盖区域
│   ├── ApiDemo.tsx      # API演示区域
│   └── Pricing.tsx      # 价格方案区域
├── pages/               # 页面组件层
│   ├── Home.tsx         # 首页
│   ├── Products.tsx     # 产品页
│   ├── Api.tsx          # API页
│   ├── Pricing.tsx      # 价格页
│   └── Docs.tsx         # 文档页
├── hooks/              # 业务逻辑层（Hooks）
│   └── useStockData.ts # 股票数据管理Hook
├── data/               # 数据层
│   └── mockData.ts     # 模拟数据
├── types/              # 类型定义层
│   └── index.ts        # TypeScript类型定义
├── lib/                # 工具层
│   └── utils.ts        # 工具函数
├── App.tsx             # 主应用组件
├── main.tsx            # 入口文件
└── index.css           # 全局样式
```

## 快速开始

### 安装依赖

```bash
npm install
```

### 启动开发服务器

```bash
npm run dev
```

访问 http://localhost:5173 查看效果。

### 构建生产版本

```bash
npm run build
```

### 预览生产版本

```bash
npm run preview
```

## 功能特性

### 首页
- 实时股票数据展示（3秒自动更新）
- 市场覆盖范围介绍
- API演示
- 价格方案展示

### 产品页 (/products)
- 产品详细介绍
- 核心优势展示
- 产品网格卡片

### API文档页 (/api)
- API目录导航
- 端点详细说明
- 代码示例

### 价格页 (/pricing)
- 三种价格方案
- 月付/年付切换
- 功能对比表

### 文档中心 (/docs)
- 文档分类导航
- 快速链接
- 帮助支持

## 自定义 Tailwind 配置

项目配置了自定义的深色主题，可在 `tailwind.config.js` 中调整。

## Shadcn UI 组件

项目集成了 Shadcn UI 组件库，可通过以下方式添加新组件：

```bash
# 复制所需的组件到 src/components/ui/
```

## 目录说明

- **components/ui/**: 存放可复用的UI基础组件
- **components/**: 存放业务组件
- **sections/**: 存放页面的大型区块
- **pages/**: 存放完整的页面组件
- **hooks/**: 存放自定义 React Hooks
- **data/**: 存放数据相关文件
- **types/**: 存放 TypeScript 类型定义
- **lib/**: 存放工具函数

## 开发规范

1. 保持组件的单一职责
2. 使用 TypeScript 进行类型安全
3. 遵循 Tailwind CSS 的原子化设计
4. 组件命名使用 PascalCase
5. 文件命名与组件名保持一致

## License

MIT
