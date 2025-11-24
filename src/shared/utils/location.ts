import {ICoordinates} from "shared/types";

export const getCurrentCoordinates = (): Promise<ICoordinates> => {
  return new Promise((resolve, reject) => {
    navigator.geolocation.getCurrentPosition(
      (position) => {
        resolve({
          lat: position.coords.latitude,
          lon: position.coords.longitude,
        });
      },
      (error) => {
        reject(error);
      },
      {
        timeout: 8000,
      },
    );
  })
}