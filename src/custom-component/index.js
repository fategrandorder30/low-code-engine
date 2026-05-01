export const commonStyle = {
  rotate: 0,
  opacity: 1,
}

export const commonAttr = {
  animations: [],
  events: {},
  groupStyle: {},
  isLock: false,
  collapseName: 'style',
  linkage: {
    duration: 0,
    data: [],
  },
}

import CircleShape from './CircleShape/Component.vue'
import CircleShapeAttr from './CircleShape/Attr.vue'
import Picture from './Picture/Component.vue'
import PictureAttr from './Picture/Attr.vue'
import VText from './VText/Component.vue'
import VTextAttr from './VText/Attr.vue'
import VButton from './VButton/Component.vue'
import VButtonAttr from './VButton/Attr.vue'
import Group from './Group/Component.vue'
import GroupAttr from './Group/Attr.vue'
import RectShape from './RectShape/Component.vue'
import RectShapeAttr from './RectShape/Attr.vue'
import LineShape from './LineShape/Component.vue'
import LineShapeAttr from './LineShape/Attr.vue'
import VTable from './VTable/Component.vue'
import VTableAttr from './VTable/Attr.vue'
import VChart from './VChart/Component.vue'
import VChartAttr from './VChart/Attr.vue'
import SVGStar from './svgs/SVGStar/Component.vue'
import SVGStarAttr from './svgs/SVGStar/Attr.vue'
import SVGTriangle from './svgs/SVGTriangle/Component.vue'
import SVGTriangleAttr from './svgs/SVGTriangle/Attr.vue'

export function registerComponents(app) {
  app.component('CircleShape', CircleShape)
  app.component('CircleShapeAttr', CircleShapeAttr)
  app.component('Picture', Picture)
  app.component('PictureAttr', PictureAttr)
  app.component('VText', VText)
  app.component('VTextAttr', VTextAttr)
  app.component('VButton', VButton)
  app.component('VButtonAttr', VButtonAttr)
  app.component('Group', Group)
  app.component('GroupAttr', GroupAttr)
  app.component('RectShape', RectShape)
  app.component('RectShapeAttr', RectShapeAttr)
  app.component('LineShape', LineShape)
  app.component('LineShapeAttr', LineShapeAttr)
  app.component('VTable', VTable)
  app.component('VTableAttr', VTableAttr)
  app.component('VChart', VChart)
  app.component('VChartAttr', VChartAttr)
  app.component('SVGStar', SVGStar)
  app.component('SVGStarAttr', SVGStarAttr)
  app.component('SVGTriangle', SVGTriangle)
  app.component('SVGTriangleAttr', SVGTriangleAttr)
}
