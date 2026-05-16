# Visual Drag Demo

基于 Vue3 + Vite 的可视化拖拽编辑器。

## 技术栈

- **Vue 3** - 渐进式 JavaScript 框架（Composition API）
- **Vite 5** - 新一代前端构建工具
- **Pinia** - Vue3 状态管理
- **Element Plus** - UI 组件库
- **ECharts** - 数据可视化图表

## 功能特性

- ✅ 拖拽式页面构建
- ✅ 10+ 可视化组件（文本、按钮、图形、表格、图表等）
- ✅ 组件缩放、旋转、对齐
- ✅ 快捷键操作（复制、粘贴、撤销、重做）
- ✅ 组件联动与动画
- ✅ 数据动态请求
- ✅ 暗色主题切换
- ✅ 本地持久化存储

## 快速开始

```bash
# 安装依赖
npm install

# 启动开发服务器
npm run dev

# 构建生产版本
npm run build
```

## 项目结构

```
src/
├── components/           # 通用组件
│   └── Editor/         # 编辑器核心组件
├── custom-component/    # 业务组件
│   ├── VText/         # 文本组件
│   ├── VButton/       # 按钮组件
│   ├── VChart/        # 图表组件
│   └── ...
├── store/              # Pinia 状态管理
├── utils/              # 工具函数
└── views/             # 页面视图
```

## 操作指南

### 基础操作
- **拖拽组件**：从左侧列表拖入画布
- **选中组件**：点击画布上的组件
- **移动组件**：拖动选中的组件
- **删除组件**：选中后按 `Delete` 键

### 快捷键
- `Ctrl + C` - 复制
- `Ctrl + V` - 粘贴
- `Ctrl + X` - 剪切
- `Ctrl + Z` - 撤销
- `Ctrl + Y` - 重做
- `Delete` - 删除选中组件
- `Ctrl + S` - 保存到本地

### 组件操作
- **缩放**：拖动组件边缘控制点
- **旋转**：拖动组件顶部的旋转图标
- **对齐**：移动时会自动显示对齐辅助线

## 浏览器支持

- Chrome 80+
- Firefox 75+
- Safari 13+
- Edge 80+

## License

MIT
