import { loadPois, findPoiById, getQueryParam } from "./poi.js";

const title = document.getElementById("title");
const msg = document.getElementById("msg");
const poiId = getQueryParam("poi");

(async () => {
  const pois = await loadPois("../data/pois.json");
  const poi = findPoiById(pois, poiId);
  if (poi) title.textContent = `지면(서피스) AR: ${poi.name}`;
})();

async function isWebxrImmersiveArSupported() {
  if (!navigator.xr?.isSessionSupported) return false;
  try {
    return await navigator.xr.isSessionSupported("immersive-ar");
  } catch {
    return false;
  }
}

(async () => {
  const ok = await isWebxrImmersiveArSupported();
  if (!ok) {
    // iOS/visionOS는 immersive-ar 미지원 → fallback :contentReference[oaicite:12]{index=12}
    location.replace(`./surface-fallback.html?poi=${encodeURIComponent(poiId || "")}`);
    return;
  }
  msg.textContent = "Enter AR 버튼을 누른 뒤, 화면을 탭해서 오브젝트를 배치하세요.";
})();
