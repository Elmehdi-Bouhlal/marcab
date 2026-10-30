<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'

withDefaults(
  defineProps<{
    backColor?: string
    middleColor?: string
    frontColor?: string
  }>(),
  {
    backColor: '#e8f0ef',
    middleColor: '#d7e4e4',
    frontColor: '#f7f7f4',
  },
)

const root = ref<HTMLElement | null>(null)
const scene = ref<HTMLElement | null>(null)
const backClouds = ref<SVGElement | null>(null)
const middleClouds = ref<SVGElement | null>(null)
const frontClouds = ref<SVGElement | null>(null)

let frameId: number | null = null
let motionQuery: MediaQueryList | null = null

const clamp = (value: number) => Math.min(1, Math.max(0, value))

const updateClouds = () => {
  frameId = null

  if (!root.value || !scene.value) return

  const surface = root.value.closest('section, footer')

  if (!surface) return

  const surfaceTop = surface.getBoundingClientRect().top
  const viewportHeight = window.innerHeight
  const revealStart = viewportHeight
  const revealEnd = viewportHeight * 0.42
  const progress = clamp((revealStart - surfaceTop) / (revealStart - revealEnd))
  const reducedMotion = motionQuery?.matches ?? false

  scene.value.style.opacity = reducedMotion
    ? progress > 0 ? '1' : '0'
    : String(progress)
  scene.value.style.transform = reducedMotion
    ? 'translate3d(0, 0, 0)'
    : `translate3d(0, ${(1 - progress) * 58}%, 0)`

  if (backClouds.value) {
    backClouds.value.style.transform = reducedMotion
      ? 'translate3d(0, 0, 0)'
      : `translate3d(${(-3 + progress * 5).toFixed(2)}%, ${(1 - progress) * 24}%, 0) scale(${1.04 + progress * 0.02})`
  }

  if (middleClouds.value) {
    middleClouds.value.style.transform = reducedMotion
      ? 'translate3d(0, 0, 0)'
      : `translate3d(${(2 - progress * 3.5).toFixed(2)}%, ${(1 - progress) * 13}%, 0) scale(${1.02 + progress * 0.015})`
  }

  if (frontClouds.value) {
    frontClouds.value.style.transform = reducedMotion
      ? 'translate3d(0, 0, 0)'
      : `translate3d(${(-1 + progress).toFixed(2)}%, ${(1 - progress) * 5}%, 0)`
  }
}

const scheduleUpdate = () => {
  if (frameId !== null) return

  frameId = window.requestAnimationFrame(updateClouds)
}

onMounted(() => {
  motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
  window.addEventListener('scroll', scheduleUpdate, { passive: true })
  window.addEventListener('resize', scheduleUpdate)
  motionQuery.addEventListener('change', scheduleUpdate)
  scheduleUpdate()
})

onBeforeUnmount(() => {
  window.removeEventListener('scroll', scheduleUpdate)
  window.removeEventListener('resize', scheduleUpdate)
  motionQuery?.removeEventListener('change', scheduleUpdate)

  if (frameId !== null) {
    window.cancelAnimationFrame(frameId)
  }
})
</script>

<template>
  <div ref="root" class="cloud-transition" aria-hidden="true">
    <div ref="scene" class="cloud-transition__scene">
      <svg
        ref="backClouds"
        class="cloud-transition__layer cloud-transition__layer--back"
        viewBox="0 0 1440 220"
        preserveAspectRatio="none"
      >
        <path
          d="M0 166C70 158 96 119 156 126C200 67 286 49 349 111C418 71 496 75 548 132C621 91 716 87 780 137C842 76 944 61 1014 126C1082 83 1178 93 1220 146C1292 115 1364 124 1440 141V220H0Z"
          fill="currentColor"
        />
      </svg>

      <svg
        ref="middleClouds"
        class="cloud-transition__layer cloud-transition__layer--middle"
        viewBox="0 0 1440 220"
        preserveAspectRatio="none"
      >
        <path
          d="M0 178C59 174 82 139 132 143C173 92 240 78 298 129C348 94 421 95 466 145C526 103 611 102 663 150C715 98 805 88 866 143C923 103 1011 99 1066 151C1128 111 1212 117 1250 158C1310 132 1378 137 1440 154V220H0Z"
          fill="currentColor"
        />
      </svg>

      <svg
        ref="frontClouds"
        class="cloud-transition__layer cloud-transition__layer--front"
        viewBox="0 0 1440 220"
        preserveAspectRatio="none"
      >
        <path
          d="M0 188C53 184 78 156 122 160C157 120 220 111 267 152C314 123 376 127 412 164C465 132 533 132 581 169C630 130 710 125 761 166C815 132 887 134 929 170C979 139 1052 140 1098 174C1150 145 1215 150 1250 177C1310 157 1376 162 1440 173V220H0Z"
          fill="currentColor"
        />
      </svg>
    </div>
  </div>
</template>

<style scoped>
.cloud-transition {
  position: absolute;
  top: 1px;
  right: 0;
  left: 0;
  height: clamp(145px, 17vw, 230px);
  overflow: hidden;
  pointer-events: none;
  transform: translateY(-100%);
}

.cloud-transition__scene {
  position: absolute;
  inset: 0;
  opacity: 0;
  will-change: opacity, transform;
}

.cloud-transition__layer {
  position: absolute;
  inset: 0;
  display: block;
  width: 100%;
  height: 100%;
  transform-origin: center bottom;
  will-change: transform;
}

.cloud-transition__layer--back {
  color: v-bind(backColor);
  opacity: 0.34;
  filter: blur(8px);
}

.cloud-transition__layer--middle {
  color: v-bind(middleColor);
  opacity: 0.6;
  filter: blur(2px);
}

.cloud-transition__layer--front {
  color: v-bind(frontColor);
  filter: drop-shadow(0 -3px 7px rgba(255, 255, 255, 0.2));
}

@media (prefers-reduced-motion: reduce) {
  .cloud-transition__scene,
  .cloud-transition__layer {
    will-change: auto;
  }
}
</style>
