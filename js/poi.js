// js/poi.js
export async function loadPois(url) {
  const res = await fetch(url, { cache: "no-store" });
  if (!res.ok) throw new Error(`POI 로드 실패: ${res.status}`);
  return res.json();
}

export function findPoiById(pois, id) {
  return pois.find(p => p.id === id) || null;
}

export function getQueryParam(name) {
  const params = new URLSearchParams(location.search);
  return params.get(name);
}
