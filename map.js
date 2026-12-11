const map = L.map('about-map').setView([37.5665, 126.9780], 15); // 서울시청

L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
  maxZoom: 19,
  attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
}).addTo(map);

L.marker([37.5665, 126.9780])
  .addTo(map)
  .bindPopup(`
    <b>홍박사커피 연구소</b><br>
    스페셜티 커피 로스터리 카페<br>
    영업시간: 오전 10시 ~ 오후 5시<br>
    주소: 대한민국 서울특별시
  `)
  .openPopup();
