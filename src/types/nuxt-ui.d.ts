export {}

declare module 'vue' {
  export interface GlobalComponents {
    UApp: typeof import('@nuxt/ui/components/App.vue')['default']
    UMarquee: typeof import('@nuxt/ui/components/Marquee.vue')['default']
  }
}
