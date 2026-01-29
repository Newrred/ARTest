import { loadPois, findPoiById, getQueryParam } from "./poi.js";

const hud = document.getElementById("hud");
const msg = document.getElementById("msg");
const poiId = getQueryParam("poi");

(async () => {
  const pois = await loadPois("../data/pois.json");
  const poi = findPoiById(pois, poiId);
  if (poi) hud.querySelector("b").textContent = `마커 기반 AR: ${poi.name}`;
})();

const marker = document.getElementById("marker");
const content = document.getElementById("content");

marker.addEventListener("markerFound", () => {
  content.setAttribute("visible", "true");
  msg.textContent = "인식 성공! 이벤트 시작";
});

marker.addEventListener("markerLost", () => {
  content.setAttribute("visible", "false");
  msg.textContent = "마커를 다시 비춰주세요.";
});
