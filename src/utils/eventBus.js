import { reactive, readonly } from 'vue'

const listeners = new Map()

export const eventBus = {
  on(event, handler) {
    if (!listeners.has(event)) {
      listeners.set(event, new Set())
    }
    listeners.get(event).add(handler)
  },

  off(event, handler) {
    if (listeners.has(event)) {
      listeners.get(event).delete(handler)
    }
  },

  emit(event, ...args) {
    if (listeners.has(event)) {
      listeners.get(event).forEach((handler) => handler(...args))
    }
  },

  $on: null,
  $off: null,
  $emit: null
}

eventBus.$on = eventBus.on.bind(eventBus)
eventBus.$off = eventBus.off.bind(eventBus)
eventBus.$emit = eventBus.emit.bind(eventBus)

export default eventBus