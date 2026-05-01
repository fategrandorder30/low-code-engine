import { useEditorStore } from '@/store'
import { storeToRefs } from 'pinia'
import eventBus from '@/utils/eventBus'

const ctrlKey = 17,
  commandKey = 91,
  vKey = 86,
  cKey = 67,
  xKey = 88,
  yKey = 89,
  zKey = 90,
  gKey = 71,
  bKey = 66,
  lKey = 76,
  uKey = 85,
  sKey = 83,
  pKey = 80,
  dKey = 68,
  deleteKey = 46,
  eKey = 69

export const keycodes = [66, 67, 68, 69, 71, 76, 80, 83, 85, 86, 88, 89, 90]

let isCtrlOrCommandDown = false

function copy() {
  const editorStore = useEditorStore()
  editorStore.copy()
}

function paste() {
  const editorStore = useEditorStore()
  editorStore.paste()
  editorStore.recordSnapshot()
}

function cut() {
  const editorStore = useEditorStore()
  editorStore.cut()
}

function redo() {
  const editorStore = useEditorStore()
  editorStore.redo()
}

function undo() {
  const editorStore = useEditorStore()
  editorStore.undo()
}

function compose() {
  const editorStore = useEditorStore()
  const { areaData } = storeToRefs(editorStore)
  if (areaData.value.components.length) {
    editorStore.compose()
    editorStore.recordSnapshot()
  }
}

function decompose() {
  const editorStore = useEditorStore()
  const { curComponent } = storeToRefs(editorStore)
  if (curComponent.value && !curComponent.value.isLock && curComponent.value.component == 'Group') {
    editorStore.decompose()
    editorStore.recordSnapshot()
  }
}

function save() {
  eventBus.$emit('save')
}

function preview() {
  eventBus.$emit('preview')
}

function deleteComponent() {
  const editorStore = useEditorStore()
  const { curComponent } = storeToRefs(editorStore)
  if (curComponent.value) {
    editorStore.deleteComponent()
    editorStore.recordSnapshot()
  }
}

function clearCanvas() {
  eventBus.$emit('clearCanvas')
}

function lock() {
  const editorStore = useEditorStore()
  editorStore.lock()
}

function unlock() {
  const editorStore = useEditorStore()
  editorStore.unlock()
}

const basemap = {
  [vKey]: paste,
  [yKey]: redo,
  [zKey]: undo,
  [sKey]: save,
  [pKey]: preview,
  [eKey]: clearCanvas,
}

const lockMap = {
  ...basemap,
  [uKey]: unlock,
}

const unlockMap = {
  ...basemap,
  [cKey]: copy,
  [xKey]: cut,
  [gKey]: compose,
  [bKey]: decompose,
  [dKey]: deleteComponent,
  [deleteKey]: deleteComponent,
  [lKey]: lock,
}

export function listenGlobalKeyDown() {
  const editorStore = useEditorStore()
  const state = storeToRefs(editorStore)
  const isInEdiotr = state.isInEdiotr
  const curComponent = state.curComponent
  const areaData = state.areaData

  window.onkeydown = (e) => {
    if (!isInEdiotr.value) return

    const { keyCode } = e
    if (keyCode === ctrlKey || keyCode === commandKey) {
      isCtrlOrCommandDown = true
    } else if (keyCode == deleteKey && curComponent.value) {
      editorStore.deleteComponent()
      editorStore.recordSnapshot()
    } else if (isCtrlOrCommandDown) {
      if (unlockMap[keyCode] && (!curComponent.value || !curComponent.value.isLock)) {
        e.preventDefault()
        unlockMap[keyCode]()
      } else if (lockMap[keyCode] && curComponent.value && curComponent.value.isLock) {
        e.preventDefault()
        lockMap[keyCode]()
      }
    }
  }

  window.onkeyup = (e) => {
    if (e.keyCode === ctrlKey || e.keyCode === commandKey) {
      isCtrlOrCommandDown = false
    }
  }

  window.onmousedown = () => {
    editorStore.setInEditorStatus(false)
  }
}
