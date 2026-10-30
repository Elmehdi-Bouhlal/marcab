<script setup lang="ts">
import { ref } from 'vue'
import { useSurfaceTheme } from '../../composables/useSurfaceTheme'

const menuToggle = ref<HTMLElement | null>(null)
const { theme: surfaceTheme } = useSurfaceTheme(menuToggle)

withDefaults(
  defineProps<{
    isOpen?: boolean
  }>(),
  {
    isOpen: false,
  },
)

defineEmits<{
  toggle: []
}>()
</script>

<template>
  <button
    ref="menuToggle"
    id="navigation-toggle"
    type="button"
    class="menu-toggle"
    :class="[`menu-toggle--${surfaceTheme}`, { 'is-open': isOpen }]"
    :aria-label="isOpen ? 'Close navigation menu' : 'Open navigation menu'"
    aria-haspopup="true"
    :aria-expanded="isOpen"
    aria-controls="main-navigation"
    @click="$emit('toggle')"
  >
    <span class="menu-toggle__line menu-toggle__line--top" aria-hidden="true" />
    <span class="menu-toggle__line menu-toggle__line--middle" aria-hidden="true" />
    <span class="menu-toggle__line menu-toggle__line--bottom" aria-hidden="true" />
  </button>
</template>

<style scoped>
.menu-toggle {
  position: fixed;
  top: 28px;
  right: 24px;
  z-index: 140;
  display: inline-flex;
  width: 48px;
  height: 48px;
  align-items: center;
  justify-content: center;
  border: 1px solid transparent;
  border-radius: 8px;
  color: #fff;
  background: transparent;
  transition:
    color 220ms ease,
    border-color 220ms ease,
    border-radius 220ms ease,
    background-color 220ms ease;
}

.menu-toggle--light:not(.is-open) {
  color: #0d2237;
}

.menu-toggle--light:not(.is-open):hover {
  background: rgba(13, 34, 55, 0.08);
}

.menu-toggle:hover {
  background: rgba(255, 255, 255, 0.1);
}

.menu-toggle:focus-visible {
  outline: 2px solid currentColor;
  outline-offset: 4px;
}

.menu-toggle.is-open {
  color: #fff;
  border-color: rgba(255, 255, 255, 0.58);
  border-radius: 999px;
  background: rgba(3, 13, 23, 0.2);
  backdrop-filter: blur(5px);
}

.menu-toggle.is-open:hover {
  color: #071321;
  background: #fff;
}

.menu-toggle__line {
  position: absolute;
  width: 40px;
  height: 3px;
  border-radius: 999px;
  background: currentColor;
  transform-origin: center;
  transition:
    width 320ms cubic-bezier(0.22, 1, 0.36, 1),
    opacity 180ms ease,
    transform 420ms cubic-bezier(0.22, 1, 0.36, 1);
}

.menu-toggle__line--top {
  transform: translateY(-10px);
}

.menu-toggle__line--bottom {
  transform: translateY(10px);
}

.menu-toggle.is-open .menu-toggle__line {
  width: 26px;
  height: 2px;
}

.menu-toggle.is-open .menu-toggle__line--top {
  transform: rotate(45deg);
}

.menu-toggle.is-open .menu-toggle__line--middle {
  opacity: 0;
  transform: scaleX(0);
}

.menu-toggle.is-open .menu-toggle__line--bottom {
  transform: rotate(-45deg);
}

@media (min-width: 640px) {
  .menu-toggle {
    top: 36px;
    right: 40px;
  }
}

@media (min-width: 1024px) {
  .menu-toggle {
    top: 39px;
    right: max(52px, calc((100vw - 1600px) / 2 + 52px));
  }
}

@media (prefers-reduced-motion: reduce) {
  .menu-toggle,
  .menu-toggle__line {
    transition-duration: 1ms;
  }
}
</style>
