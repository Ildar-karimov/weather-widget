import {ref} from "vue";
import {RouteName} from "shared/routes/routes";

const currentRoute = ref<RouteName>('main')

export const useCustomRouter = () => {
  const navigateTo = (routeName: RouteName) => {
    currentRoute.value = routeName;
  }

  return {
    currentRoute,
    navigateTo,
  }
}