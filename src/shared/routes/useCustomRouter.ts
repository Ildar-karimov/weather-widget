import {computed, ref} from "vue";
import {appRoutes, RouteName} from "shared/routes/routes";

const currentRoute = ref<RouteName>('main')
const currentRouteData = computed(() => appRoutes[currentRoute.value]);

export const useCustomRouter = () => {
  const navigateTo = (routeName: RouteName) => {
    currentRoute.value = routeName;
  }

  return {
    currentRoute,
    currentRouteData,
    navigateTo,
  }
}