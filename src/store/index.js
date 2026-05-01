import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { deepCopy, swap } from '@/utils/utils'
import { getComponentRotatedStyle } from '@/utils/style'
import generateID from '@/utils/generateID'
import toast from '@/utils/toast'

export const useEditorStore = defineStore('editor', () => {
  const snapshotData = ref([])
  const snapshotIndex = ref(-1)
  const lastScale = ref(100)
  const editMode = ref('edit')
  const canvasStyleData = ref({
    width: 1200,
    height: 740,
    scale: 100,
    color: '#000',
    opacity: 1,
    background: '#fff',
    fontSize: 14,
  })
  const isInEdiotr = ref(false)
  const componentData = ref([])
  const curComponent = ref(null)
  const curComponentIndex = ref(null)
  const isClickComponent = ref(false)
  const rightList = ref(true)
  const isDarkMode = ref(false)
  const areaData = ref({
    style: { top: 0, left: 0, width: 0, height: 0 },
    components: [],
  })
  const editor = ref(null)
  const menuTop = ref(0)
  const menuLeft = ref(0)
  const menuShow = ref(false)
  const copyData = ref(null)
  const isCut = ref(false)

  const snapshot = ref({
    snapshotData: [],
    snapshotIndex: -1,
  })

  function undo() {
    if (snapshotIndex.value >= 0) {
      snapshotIndex.value--
      const data = deepCopy(snapshotData.value[snapshotIndex.value]) || []
      componentData.value = data
      if (data.length > 0 && curComponent.value) {
        const found = data.find((c) => c.id === curComponent.value.id)
        if (found) {
          curComponentIndex.value = data.indexOf(found)
        } else {
          curComponent.value = null
          curComponentIndex.value = null
        }
      }
    }
  }

  function redo() {
    if (snapshotIndex.value < snapshotData.value.length - 1) {
      snapshotIndex.value++
      componentData.value = deepCopy(snapshotData.value[snapshotIndex.value])
    }
  }

  function recordSnapshot() {
    const copy = deepCopy(componentData.value)
    snapshotData.value[++snapshotIndex.value] = copy
    if (snapshotIndex.value < snapshotData.value.length - 1) {
      snapshotData.value = snapshotData.value.slice(0, snapshotIndex.value + 1)
    }
  }

  function setCurComponent({ component, index }) {
    curComponent.value = component
    curComponentIndex.value = index
  }

  function setComponentData(data = []) {
    componentData.value = data
  }

  function addComponent({ component, index }) {
    if (index !== undefined) {
      componentData.value.splice(index, 0, component)
    } else {
      componentData.value.push(component)
    }
  }

  function deleteComponent(index) {
    if (index === undefined) {
      index = curComponentIndex.value
    }

    if (index == curComponentIndex.value) {
      curComponentIndex.value = null
      curComponent.value = null
    }

    if (/\d/.test(index)) {
      componentData.value.splice(index, 1)
    }
  }

  function setShapeStyle({ top, left, width, height, rotate, padding }) {
    if (!curComponent.value) return
    if (top !== undefined) curComponent.value.style.top = Math.round(top)
    if (left !== undefined) curComponent.value.style.left = Math.round(left)
    if (width) curComponent.value.style.width = Math.round(width)
    if (padding) curComponent.value.style.padding = Math.round(padding)
    if (height) curComponent.value.style.height = Math.round(height)
    if (rotate) curComponent.value.style.rotate = Math.round(rotate)
  }

  function setShapeSingleStyle({ key, value }) {
    if (curComponent.value) {
      curComponent.value.style[key] = value
    }
  }

  function setCanvasStyle(style) {
    Object.assign(canvasStyleData.value, style)
  }

  function setLastScale(value) {
    lastScale.value = value
  }

  function setClickComponentStatus(status) {
    isClickComponent.value = status
  }

  function setInEditorStatus(status) {
    isInEdiotr.value = status
  }

  function isShowRightList() {
    rightList.value = !rightList.value
  }

  function toggleDarkMode(status) {
    isDarkMode.value = status
    canvasStyleData.value.background = status ? '#817f7f' : '#fff'
    localStorage.setItem('isDarkMode', JSON.stringify(isDarkMode.value))
  }

  function setEditMode(mode) {
    editMode.value = mode
  }

  function showContextMenu({ top, left }) {
    menuShow.value = true
    menuTop.value = top
    menuLeft.value = left
  }

  function hideContextMenu() {
    menuShow.value = false
  }

  function getEditor() {
    editor.value = document.querySelector('#editor')
  }

  function setAreaData(data) {
    areaData.value = data
  }

  function copy() {
    if (!curComponent.value) {
      toast('请选择组件')
      return
    }
    if (isCut.value && copyData.value) {
      const data = deepCopy(copyData.value.data)
      const index = copyData.value.index
      addComponent({ component: data, index })
      if (curComponentIndex.value >= index) {
        curComponentIndex.value++
      }
    }
    copyData.value = {
      data: deepCopy(curComponent.value),
      index: curComponentIndex.value,
    }
    isCut.value = false
  }

  function paste(isMouse) {
    if (!copyData.value) {
      toast('请选择组件')
      return
    }

    const data = copyData.value.data
    if (isMouse) {
      data.style.top = menuTop.value
      data.style.left = menuLeft.value
    } else {
      data.style.top += 10
      data.style.left += 10
    }

    const pasted = deepCopy(data)
    pasted.id = generateID()
    if (pasted.component === 'Group') {
      pasted.propValue.forEach((component, i) => {
        pasted.propValue[i] = deepCopy(component)
        pasted.propValue[i].id = generateID()
      })
    }

    addComponent({ component: pasted })
    if (isCut.value) {
      copyData.value = null
    }
  }

  function cut() {
    if (!curComponent.value) {
      toast('请选择组件')
      return
    }
    if (isCut.value && copyData.value) {
      const data = deepCopy(copyData.value.data)
      const index = copyData.value.index
      addComponent({ component: data, index })
      if (curComponentIndex.value >= index) {
        curComponentIndex.value++
      }
    }
    copyData.value = {
      data: deepCopy(curComponent.value),
      index: curComponentIndex.value,
    }
    deleteComponent()
    isCut.value = true
  }

  function upComponent() {
    if (curComponentIndex.value < componentData.value.length - 1) {
      swap(componentData.value, curComponentIndex.value, curComponentIndex.value + 1)
      curComponentIndex.value = curComponentIndex.value + 1
    } else {
      toast('已经到顶了')
    }
  }

  function downComponent() {
    if (curComponentIndex.value > 0) {
      swap(componentData.value, curComponentIndex.value, curComponentIndex.value - 1)
      curComponentIndex.value = curComponentIndex.value - 1
    } else {
      toast('已经到底了')
    }
  }

  function topComponent() {
    const { componentData: data, curComponentIndex: index, curComponent } = curComponent
    if (index < data.length - 1) {
      data.splice(index, 1)
      data.push(curComponent)
      curComponentIndex.value = data.length - 1
    } else {
      toast('已经到顶了')
    }
  }

  function bottomComponent() {
    const { componentData: data, curComponentIndex: index, curComponent } = curComponent
    if (index > 0) {
      data.splice(index, 1)
      data.unshift(curComponent)
      curComponentIndex.value = 0
    } else {
      toast('已经到底了')
    }
  }

  function lock() {
    if (curComponent.value) {
      curComponent.value.isLock = true
    }
  }

  function unlock() {
    if (curComponent.value) {
      curComponent.value.isLock = false
    }
  }

  function addAnimation(animation) {
    if (curComponent.value) {
      curComponent.value.animations.push(animation)
    }
  }

  function removeAnimation(index) {
    if (curComponent.value) {
      curComponent.value.animations.splice(index, 1)
    }
  }

  function alterAnimation(index, data) {
    if (curComponent.value && typeof index === 'number') {
      curComponent.value.animations[index] = { ...curComponent.value.animations[index], ...data }
    }
  }

  function addEvent({ event, param }) {
    if (curComponent.value) {
      curComponent.value.events[event] = param
    }
  }

  function removeEvent(event) {
    if (curComponent.value) {
      delete curComponent.value.events[event]
    }
  }

  function leftAlign() {
    if (areaData.value.components.length > 1) {
      let minLeft = Math.min(
        ...areaData.value.components.map((component) => {
          let rotatedStyle = getComponentRotatedStyle(component.style)
          return rotatedStyle.left
        })
      )

      areaData.value.components.forEach((component) => {
        let rotatedStyle = getComponentRotatedStyle(component.style)
        let diffX = rotatedStyle.left - minLeft
        changeAlign(component, { left: component.style.left - diffX })
      })
    } else if (curComponent.value) {
      let rotateLeft = getComponentRotatedStyle(curComponent.value.style)
      let newLeft = curComponent.value.style.left - rotateLeft.left
      changeAlign(curComponent.value, { left: newLeft })
    }
  }

  function rightAlign() {
    if (areaData.value.components.length > 1) {
      let maxRight = Math.max(
        ...areaData.value.components.map((component) => {
          let rotatedStyle = getComponentRotatedStyle(component.style)
          return rotatedStyle.right
        })
      )

      areaData.value.components.forEach((component) => {
        let rotatedStyle = getComponentRotatedStyle(component.style)
        let diffX = maxRight - rotatedStyle.right
        changeAlign(component, { left: component.style.left + diffX })
      })
    } else if (curComponent.value) {
      let rotatedStyle = getComponentRotatedStyle(curComponent.value.style)
      let newLeft = curComponent.value.style.left - rotatedStyle.left
      let right = canvasStyleData.value.width + newLeft - rotatedStyle.width
      changeAlign(curComponent.value, { left: right })
    }
  }

  function centerAlign() {
    if (areaData.value.components.length > 1) {
      let minLeft = Math.min(
        ...areaData.value.components.map((component) => getComponentRotatedStyle(component.style).left)
      )
      let maxRight = Math.max(
        ...areaData.value.components.map((component) => getComponentRotatedStyle(component.style).right)
      )
      let centerX = (minLeft + maxRight) / 2

      areaData.value.components.forEach((component) => {
        let rotatedStyle = getComponentRotatedStyle(component.style)
        let componentCenterX = (rotatedStyle.left + rotatedStyle.right) / 2
        let diffX = centerX - componentCenterX
        changeAlign(component, { left: component.style.left + diffX })
      })
    } else if (curComponent.value) {
      let rotatedStyle = getComponentRotatedStyle(curComponent.value.style)
      let canvasCenterX = canvasStyleData.value.width / 2
      let componentCenterX = (rotatedStyle.left + rotatedStyle.right) / 2
      let newLeft = curComponent.value.style.left + (canvasCenterX - componentCenterX)
      changeAlign(curComponent.value, { left: newLeft })
    }
  }

  function topAlign() {
    if (areaData.value.components.length > 1) {
      let minTop = Math.min(
        ...areaData.value.components.map((component) => {
          let rotatedStyle = getComponentRotatedStyle(component.style)
          return rotatedStyle.top
        })
      )

      areaData.value.components.forEach((component) => {
        let rotatedStyle = getComponentRotatedStyle(component.style)
        let diffY = rotatedStyle.top - minTop
        changeAlign(component, { top: component.style.top - diffY })
      })
    } else if (curComponent.value) {
      let rotatedStyle = getComponentRotatedStyle(curComponent.value.style)
      let newTop = curComponent.value.style.top - rotatedStyle.top
      changeAlign(curComponent.value, { top: newTop })
    }
  }

  function bottomAlign() {
    if (areaData.value.components.length > 1) {
      let maxBottom = Math.max(
        ...areaData.value.components.map((component) => {
          let rotatedStyle = getComponentRotatedStyle(component.style)
          return rotatedStyle.bottom
        })
      )

      areaData.value.components.forEach((component) => {
        let rotatedStyle = getComponentRotatedStyle(component.style)
        let diffY = maxBottom - rotatedStyle.bottom
        changeAlign(component, { top: component.style.top + diffY })
      })
    } else if (curComponent.value) {
      let rotatedStyle = getComponentRotatedStyle(curComponent.value.style)
      let newTop = curComponent.value.style.top - rotatedStyle.top
      let top = canvasStyleData.value.height + newTop - rotatedStyle.height
      changeAlign(curComponent.value, { top })
    }
  }

  function middleAlign() {
    if (areaData.value.components.length > 1) {
      let minTop = Math.min(
        ...areaData.value.components.map((component) => getComponentRotatedStyle(component.style).top)
      )
      let maxBottom = Math.max(
        ...areaData.value.components.map((component) => getComponentRotatedStyle(component.style).bottom)
      )
      let centerY = (minTop + maxBottom) / 2

      areaData.value.components.forEach((component) => {
        let rotatedStyle = getComponentRotatedStyle(component.style)
        let componentCenterY = (rotatedStyle.top + rotatedStyle.bottom) / 2
        let diffY = centerY - componentCenterY
        changeAlign(component, { top: component.style.top + diffY })
      })
    } else if (curComponent.value) {
      let rotatedStyle = getComponentRotatedStyle(curComponent.value.style)
      let canvasCenterY = canvasStyleData.value.height / 2
      let componentCenterY = (rotatedStyle.top + rotatedStyle.bottom) / 2
      let newTop = curComponent.value.style.top + (canvasCenterY - componentCenterY)
      changeAlign(curComponent.value, { top: newTop })
    }
  }

  function verticalSpacing() {
    const { components } = areaData.value
    if (components.length > 2) {
      let totalHeight = 0
      components.forEach((component) => {
        let rotatedStyle = getComponentRotatedStyle(component.style)
        totalHeight += rotatedStyle.height
      })

      const containerHeight = areaData.value.style.height
      const availableSpace = containerHeight - totalHeight
      const spacing = Math.floor(availableSpace / (components.length - 1))

      components.sort((a, b) => getComponentRotatedStyle(a.style).top - getComponentRotatedStyle(b.style).top)

      let currentTop = 0
      components.forEach((component) => {
        changeAlign(component, { top: areaData.value.style.top + currentTop })
        currentTop += spacing + getComponentRotatedStyle(component.style).height
      })
    }
  }

  function horizontalSpacing() {
    const { components } = areaData.value
    if (components.length > 2) {
      let totalWidth = 0
      components.forEach((component) => {
        let rotatedStyle = getComponentRotatedStyle(component.style)
        totalWidth += rotatedStyle.width
      })

      const containerWidth = areaData.value.style.width
      const availableSpace = containerWidth - totalWidth
      const spacing = Math.floor(availableSpace / (components.length - 1))

      components.sort((a, b) => getComponentRotatedStyle(a.style).left - getComponentRotatedStyle(b.style).left)

      let currentLeft = 0
      components.forEach((component) => {
        component.style.left = areaData.value.style.left + currentLeft
        currentLeft += spacing + getComponentRotatedStyle(component.style).width
      })
    }
  }

  function changeAlign(componentData, Align) {
    if (Array.isArray(componentData)) {
      componentData.forEach((item) => changeAlign(item, Align))
      return
    }
    for (let key in Align) {
      if (Align.hasOwnProperty(key)) {
        componentData.style[key] = Align[key]
      }
    }
  }

  return {
    snapshotData,
    snapshotIndex,
    lastScale,
    editMode,
    canvasStyleData,
    isInEdiotr,
    componentData,
    curComponent,
    curComponentIndex,
    isClickComponent,
    rightList,
    isDarkMode,
    areaData,
    editor,
    menuTop,
    menuLeft,
    menuShow,
    copyData,
    isCut,
    undo,
    redo,
    recordSnapshot,
    setCurComponent,
    setComponentData,
    addComponent,
    deleteComponent,
    setShapeStyle,
    setShapeSingleStyle,
    setCanvasStyle,
    setLastScale,
    setClickComponentStatus,
    setInEditorStatus,
    isShowRightList,
    toggleDarkMode,
    setEditMode,
    showContextMenu,
    hideContextMenu,
    getEditor,
    setAreaData,
    copy,
    paste,
    cut,
    upComponent,
    downComponent,
    topComponent,
    bottomComponent,
    lock,
    unlock,
    addAnimation,
    removeAnimation,
    alterAnimation,
    addEvent,
    removeEvent,
    leftAlign,
    rightAlign,
    centerAlign,
    topAlign,
    bottomAlign,
    middleAlign,
    verticalSpacing,
    horizontalSpacing,
  }
})