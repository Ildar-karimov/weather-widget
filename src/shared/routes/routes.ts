import {defineAsyncComponent} from "vue";

export const appRouteNames = {
  main: 'main',
  edit: 'edit',
} as const;

export type RouteName = typeof appRouteNames[keyof typeof appRouteNames]

export interface IRouteMeta {
  title: string;
  backPage?: RouteName;
}

export interface IRoute {
  component: ReturnType<typeof defineAsyncComponent>;
  meta: IRouteMeta;
}

export const appRoutes: Record<RouteName, IRoute> = {
  main: {
    component: defineAsyncComponent(() => import('@/pages/MainPage.vue')),
    meta: {
      title: "Weather widget",
    }
  },
  edit: {
    component: defineAsyncComponent(() => import('@/pages/EditPage.vue')),
    meta: {
      title: "Edit",
      backPage: 'main'
    }
  },
}
