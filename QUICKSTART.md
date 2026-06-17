# 快速启动指南

## 方式一：使用技能创建（推荐）

当你需要创建类似的项目时，直接调用：

```
使用 create-react-marketflow-app 技能创建项目
```

## 方式二：手动复制项目结构

1. 复制整个 `global-stock-ui` 目录
2. 更新 `package.json` 中的项目名称
3. 运行 `npm install`
4. 运行 `npm run dev`

## 项目核心文件

### 必须包含的核心文件

```
├── package.json              # 依赖配置
├── vite.config.ts            # Vite 配置
├── tsconfig.json            # TypeScript 配置
├── tailwind.config.js       # Tailwind CSS 配置
├── postcss.config.js        # PostCSS 配置
├── index.html               # HTML 入口
├── src/
│   ├── main.tsx             # React 入口
│   ├── App.tsx              # 主应用（路由配置）
│   ├── index.css            # 全局样式
│   ├── lib/utils.ts         # 工具函数
│   ├── types/index.ts       # 类型定义
│   ├── components/ui/       # Shadcn UI 组件
│   ├── components/Navbar.tsx
│   ├── components/Footer.tsx
│   ├── pages/               # 页面组件
│   └── hooks/               # 自定义 Hooks
```

## 自定义修改

### 修改主题颜色

编辑 `tailwind.config.js` 中的 `theme.extend.colors` 配置。

### 添加新页面

1. 在 `src/pages/` 创建新页面组件
2. 在 `src/App.tsx` 中添加路由
3. 在 `src/components/Navbar.tsx` 中添加导航链接

### 添加新组件

1. 在 `src/components/` 创建组件
2. 在需要的地方导入使用

### 添加新的 UI 组件

复制 Shadcn UI 组件到 `src/components/ui/` 目录。
