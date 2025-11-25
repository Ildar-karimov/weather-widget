import api from "shared/api/api";
import {IGeoShortData} from "shared/types";

export const getGeoLocations = async (search: string) => api.get<IGeoShortData[]>('/geo/1.0/direct', {
  params: {
    q: search,
    limit: 5,
  },
})