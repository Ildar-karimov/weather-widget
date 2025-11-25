import {ICoordinates} from "shared/types";

export const getShortCoordinate = (latOrLon: number) => Number(latOrLon.toFixed(3))

export const getCurrentCoordinates = (): Promise<ICoordinates> => {
  return new Promise((resolve, reject) => {
    navigator.geolocation.getCurrentPosition(
      (position) => {
        resolve({
          lat: getShortCoordinate(position.coords.latitude),
          lon: getShortCoordinate(position.coords.longitude),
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

export const waitGeoPermissionDecision = async (): Promise<PermissionState> => {
  const status = await navigator.permissions.query({name: 'geolocation'});

  return new Promise((resolve) => {
    if (status.state === 'prompt') {
      status.onchange = () => {
        resolve(status.state);
      };
    } else {
      resolve(status.state);
    }
  });
}