import { $ } from './utils'
import { mod360 } from './translate'

export default function decomposeComponent(component, editorRect, parentStyle) {
  const componentRect = $(`#component${component.id}`).getBoundingClientRect()
  const center = {
    x: componentRect.left - editorRect.left + componentRect.width / 2,
    y: componentRect.top - editorRect.top + componentRect.height / 2,
  }

  component.style.rotate = mod360(component.style.rotate + parentStyle.rotate)
  component.style.width = (parseFloat(component.groupStyle.width) / 100) * parentStyle.width
  component.style.height = (parseFloat(component.groupStyle.height) / 100) * parentStyle.height
  component.style.left = center.x - component.style.width / 2
  component.style.top = center.y - component.style.height / 2
  component.groupStyle = {}
}