import {defineAsyncComponent} from "vue";

export const appRoutes = {
  main: defineAsyncComponent(() => import('@/pages/MainPage.vue')),
  edit: defineAsyncComponent(() => import('@/pages/EditPage.vue')),
}

export type RouteName = keyof typeof appRoutes