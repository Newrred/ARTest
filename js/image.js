import { loadPois, findPoiById, getQueryParam } from "./poi.js";

const title = document.getElementById("title");
const msg = document.getElementById("msg");
const poiId = getQueryParam("poi");

(async () => {
  const pois = await loadPois("../data/pois.json");
  const poi = findPoiById(pois, poiId);
  if (poi) title.textContent = `이미지 기반 AR: ${poi.name}`;
})();

const target = document.getElementById("target0");

target.addEventListener("targetFound", () => {
  msg.textContent = "인식 성공! 이벤트 시작";
});

target.addEventListener("targetLost", () => {
  msg.textContent = "타겟을 다시 비춰주세요.";
});
