// js/router.js
import { loadPois, findPoiById, getQueryParam } from "./poi.js";

const out = document.getElementById("out");
const poiId = getQueryParam("poi");

function log(msg) {
  out.textContent += `\n${msg}`;
}

async function isWebxrImmersiveArSupported() {
  if (!navigator.xr?.isSessionSupported) return false;
  try {
    return await navigator.xr.isSessionSupported("immersive-ar");
  } catch {
    return false;
  }
}

(async () => {
  if (!poiId) {
    out.textContent = "ERROR: poi 파라미터가 없습니다. (예: ?poi=playground)";
    return;
  }

  const pois = await loadPois("../data/pois.json");
  const poi = findPoiById(pois, poiId);

  if (!poi) {
    out.textContent = `ERROR: POI를 찾을 수 없습니다: ${poiId}`;
    return;
  }

  log(`POI: ${poi.name} / mode=${poi.mode}`);

  if (poi.mode === "marker") {
    location.replace(`./marker.html?poi=${encodeURIComponent(poi.id)}`);
    return;
  }

  if (poi.mode === "image") {
    location.replace(`./image.html?poi=${encodeURIComponent(poi.id)}`);
    return;
  }

  if (poi.mode === "surface") {
    const ok = await isWebxrImmersiveArSupported();
    // iOS는 여기서 보통 false → fallback으로 자동 이동 :contentReference[oaicite:3]{index=3}
    location.replace(ok
      ? `./surface.html?poi=${encodeURIComponent(poi.id)}`
      : `./surface-fallback.html?poi=${encodeURIComponent(poi.id)}`
    );
    return;
  }

  out.textContent = `ERROR: 알 수 없는 mode=${poi.mode} (marker/image/surface 중 하나여야 합니다.)`;
})();
