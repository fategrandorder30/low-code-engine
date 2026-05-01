export function mod360(angle) {
  return (angle + 360) % 360
}

export function toPercent(val) {
  return Number(val * 100).toFixed(2)
}

export function changeStyleWithScale(val, scale = 1) {
  return (val * scale) / 100
}

export function sin(angle) {
  return Math.sin((angle * Math.PI) / 180)
}

export function cos(angle) {
  return Math.cos((angle * Math.PI) / 180)
}

export function toRadian(angle) {
  return (angle * Math.PI) / 180
}

export function calculateRotatedPointCoordinate(point, center, angle) {
  const { x: pointX, y: pointY } = point
  const { x: centerX, y: centerY } = center
  const angleRadian = toRadian(angle)
  const cosA = Math.cos(angleRadian)
  const sinA = Math.sin(angleRadian)
  const x = cosA * (pointX - centerX) - sinA * (pointY - centerY) + centerX
  const y = sinA * (pointX - centerX) + cosA * (pointY - centerY) + centerY
  return { x, y }
}

export function getCenterPoint(p1, p2) {
  return {
    x: p1.x + (p2.x - p1.x) / 2,
    y: p1.y + (p2.y - p1.y) / 2,
  }
}