# 홍박사커피

## 1. 프로젝트 개요

| 항목 | 내용 |
|---|---|
| 주제 | 브랜드 소개 |
| 브랜드명 | 홍박사커피 (가상 브랜드) |
| 업종 | 스페셜티 커피 로스터리 & 카페 |
| 콘셉트 | 커피를 연구하는 "커피 연구소" |
| 슬로건 | 한 잔의 커피도, 연구합니다 |
| 타깃 | 스페셜티 커피에 관심 있는 20~30대, 홈카페 입문자 |
| 목표 | 브랜드 이야기와 원두를 소개하고, 원두 정기구독 문의를 받는다 |

### 디자인 방향

- 키워드: 연구소, 정밀함, 따뜻한 커피 향
- 라이트 모드: 실험실 느낌의 흰 배경 + 커피 브라운 + 빨간 포인트
- 다크 모드: "다크 로스트" 느낌의 짙은 갈색 배경 + 밝은 베이지 글자 + 빨간 포인트
- 이미지: Unsplash 무료 이미지 사용 (실제 브랜드 로고나 이미지 사용하지 않음)

## 2. 페이지 구성

### 공통 (두 페이지 모두)

- **헤더**: 로고, 메뉴(연구 노트 / 이달의 원두 / 추출 실험실 / 연구소 안내 / 문의하기), 다크모드 토글 버튼
  - 모바일에서는 메뉴가 햄버거 버튼으로 바뀌게 구성
- **푸터**: 주소, 영업시간, 연락처, 저작권 문구

### 메인 페이지 `index.html`

| 순서 | 섹션 | 내용 | 레이아웃 |
|---|---|---|---|
| 1 | 히어로 | 대표 이미지, 슬로건, "원두 보기" 버튼 | 전체 화면 배경 이미지 + 가운데 문구 |
| 2 | 연구 노트 | 홍박사가 커피 연구를 시작한 이야기, 원두 선택/로스팅 원칙 | 이미지와 글 좌우 2단 배치 |
| 3 | 이달의 원두 | 원두 5~6종 (이름, 산지, 향미 노트, 로스팅 단계, 가격) | 가로 슬라이더, 카드 클릭 시 상세 모달 |
| 4 | 추출 실험실 | 핸드드립 과정 (분쇄 → 뜸 들이기 → 추출 → 완성) | 단계형 세로 타임라인 |
| 5 | 연구소 안내 | 영업시간, 위치, 휴무일, "문의하기" 버튼 | 정보 표 + 이미지 |

### 문의하기 페이지 `contact.html`

| 입력 항목 | 형식 | 검사 내용 |
|---|---|---|
| 이름 | text | 비어 있으면 에러 |
| 이메일 | email | 비어 있거나 이메일 형식이 아니면 에러 |
| 연락처 | tel | 숫자와 하이픈 형식 검사 |
| 문의 유형 | select | 원두 정기구독 / 기타 중 선택 |
| 배송 희망일 | date (Flatpickr) | 날짜 미선택 시 에러 |
| 문의 내용 | textarea | 10자 미만이면 에러 |

- 각 입력칸 아래에 에러 메시지 표시
- 모든 검사를 통과하면 실제 전송 없이 성공 모달 표시

## 3. 사용할 라이브러리

| 라이브러리 | 사용 위치 | 사용 이유 |
|---|---|---|
| Swiper | 메인 / 이달의 원두 섹션 | 원두 여러 종을 좁은 화면에서도 넘겨 볼 수 있게 하기 위해 |
| AOS | 메인 / 연구 노트, 추출 실험실 섹션 | 스크롤할 때 내용이 차례로 나타나 연구 과정을 따라가는 흐름을 만들기 위해 |
| Flatpickr | 문의하기 / 배송 희망일 | 날짜 선택을 쉽게 하고, 지난 날짜/휴무일을 선택하지 못하게 하기 위해 |

## 4. 필수 요건 배치 계획

| 필수 요건 | 적용 위치 | 계획 |
|---|---|---|
| 반응형 | 두 페이지 전체 | PC / 태블릿 / 모바일 3단계 미디어쿼리, 모바일에서 햄버거 메뉴 |
| 다크모드 | 헤더 토글 버튼 | 클릭 시 페이지 전체 색상 전환, 두 페이지 모두 적용 |
| 모달 | 문의하기 페이지, 메인 / 이달의 원두 | 폼 제출 성공 모달 / 원두 카드 클릭 시 향미 상세 모달 |
| 폼 에러 확인 | 문의하기 페이지 | 필수 입력 6개, 이메일/연락처 형식 검사, 칸별 에러 메시지 |
| 라이브러리 | 메인, 문의하기 | Swiper, AOS, Flatpickr |


## 5. 코드 설명 문항
### 다크모드 토글 버튼을 눌렀을 때 화면이 바뀌기까지의 흐름 서술
>> 이벤트 -> 함수 -> 클래스 변화 순서 -> 파일명 -> 함수명 -> 클래스명 포함
>> 관련 코드 붙여넣기 • 각 줄의 역할 설명

다크모드 토글 버튼을 누르면 아래와 같은 흐름으로 동작한다
1. ```<button class="theme-toggle" type="button">다크 모드</button>``` 버튼 클릭
2. theme-toggle 클래스가 있는 버튼을 누르면 darkmode.js 내 ```document.querySelector(".theme-toggle").addEventListener("click", () => {})``` 를 통해서 이벤트 리스너로 등록된 함수가 호출된다.
3. 아래 함수들이 호출되어 html 태그에 dark 클래스가 추가/제거되고, localStorage에 현재 테마 상태가 저장된다.
```javascript
// 다크모드 설정 함수 정의. enabled로 다크모드 여부를 전달받음
function setDarkMode(enabled) {
  // html 태그에 dark 클래스 추가/제거
  document.documentElement.classList.toggle("dark", enabled);
  // enabled가 true면 "라이트 모드", false면 "다크 모드"로 버튼 안 글자 변경
  document.querySelector(".theme-toggle").textContent = enabled ? "라이트 모드" : "다크 모드";
}

// 페이지 로드 시 localStorage에서 theme 값을 가져온다
const savedTheme = localStorage.getItem("theme");
// setDarkMode 함수 호출하여 저장된 테마 상태 적용
setDarkMode(savedTheme === "dark");

// .theme-toggle 버튼 클릭 시 아래 코드를 실행하는 이벤트 리스너 등록
document.querySelector(".theme-toggle").addEventListener("click", () => {
  // 현재 html 태그에 dark 클래스가 있는지 확인하여 isDarkMode 변수에 저장한다
  // 만약 dark 클래스가 없으면 isDarkMode는 true, 있으면 false
  // (라이트모드면 다크모드로 바꾸고, 다크모드면 라이트모드로 바꾸기 위해서 반대로 저장)
  const isDarkMode = !document.documentElement.classList.contains("dark");
  // localStorage에 현재 테마 상태 저장한다 (새로고침 시에도 유지되도록)
  localStorage.setItem("theme", isDarkMode ? "dark" : "light");
  // setDarkMode 함수 호출하여 다크모드 적용
  setDarkMode(isDarkMode);
});
````
4. setDarkMode 함수에서 html 태그에 dark 클래스가 추가되면, CSS에서 .dark를 선택자로 하는 스타일이 적용되어 화면 색상이 바뀐다. 또한 버튼 글자도 "라이트 모드"로 변경된다.
5. localStorage에 현재 테마 상태가 저장되어 새로고침 시에도 다크모드/라이트모드 상태가 유지된다.

### 화면 너비에 따라 모양이 바뀌는 영역 하나를 골라 설명
>> 해당 영역의 HTML 구조 (태그 : 클래스명) 기재
>> 미디어쿼리에서 바뀌는 CSS 속성과 화면 변화 서술

1. 선택한 영역: 헤더 메뉴 (PC/태블릿/모바일)
2. HTML 구조
```html
<nav class="nav">
  <a class="nav-title" href="index.html">홍박사커피</a>
  <button class="nav-toggle" type="button" aria-label="메뉴 열기" aria-expanded="false" aria-controls="nav-links">
    <span class="nav-toggle-bar"></span>
    <span class="nav-toggle-bar"></span>
    <span class="nav-toggle-bar"></span>
  </button>
  <div class="nav-links" id="nav-links">
    <a class="nav-link" href="index.html">홈</a>
    <a class="nav-link" href="contact.html">문의하기</a>
    <button class="theme-toggle" type="button">다크 모드</button>
  </div>
</nav>
```
3. CSS 속성
```css
.nav {
  background-color: var(--color-background-nav);
  padding: 24px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-direction: row;
}

.nav-title {
  text-decoration: none;
  font-size: 24px;
  font-weight: bold;
  color: var(--color-text);
  transition: color 0.3s ease;
}

.nav-title:hover {
  color: var(--color-accent);
}

.nav-links {
  display: flex;
  align-items: center;
  gap: 16px;
}

@media (max-width: 768px) {
  .nav {
    flex-wrap: wrap;
    padding: 16px 20px;
  }

  .nav-toggle {
    display: flex;
  }

  .nav-links {
    display: none;
    flex-direction: column;
    align-items: stretch;
    gap: 8px;
    width: 100%;
    margin-top: 16px;
  }

  .nav-links.open {
    display: flex;
  }

  .nav-link {
    padding: 12px;
  }
}
```
4. 화면 변화 서술
- PC/태블릿 화면에서는 헤더 메뉴가 가로로 배치되어 있으며, 메뉴 항목들이 한 줄로 나열되어 있다.
- 화면 변화는 미디어 쿼리로 화면 크기를 자동으로 감지하고 CSS 속성을 조정함으로써 이루어진다.
- 만약 화면 너비가 768px 이하로 줄어들면, 메뉴 항목들이 숨겨지고 햄버거 버튼이 나타난다.
- 햄버거 버튼을 누르면 자바스크립트를 통해 open 클래스가 추가/제거된다. 클래스가 붙으면 메뉴가 세로로 펼쳐지고, 제거되면 다시 숨겨진다
