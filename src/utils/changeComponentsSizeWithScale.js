import { divide, multiply } from 'mathjs'

const needToChangeAttrs = ['top', 'left', 'width', 'height', 'fontSize', 'padding']

export default function changeComponentsSizeWithScale(scale, componentData = null) {
  componentData.forEach((component) => {
    Object.keys(component.style).forEach((key) => {
      if (needToChangeAttrs.includes(key)) {
        let newKey
        if (scale && component.lastScale) {
          newKey = ((component.style[key] / component.lastScale) * scale).toFixed(4) - 0
        } else {
          newKey = component.style[key]
        }

        if (key == 'top' || key == 'left') {
          component.style[key] = newKey
        } else {
          component.style[key] = newKey == 0 ? 1 : newKey
        }
      }
    })
  })

  return componentData
}

const needToChangeAttrs2 = ['width', 'height', 'fontSize', 'padding']
export function changeComponentSizeWithScale(component, canvasScale = 100) {
  Object.keys(component.style).forEach((key) => {
    if (needToChangeAttrs2.includes(key)) {
      if (key === 'fontSize' && component.style[key] === '') return

      component.style[key] = format(component.style[key], canvasScale)
    }
  })
}

function format(value, scale) {
  return multiply(value, divide(parseFloat(scale), 100))
}