// 1) 지도 생성: [위도, 경도], 확대 레벨(0~19)
const map = L.map('about-map').setView([37.5665, 126.9780], 15); // 서울시청

// 2) OpenStreetMap 타일 연결 (출처 표기는 OSM 이용 조건상 필수)
L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
  maxZoom: 19,
  attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
}).addTo(map);

// 3) 마커 + 팝업
L.marker([37.5665, 126.9780])
  .addTo(map)
  .bindPopup('<b>홍박사커피 연구소</b>')
  .openPopup();
