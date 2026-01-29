// js/geo.js
export function toRad(deg) {
  return (deg * Math.PI) / 180;
}

export function haversineMeters(lat1, lon1, lat2, lon2) {
  const R = 6371000; // meters
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(a));
}

/**
 * 도착 판정:
 * - GPS 오차가 큰 경우가 많아, 반경을 accuracy만큼(상한 cap) 완화해 UX를 안정화합니다.
 * - capM은 “너무 멀리서도 도착 처리되는 것”을 방지하기 위한 상한값입니다.
 */
export function isArrived(distanceM, poiRadiusM, accuracyM, capM = 200) {
  const acc = Number.isFinite(accuracyM) ? Math.min(accuracyM, capM) : poiRadiusM;
  const threshold = Math.max(poiRadiusM, acc);
  return distanceM <= threshold;
}
