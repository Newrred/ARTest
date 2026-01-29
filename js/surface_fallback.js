import { loadPois, findPoiById, getQueryParam } from "./poi.js";

const title = document.getElementById("title");
const poiId = getQueryParam("poi");

(async () => {
  const pois = await loadPois("../data/pois.json");
  const poi = findPoiById(pois, poiId);
  if (poi) title.textContent = `대체 모드(모델 배치): ${poi.name}`;
})();
