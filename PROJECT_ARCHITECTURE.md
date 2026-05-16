# Visual Drag Demo - Vue3 + Vite 重构版

## 项目概述

这是一个基于 **Vue3 + Vite + Pinia + Element Plus** 的可视化拖拽编辑器，用于通过拖拽方式快速构建页面布局。重构自原 Vue2 + Vuex 版本，采用了最新的 Vue3 Composition API 和 Vite 构建工具。

---

## 一、项目技术栈

### 1.1 核心技术
- **Vue 3.4+** - 渐进式 JavaScript 框架，使用 Composition API
- **Vite 5.0+** - 新一代前端构建工具，开发体验极佳
- **Pinia** - Vue3 官方推荐的状态管理库（Vuex 的继任者）
- **Vue Router 4** - Vue3 官方路由管理器
- **Element Plus** - 基于 Vue 3 的组件库

### 1.2 功能依赖
- **ECharts** - 图表可视化库
- **vue-echarts** - ECharts 的 Vue 3 封装
- **nanoid** - 轻量级唯一 ID 生成器
- **mathjs** - 数学计算库（用于组件缩放计算）
- **ace-builds** - 代码编辑器（用于图表数据编辑）

### 1.3 开发依赖
- **Sass** - CSS 预处理器
- **@vitejs/plugin-vue** - Vite 的 Vue 3 插件

---

## 二、项目目录结构

```
low-code-engine/
├── public/                     # 静态资源目录
├── src/
│   ├── assets/                 # 静态资源
│   │   ├── iconfont/          # 字体图标
│   │   ├── hero.png           # 示例图片
│   │   └── vue.svg            # Logo
│   ├── components/             # 全局通用组件
│   │   ├── Editor/            # 编辑器核心组件
│   │   │   ├── index.vue      # 编辑器主组件（画布）
│   │   │   ├── Shape.vue      # 组件包装器（选中/移动/缩放/旋转）
│   │   │   ├── Grid.vue       # 网格背景
│   │   │   ├── MarkLine.vue   # 对齐辅助线
│   │   │   ├── Area.vue       # 框选区域
│   │   │   ├── ContextMenu.vue # 右键菜单
│   │   │   ├── GroupComponentBox.vue # 组合组件边框
│   │   │   ├── Preview.vue     # 预览模式组件
│   │   │   └── ComponentWrapper.vue # 组件包装器
│   │   ├── ComponentList.vue   # 左侧组件列表（可拖拽）
│   │   ├── RealTimeComponentList.vue # 实时图层列表
│   │   ├── Toolbar.vue         # 顶部工具栏
│   │   ├── CanvasAttr.vue      # 画布属性面板
│   │   ├── AnimationList.vue   # 动画列表面板
│   │   ├── EventList.vue       # 事件列表面板
│   │   ├── AnimationSettingModal.vue # 动画设置弹窗
│   │   └── Modal.vue           # 通用弹窗组件
│   ├── custom-component/        # 自定义业务组件
│   │   ├── index.js            # 组件全局注册
│   │   ├── component-list.js   # 组件配置清单
│   │   ├── common/             # 通用业务组件
│   │   │   ├── CommonAttr.vue  # 通用属性面板
│   │   │   ├── OnEvent.vue     # 事件混入
│   │   │   ├── Request.vue      # 数据请求配置
│   │   │   └── Linkage.vue     # 组件联动配置
│   │   ├── VText/              # 文本组件
│   │   │   ├── Component.vue    # 渲染组件
│   │   │   └── Attr.vue        # 属性面板
│   │   ├── VButton/            # 按钮组件
│   │   ├── Picture/            # 图片组件
│   │   ├── RectShape/         # 矩形组件
│   │   ├── CircleShape/        # 圆形组件
│   │   ├── LineShape/          # 直线组件
│   │   ├── VTable/            # 表格组件
│   │   ├── VChart/            # 图表组件
│   │   ├── Group/             # 分组组件
│   │   └── svgs/              # SVG 图形组件
│   │       ├── SVGStar/       # 星形
│   │       └── SVGTriangle/   # 三角形
│   ├── store/                  # Pinia 状态管理
│   │   └── index.js           # 编辑器状态（整合9个模块）
│   ├── router/                 # 路由配置
│   │   └── index.js
│   ├── utils/                  # 工具函数
│   │   ├── eventBus.js         # 事件总线
│   │   ├── request.js          # HTTP 请求封装
│   │   ├── shortcutKey.js      # 快捷键管理
│   │   ├── style.js            # 样式处理
│   │   ├── utils.js            # 通用工具
│   │   ├── translate.js         # 坐标转换（旋转/缩放）
│   │   ├── generateID.js       # ID 生成
│   │   ├── toast.js            # 消息提示
│   │   ├── decomposeComponent.js # 组件拆分
│   │   ├── changeComponentsSizeWithScale.js # 缩放计算
│   │   ├── calculateComponentPositonAndSize.js # 位置大小计算
│   │   ├── runAnimation.js      # 动画执行
│   │   ├── animationClassData.js # 动画数据
│   │   ├── events.js           # 事件配置
│   │   └── attr.js             # 属性配置
│   ├── styles/                 # 全局样式
│   │   ├── reset.css          # CSS 重置
│   │   ├── global.scss         # 全局样式
│   │   ├── dark.scss          # 暗色主题
│   │   └── animate.scss        # 动画样式
│   ├── views/                  # 页面视图
│   │   └── Home.vue            # 首页（主编辑器页面）
│   ├── App.vue                 # 根组件
│   └── main.js                 # 应用入口
├── index.html                  # HTML 入口
├── package.json               # 依赖配置
├── vite.config.js            # Vite 配置
└── README.md                  # 项目说明
```

---

## 三、核心架构设计

### 3.1 整体架构图

```
┌─────────────────────────────────────────────────────────────────┐
│                         Home.vue (主视图)                        │
├──────────┬────────────────────────────────┬───────────────────┤
│ Toolbar  │           Center               │      Right Panel   │
│ (工具栏)  │         (编辑器)               │    (属性面板)      │
├──────────┼────────────────────────────────┼───────────────────┤
│Component │    ┌──────────────────────┐    │  CommonAttr      │
│  List    │    │    Editor/index.vue   │    │  (通用属性)       │
│(组件列表) │    │  ┌────────────────┐  │    │                  │
│          │    │  │   Grid.vue     │  │    │  AnimationList   │
│RealTime  │    │  ├────────────────┤  │    │  (动画列表)       │
│Component │    │  │  Shape.vue     │  │    │                  │
│  List    │    │  │  ┌──────────┐  │  │    │  EventList      │
│(图层列表) │    │  │  │Component │  │  │    │  (事件列表)       │
│          │    │  │  │ (业务)   │  │  │    │                  │
│          │    │  │  └──────────┘  │  │    │  CanvasAttr     │
│          │    │  ├────────────────┤  │    │  (画布属性)       │
│          │    │  │ MarkLine.vue  │  │    │                  │
│          │    │  ├────────────────┤  │    │                  │
│          │    │  │ Area.vue      │  │    │                  │
│          │    │  └────────────────┘  │    │                  │
│          │    │  ContextMenu.vue    │    │                  │
│          │    └──────────────────────┘    │                  │
├──────────┴────────────────────────────────┴───────────────────┤
│                     Pinia Store (状态管理)                     │
│  ┌─────────────────────────────────────────────────────────┐  │
│  │ componentData | curComponent | canvasStyleData          │  │
│  │ undo/redo | copy/paste | align | animation | lock      │  │
│  └─────────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────────┘
```

### 3.2 数据流设计

```
┌─────────────────┐
│   用户操作      │
│  (拖拽/点击)   │
└────────┬────────┘
         │
         ▼
┌─────────────────────────────────────────┐
│           事件处理                        │
│  handleDragOver / handleMouseDown       │
└────────────────┬────────────────────────┘
                 │
                 ▼
┌─────────────────────────────────────────┐
│           Pinia Store                    │
│  ┌───────────────────────────────────┐   │
│  │  setCurComponent()                │   │
│  │  addComponent()                    │   │
│  │  setShapeStyle()                  │   │
│  │  recordSnapshot()                 │   │
│  └───────────────────────────────────┘   │
└────────────────┬────────────────────────┘
                 │
                 ▼
┌─────────────────────────────────────────┐
│          响应式更新                       │
│  componentData / curComponent 变化        │
└────────────────┬────────────────────────┘
                 │
                 ▼
┌─────────────────────────────────────────┐
│          组件重新渲染                      │
│  Editor/index.vue 遍历 componentData     │
│  渲染对应的 Shape 和业务组件              │
└─────────────────────────────────────────┘
```

---

## 四、Pinia Store 设计（原9个Vuex模块整合）

### 4.1 Store 结构概览

```javascript
// src/store/index.js
export const useEditorStore = defineStore('editor', () => {
  // ========== 状态定义 ==========
  const snapshotData = ref([])        // 快照数据（用于撤销/重做）
  const snapshotIndex = ref(-1)
  const lastScale = ref(100)          // 上次缩放比例
  const editMode = ref('edit')        // 编辑/预览模式
  const canvasStyleData = ref({...})  // 画布样式
  const componentData = ref([])       // 组件列表
  const curComponent = ref(null)     // 当前选中组件
  const curComponentIndex = ref(null) // 当前选中索引
  const isClickComponent = ref(false) // 是否点击组件
  const rightList = ref(true)         // 右侧面板显示
  const isDarkMode = ref(false)       // 暗色模式
  const areaData = ref({...})         // 框选区域数据
  const editor = ref(null)            // 编辑器 DOM 引用
  const menuTop = ref(0)             # 右键菜单位置
  const menuLeft = ref(0)
  const menuShow = ref(false)
  const copyData = ref(null)          # 复制的数据
  const isCut = ref(false)            # 是否剪切模式

  // ========== 快照管理（snapshot模块）==========
  function undo() {}      // 撤销
  function redo() {}      // 重做
  function recordSnapshot() {}  // 记录快照

  // ========== 组件操作（compose模块）==========
  function addComponent() {}
  function deleteComponent() {}
  function setCurComponent() {}
  function setComponentData() {}

  // ========== 样式操作（animation/event/lock/align模块）==========
  function setShapeStyle() {}
  function setShapeSingleStyle() {}
  function setCanvasStyle() {}

  // ========== 对齐操作（align模块）==========
  function leftAlign() {}    // 左对齐
  function rightAlign() {}   // 右对齐
  function centerAlign() {}  // 水平居中
  function topAlign() {}     // 顶对齐
  function bottomAlign() {}  // 底对齐
  function middleAlign() {}  // 垂直居中
  function verticalSpacing() {}   // 垂直间距
  function horizontalSpacing() {} // 水平间距

  // ========== 层级操作（layer模块）==========
  function upComponent() {}    // 上移
  function downComponent() {}  // 下移
  function topComponent() {}   // 置顶
  function bottomComponent() {} // 置底

  // ========== 复制粘贴（copy模块）==========
  function copy() {}
  function paste() {}
  function cut() {}

  // ========== 锁定操作（lock模块）==========
  function lock() {}
  function unlock() {}

  // ========== 动画操作（animation模块）==========
  function addAnimation() {}
  function removeAnimation() {}
  function alterAnimation() {}

  // ========== 事件操作（event模块）==========
  function addEvent() {}
  function removeEvent() {}

  // ========== 右键菜单（contextmenu模块）==========
  function showContextMenu() {}
  function hideContextMenu() {}

  // ========== 辅助功能 ==========
  function setLastScale() {}
  function setClickComponentStatus() {}
  function setInEditorStatus() {}
  function isShowRightList() {}
  function toggleDarkMode() {}
  function setEditMode() {}
  function getEditor() {}
  function setAreaData() {}
})
```

### 4.2 快照机制（撤销/重做）

```javascript
// 快照记录
function recordSnapshot() {
  const copy = deepCopy(componentData.value)
  snapshotData.value[++snapshotIndex.value] = copy
  // 限制历史记录长度，防止内存溢出
  if (snapshotIndex.value < snapshotData.value.length - 1) {
    snapshotData.value = snapshotData.value.slice(0, snapshotIndex.value + 1)
  }
}

// 撤销
function undo() {
  if (snapshotIndex.value >= 0) {
    snapshotIndex.value--
    componentData.value = deepCopy(snapshotData.value[snapshotIndex.value]) || []
    // 同步更新当前选中组件
  }
}

// 重做
function redo() {
  if (snapshotIndex.value < snapshotData.value.length - 1) {
    snapshotIndex.value++
    componentData.value = deepCopy(snapshotData.value[snapshotIndex.value])
  }
}
```

---

## 五、组件设计

### 5.1 组件分类

```
自定义业务组件 (custom-component/)
├── 基础组件
│   ├── VText        # 文本
│   ├── VButton      # 按钮
│   ├── Picture      # 图片
│   └── LineShape    # 直线
│
├── 形状组件
│   ├── RectShape    # 矩形
│   ├── CircleShape  # 圆形
│   ├── SVGStar      # 星形
│   └── SVGTriangle  # 三角形
│
├── 数据组件
│   ├── VTable       # 表格
│   └── VChart       # 图表（ECharts）
│
└── 容器组件
    └── Group        # 分组容器（包含多个子组件）
```

### 5.2 组件配置结构

每个组件在 `component-list.js` 中定义，包含以下结构：

```javascript
{
  component: 'VText',           // 组件名称（必须与文件名对应）
  label: '文字',                 // 显示名称
  icon: 'wenben',               // 图标类名
  propValue: '双击编辑文字',     // 组件值
  request: {                     // 可选：数据请求配置
    method: 'GET',
    data: [],
    url: '',
    series: false,
    time: 1000,
    paramType: '',
    requestCount: 0,
  },
  style: {                       // 初始样式
    width: 200,
    height: 28,
    fontSize: 14,
    // ...其他样式属性
  },
  // 继承自 commonAttr
  animations: [],                // 动画列表
  events: {},                   // 事件列表
  groupStyle: {},               // 分组样式
  isLock: false,                // 锁定状态
  collapseName: 'style',         // 属性面板折叠状态
  linkage: {                     // 组件联动
    duration: 0,
    data: []
  }
}
```

### 5.3 组件通信机制

#### 5.3.1 父子组件通信

```vue
<!-- Editor/index.vue -->
<Shape
  v-for="(item, index) in componentData"
  :key="item.id"
  :default-style="item.style"
  :active="item.id === curComponent?.id"
  :element="item"
  :index="index"
>
  <component
    :is="item.component"
    :prop-value="item.propValue"
    :element="item"
    :request="item.request"
    @input="handleInput"
  />
</Shape>
```

#### 5.3.2 跨组件通信（事件总线）

```javascript
// eventBus.js - 事件总线
export const eventBus = {
  on(event, handler) { ... },
  off(event, handler) { ... },
  emit(event, ...args) { ... },
}

// 使用示例
// 触发：eventBus.$emit('v-click', componentId)
// 监听：eventBus.$on('v-click', onClick)
```

---

## 六、核心功能实现

### 6.1 拖拽系统

#### 6.1.1 组件拖入画布

```javascript
// ComponentList.vue - 拖拽开始
function handleDragStart(e) {
  e.dataTransfer.setData('index', e.target.dataset.index)
}

// Home.vue - 拖拽放置
function handleDrop(e) {
  e.preventDefault()
  const index = e.dataTransfer.getData('index')
  const component = deepCopy(componentList[index])
  component.style.top = e.clientY - rectInfo.top
  component.style.left = e.clientX - rectInfo.left
  component.id = generateID()
  editorStore.addComponent({ component })
  editorStore.recordSnapshot()
}
```

#### 6.1.2 组件移动

```javascript
// Shape.vue - 组件拖动
function handleMouseDownOnShape(e) {
  const pos = { ...props.defaultStyle }
  const startY = e.clientY
  const startX = e.clientX
  const startTop = Number(pos.top)
  const startLeft = Number(pos.left)

  const move = (moveEvent) => {
    pos.top = moveEvent.clientY - startY + startTop
    pos.left = moveEvent.clientX - startX + startLeft
    editorStore.setShapeStyle(pos)
    eventBus.$emit('move', isDownward, isRightward)  // 触发对齐线计算
  }

  const up = () => {
    editorStore.recordSnapshot()  // 记录快照
    document.removeEventListener('mousemove', move)
  }

  document.addEventListener('mousemove', move)
  document.addEventListener('mouseup', up)
}
```

### 6.2 对齐系统（MarkLine）

```javascript
// MarkLine.vue - 显示对齐辅助线
function showLine(isDownward, isRightward) {
  // 遍历所有其他组件
  components.forEach(component => {
    const curStyle = getComponentRotatedStyle(curComponent.value.style)
    const compStyle = getComponentRotatedStyle(component.style)

    // 检测各种对齐情况
    if (isNearly(curStyle.top, compStyle.top)) {
      // 顶边对齐
      lineStatus.xt = true
    }
    if (isNearly(curStyle.bottom, compStyle.bottom)) {
      // 底边对齐
      lineStatus.xb = true
    }
    // ... 更多对齐检测
  })
}
```

### 6.3 缩放系统

```javascript
// Shape.vue - 8个控制点缩放
const pointList = ['lt', 't', 'rt', 'r', 'rb', 'b', 'lb', 'l']

function handleMouseDownOnPoint(point, e) {
  const style = { ...props.defaultStyle }
  const center = {
    x: style.left + style.width / 2,
    y: style.top + style.height / 2
  }

  // 根据控制点类型计算新的位置和尺寸
  calculateComponentPositonAndSize(
    point,           // 控制点
    style,           // 当前样式
    curPositon,      // 鼠标位置
    proportion,      // 宽高比
    needLockProportion,  // 是否锁定比例
    { center, curPoint, symmetricPoint }
  )
}
```

### 6.4 旋转系统

```javascript
// Shape.vue - 旋转实现
function handleRotate(e) {
  const rect = e.target.getBoundingClientRect()
  const centerX = rect.left + rect.width / 2
  const centerY = rect.top + rect.height / 2

  const rotateDegreeBefore = Math.atan2(startY - centerY, startX - centerX)

  const move = (moveEvent) => {
    const rotateDegreeAfter = Math.atan2(curY - centerY, curX - centerX)
    pos.rotate = startRotate + (rotateDegreeAfter - rotateDegreeBefore)
    editorStore.setShapeStyle(pos)
  }
}
```

---

## 七、编辑器布局

### 7.1 Home.vue 布局结构

```
┌────────────────────────────────────────────────────────────────┐
│                         Toolbar                                 │
│              [预览] [保存] [清空] [暗色模式切换]                 │
├──────────┬─────────────────────────────────────┬───────────────┤
│          │                                     │               │
│  Left    │           Center                    │    Right      │
│  Panel   │           (编辑器)                   │    Panel      │
│          │                                     │               │
│┌────────┐│  ┌─────────────────────────────┐   │  ┌─────────┐  │
││Component│  │                             │   │  │ 属性    │  │
││ List   │  │                             │   │  │ 面板    │  │
││(可拖拽) │  │      Editor                 │   │  │         │  │
│└────────┘  │      (画布区域)               │   │  │         │  │
│          │                             │   │  └─────────┘  │
│┌────────┐│                             │   │               │
││图层列表│  │                             │   │  ┌─────────┐  │
││        │  │                             │   │  │ 动画    │  │
│└────────┘  │                             │   │  │ 面板    │  │
│          │                             │   │  └─────────┘  │
│          │                             │   │               │
│          │                             │   │  ┌─────────┐  │
│          │                             │   │  │ 事件    │  │
│          │                             │   │  │ 面板    │  │
│          │                             │   │  └─────────┘  │
│          └─────────────────────────────┘   │               │
├──────────┴─────────────────────────────────┴───────────────┤
│                    [隐藏/显示左侧面板]  [隐藏/显示右侧面板]      │
└────────────────────────────────────────────────────────────────┘
```

---

## 八、样式系统

### 8.1 CSS 变量定义

```scss
// global.scss
:root {
  --main-bg-color: #f1f2f6;           // 主背景色
  --secondary-bg-color: #eef1f5;       // 次要背景色
  --text-color: #333;                  // 文本颜色
  --actived-text-color: #409EFF;       // 激活文本色
  --actived-bg-color: #ecf5ff;         // 激活背景色
  --border-color: #e4e7ed;             // 边框色
  --placeholder-text-color: #909399;    // 占位文本色
  --placeholder-bg-color: #f5f7fa;      // 占位背景色
  --button-text-color: #606266;        // 按钮文本色
  --ace-bg-color: #1f1f1f;             // ACE编辑器背景色
}

// 暗色主题
.dark {
  --main-bg-color: #1a1a1a;
  --secondary-bg-color: #2a2a2a;
  --text-color: #e0e0e0;
  --border-color: #404040;
}
```

---

## 九、快捷键系统

```javascript
// shortcutKey.js
const ctrlKey = 17
const vKey = 86      // 粘贴
const cKey = 67      // 复制
const xKey = 88      // 剪切
const zKey = 90      // 撤销
const yKey = 89      // 重做
const sKey = 83      // 保存
const dKey = 68      // 删除
const gKey = 71      // 组合
const bKey = 66      // 拆分
const lKey = 76      // 锁定
const uKey = 85      // 解锁
const pKey = 80      // 预览
const eKey = 69      // 清空

export function listenGlobalKeyDown() {
  window.onkeydown = (e) => {
    if (!isInEdiotr.value) return

    if (e.ctrlKey || e.metaKey) {
      if (keyCode === zKey) undo()
      if (keyCode === yKey) redo()
      if (keyCode === cKey) copy()
      if (keyCode === vKey) paste()
      if (keyCode === xKey) cut()
      if (keyCode === sKey) save()
    }

    // 组件未锁定时可执行
    if (!curComponent.value?.isLock) {
      if (keyCode === dKey || keyCode === 46) deleteComponent()
      if (keyCode === gKey) compose()
      if (keyCode === lKey) lock()
    }

    // 组件锁定时可执行
    if (curComponent.value?.isLock) {
      if (keyCode === uKey) unlock()
    }
  }
}
```

---

## 十、扩展性设计

### 10.1 新增组件流程

1. **创建组件文件**
   ```
   src/custom-component/NewComponent/
   ├── Component.vue    # 渲染逻辑
   └── Attr.vue         # 属性面板
   ```

2. **注册组件**
   ```javascript
   // src/custom-component/index.js
   import NewComponent from './NewComponent/Component.vue'
   import NewComponentAttr from './NewComponent/Attr.vue'

   export function registerComponents(app) {
     app.component('NewComponent', NewComponent)
     app.component('NewComponentAttr', NewComponentAttr)
   }
   ```

3. **添加到组件列表**
   ```javascript
   // src/custom-component/component-list.js
   {
     component: 'NewComponent',
     label: '新组件',
     icon: 'icon-name',
     propValue: '',
     style: { width: 200, height: 100 }
   }
   ```

### 10.2 新增属性类型

在 `src/utils/attr.js` 中添加新的属性类型和选项：

```javascript
export const optionMap = {
  textAlign: textAlignOptions,
  borderStyle: borderStyleOptions,
  // 新增属性选项
  newProperty: [
    { label: '选项1', value: 'value1' },
    { label: '选项2', value: 'value2' },
  ]
}
```

---

## 十一、性能优化策略

### 11.1 响应式优化
- 使用 `shallowRef` 优化大数组渲染
- 组件数据变化时使用 `recordSnapshot` 批量更新
- 合理使用 `v-memo` 减少不必要的重渲染

### 11.2 事件处理优化
- 拖拽使用 `document` 级别事件监听，及时解绑
- 事件处理函数使用 `节流/防抖`
- 使用 `eventBus` 解耦组件通信

### 11.3 图片/资源优化
- 图片组件使用 Canvas 绘制，支持翻转
- ECharts 图表按需引入，减少包体积
- 图标使用 iconfont，减少图标包大小

---

## 十二、浏览器兼容性

- Chrome 80+
- Firefox 75+
- Safari 13+
- Edge 80+

不支持 IE 浏览器。

---

## 十三、开发规范

### 13.1 组件命名
- 业务组件：`V` 前缀（VText, VButton）
- SVG 组件：`SVG` 前缀（SVGStar, SVGTriangle）
- 布局组件：无前缀（Header, Sidebar）

### 13.2 目录规范
- 页面级组件：`views/`
- 通用业务组件：`components/`
- 定制业务组件：`custom-component/`

### 13.3 状态管理
- 全局状态：`Pinia Store`
- 组件状态：`ref/reactive`
- 临时状态：`普通变量`

---

## 十四、后续优化方向

1. **组件市场** - 支持导入/导出组件包
2. **多人协作** - WebSocket 实时协作
3. **版本管理** - 组件版本历史追踪
4. **模板功能** - 预设模板快速创建页面
5. **数据持久化** - 云端保存与同步
6. **移动端适配** - 响应式编辑器界面

---

*文档版本：1.0*
*最后更新：2026-05-01*
*作者：Claude AI Assistant*
