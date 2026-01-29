// js/app.js
import { haversineMeters, isArrived } from "./geo.js";
import { loadPois } from "./poi.js";

const secureEl = document.getElementById("secure");
const statusEl = document.getElementById("status");
const posOut = document.getElementById("posOut");
const poiList = document.getElementById("poiList");
const btnStart = document.getElementById("btnStart");
const btnStop = document.getElementById("btnStop");

secureEl.textContent = `isSecureContext: ${window.isSecureContext ? "true" : "false"} (HTTPS 권장)`;

let pois = [];
let watchId = null;
let lastPos = null;

function setStatus(msg) { statusEl.textContent = msg; }

function renderPois() {
  poiList.innerHTML = "";

  for (const poi of pois) {
    const card = document.createElement("div");
    card.className = "poi";

    let distM = null;
    let arrived = false;
    let acc = null;

    if (lastPos) {
      const { latitude, longitude, accuracy } = lastPos.coords;
      acc = accuracy;
      distM = haversineMeters(latitude, longitude, poi.lat, poi.lng);
      arrived = isArrived(distM, poi.radius_m, accuracy, 200);
    }

    card.innerHTML = `
      <div><b>${poi.name}</b> <span class="small">(${poi.mode})</span></div>
      <div class="small">반경: ${poi.radius_m}m · 거리: ${distM == null ? "-" : Math.round(distM) + "m"} · accuracy: ${acc == null ? "-" : Math.round(acc) + "m"}</div>
    `;

    const btn = document.createElement("button");
    btn.textContent = arrived ? "AR 시작" : "근처 도착 필요";
    btn.disabled = !arrived;

    // ✅ 여기: router로 이동
    btn.onclick = () => {
      location.href = `./ar/router.html?poi=${encodeURIComponent(poi.id)}`;
    };

    card.appendChild(btn);
    poiList.appendChild(card);
  }
}

function startWatch() {
  if (!navigator.geolocation) {
    setStatus("이 브라우저는 Geolocation을 지원하지 않습니다.");
    return;
  }
  if (watchId != null) return;

  btnStart.disabled = true;
  btnStop.disabled = false;
  setStatus("위치 권한 요청/측정 중...");

  // watchPosition: 위치가 바뀔 때마다 콜백 호출 :contentReference[oaicite:1]{index=1}
  watchId = navigator.geolocation.watchPosition(
    (pos) => {
      lastPos = pos;
      const { latitude, longitude, accuracy } = pos.coords;
      posOut.textContent =
        `time: ${new Date(pos.timestamp).toLocaleString()}\n` +
        `lat: ${latitude}\n` +
        `lng: ${longitude}\n` +
        `accuracy(m): ${accuracy}`;
      setStatus("위치 수신 중(성공)");
      renderPois();
    },
    (err) => {
      setStatus(`위치 오류: ${err.message}`);
      posOut.textContent = `ERROR: ${err.code} / ${err.message}`;
      stopWatch();
    },
    { enableHighAccuracy: true, maximumAge: 0, timeout: 15000 }
  );
}

function stopWatch() {
  if (watchId != null) {
    navigator.geolocation.clearWatch(watchId);
    watchId = null;
  }
  btnStart.disabled = false;
  btnStop.disabled = true;
  setStatus("중지됨");
}

btnStart.addEventListener("click", startWatch);
btnStop.addEventListener("click", stopWatch);

(async () => {
  try {
    pois = await loadPois("./data/pois.json");
    renderPois();
  } catch (e) {
    setStatus(e.message);
  }
})();
