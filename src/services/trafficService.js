import { ROADS, ROUTES, ALERTS } from '../data/sampleData';

// Replace the body with a fetch() to your API or IoT backend later.
export const getTraffic = () =>
  new Promise((resolve) =>
    setTimeout(
      () => resolve({
        roads: ROADS,
        routes: ROUTES,
        alerts: ALERTS
      }),
      1500
    )
  );