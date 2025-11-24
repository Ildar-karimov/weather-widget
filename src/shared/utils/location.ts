import {ICoordinates} from "shared/types";

export const getCurrentCoordinates = (): Promise<ICoordinates> => {
  return new Promise((resolve, reject) => {
    navigator.geolocation.getCurrentPosition(
      (position) => {
        resolve({
          lat: Number(position.coords.latitude.toFixed(3)),
          lon: Number(position.coords.longitude.toFixed(3)),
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