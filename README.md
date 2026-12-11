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

- **헤더**: 브랜드명 링크, 메뉴(홈 / 문의하기), 다크모드 토글 버튼
  - 모바일에서는 메뉴가 햄버거 버튼으로 바뀌게 구성
- **푸터**: 저작권 문구

### 메인 페이지 `index.html`

| 순서 | 섹션 | 내용 | 레이아웃 |
|---|---|---|---|
| 1 | 히어로 | 대표 이미지, 슬로건 | 배경 이미지 + 가운데 문구 |
| 2 | 연구 노트 | 홍박사가 커피 연구를 시작한 이야기, 원두 선택/로스팅 원칙 | 이미지와 글 좌우 2단 배치 |
| 3 | 이달의 원두 | 에티오피아 예가체프, 콜롬비아 수프리모, 브라질 산토스의 한글/영문 이름과 풍미 소개 | 가로 슬라이더로 화면 너비에 따라 한 번에 1~3장 표시 |
| 4 | 연구소 안내 | 연구소 소개, 영업시간, 위치, 지도 | 지도와 소개 글 |

### 문의하기 페이지 `contact.html`

| 입력 항목 | 형식 | 검사 내용 |
|---|---|---|
| 이름 | text | 비어 있으면 에러 |
| 이메일 | email | 비어 있거나 이메일 형식이 아니면 에러 |
| 연락처 | tel | 숫자와 하이픈 형식 검사 |
| 문의 유형 | select | 원두 정기구독 / 기타 중 선택 |
| 배송 희망일 | `text` (Flatpickr 달력) | 오늘부터 선택 가능 |
| 문의 내용 | textarea | 10자 미만이면 에러 |

- 각 입력칸 아래에 에러 메시지 표시
- 모든 검사를 통과하면 실제 전송 없이 성공 모달 표시

## 3. 사용할 라이브러리

| 라이브러리 | 사용 위치 | 사용 이유 |
|---|---|---|
| Swiper | 메인 / 이달의 원두 섹션 | 원두 여러 종을 좁은 화면에서도 넘겨 볼 수 있게 하기 위해 |
| Flatpickr | 문의하기 / 배송 희망일 | 오늘부터 선택할 수 있는 달력을 표시하고 선택한 날짜를 `YYYY-MM-DD` 형식으로 입력 |
| Leaflet | 연구소 안내 / 지도 | 연구소 위치를 지도에 표시하고, 마커 클릭 시 상세 정보 표시 |

## 4. 필수 요건 배치 계획

| 필수 요건 | 적용 위치 | 계획 |
|---|---|---|
| 반응형 | 두 페이지 전체 | PC / 태블릿 / 모바일 3단계 미디어쿼리, 모바일에서 햄버거 메뉴 |
| 다크모드 | 헤더 토글 버튼 | 클릭 시 페이지 전체 색상 전환, 두 페이지 모두 적용 |
| 모달 | 문의하기 페이지 | 폼 제출 성공 모달 |
| 폼 에러 확인 | 문의하기 페이지 | 필수 입력 6개, 이메일/연락처 형식 검사, 칸별 에러 메시지 |
| 라이브러리 | 메인, 문의하기 | Swiper, Flatpickr, Leaflet |


## 5. 코드 설명 문항
### 다크모드 토글 버튼을 눌렀을 때 화면이 바뀌기까지의 흐름 서술
>> 이벤트 -> 함수 -> 클래스 변화 순서 -> 파일명 -> 함수명 -> 클래스명 포함
>> 관련 코드 붙여넣기 • 각 줄의 역할 설명

다크모드 토글 버튼을 누르면 아래와 같은 흐름으로 동작한다.

```text
.theme-toggle 버튼 click 이벤트 발생
-> darkmode.js의 click 이벤트 리스너(화살표 함수) 실행
-> localStorage에 "dark" / "light" 저장
-> setDarkMode(isDarkMode) 함수 호출
-> <html> 태그에 dark 클래스 추가 또는 제거
-> style.css의 :root.dark 규칙이 적용 또는 해제되어 CSS 변수 값이 바뀜
-> var(--color-...)로 변수를 참조하는 모든 요소의 색이 바뀜
```

#### 1단계: 버튼 클릭 (`index.html`, `contact.html`)

```html
<button class="theme-toggle" type="button">다크 모드</button>
```

- 두 페이지의 헤더(`nav.nav` 안의 `div.nav-links`)에 모두 `theme-toggle` 클래스를 가진 버튼이 있다.
- 두 페이지 모두 `<body>` 끝에서 `<script src="darkmode.js"></script>`로 같은 스크립트를 불러오기 때문에, 어느 페이지에서 눌러도 같은 방식으로 동작한다.
- 스크립트를 `<body>` 끝에서 불러오므로, `darkmode.js`가 실행되는 시점에는 버튼 요소가 이미 만들어져 있어 `querySelector`로 찾을 수 있다.

#### 2단계: click 이벤트 리스너 실행 (`darkmode.js`)

```javascript
document.querySelector(".theme-toggle").addEventListener("click", () => {
  const isDarkMode = !document.documentElement.classList.contains("dark");
  localStorage.setItem("theme", isDarkMode ? "dark" : "light");
  setDarkMode(isDarkMode);
});
```

- 1번째 줄: `document.querySelector(".theme-toggle")`로 문서에서 `theme-toggle` 클래스를 가진 첫 번째 요소, 즉 다크모드 버튼을 찾는다. 그리고 `addEventListener("click", () => { ... })`로 이 버튼에 click 이벤트가 발생하면 두 번째 인자로 넘긴 화살표 함수를 실행하도록 등록한다. 등록은 스크립트가 처음 실행될 때 한 번만 하고, 함수 본문은 버튼을 누를 때마다 실행된다.
- 2번째 줄: `document.documentElement`는 문서의 최상위 요소인 `<html>` 태그다. `classList.contains("dark")`는 지금 `<html>`에 `dark` 클래스가 있으면 `true`(현재 다크모드), 없으면 `false`(현재 라이트모드)를 돌려준다. 앞에 `!`를 붙여 값을 뒤집었기 때문에 `isDarkMode`에는 "현재 상태"가 아니라 "클릭 후에 바뀌어야 할 상태"가 들어간다. 현재 라이트모드면 `true`, 현재 다크모드면 `false`가 된다.
- 3번째 줄: `isDarkMode`가 `true`면 `"dark"`, `false`면 `"light"`를 `theme`라는 이름으로 `localStorage`에 저장한다. `localStorage`는 브라우저에 남는 저장소라서 새로고침하거나 다른 페이지로 이동해도 값이 유지된다. 이 값은 5단계에서 사용한다.
- 4번째 줄: 실제로 화면을 바꾸는 `setDarkMode` 함수에 새 상태(`isDarkMode`)를 넘겨 호출한다.

#### 3단계: `setDarkMode` 함수에서 `dark` 클래스 추가/제거 (`darkmode.js`)

```javascript
function setDarkMode(enabled) {
  document.documentElement.classList.toggle("dark", enabled);
  document.querySelector(".theme-toggle").textContent = enabled ? "라이트 모드" : "다크 모드";
}
```

- 1번째 줄: 다크모드를 켤지(`true`) 끌지(`false`)를 매개변수 `enabled`로 받는 함수를 정의한다.
- 2번째 줄: `<html>` 태그의 `classList.toggle("dark", enabled)`로 `dark` 클래스를 추가하거나 제거한다.
  - `toggle`을 두 번째 인자 없이 `toggle("dark")`로 쓰면 클래스가 있으면 빼고 없으면 넣는 "뒤집기"로 동작한다.
  - 두 번째 인자를 주면 그 값에 따라 동작이 정해진다. `enabled`가 `true`면 `dark` 클래스를 추가하고(이미 있으면 그대로 둔다), `false`면 `dark` 클래스를 제거한다(없으면 그대로 둔다).
  - 결과적으로 다크모드일 때는 `<html class="dark">`, 라이트모드일 때는 `<html>`이 된다.
  - 두 번째 인자를 쓰면 현재 클래스 상태와 상관없이 원하는 상태로 정확히 맞출 수 있다. 그래서 버튼을 클릭할 때(2단계)와 페이지를 처음 불러올 때(5단계) 같은 함수를 그대로 쓸 수 있다.
- 3번째 줄: 버튼 글자를 "다음에 누르면 바뀔 모드"로 바꾼다. 다크모드가 켜지면(`enabled`가 `true`) `"라이트 모드"`, 꺼지면 `"다크 모드"`가 된다.

#### 4단계: `dark` 클래스에 따라 CSS 변수 값이 바뀌어 색상이 바뀌는 원리 (`style.css`)

```css
:root {
  --color-background: #fff;
  --color-background-subtle: #f9f9f9;
  --color-background-nav: #f0f0f0;
  --color-background-hover: #e0e0e0;
  --color-background-input: #fafafa;
  --color-text: #333;
  --color-text-heading: #222;
  --color-text-secondary: #666;
  --color-text-label: #444;
  --color-border: #ccc;
  --color-accent: #007bff;
  --color-accent-hover: #0056b3;
  --color-error: #e74c3c;
  --color-shadow: rgba(0, 0, 0, 0.07);
  --color-text-on-image: #fff;
}

:root.dark {
  --color-background: #121212;
  --color-background-subtle: #1b1b1b;
  --color-background-nav: #242424;
  --color-background-hover: #383838;
  --color-background-input: #242424;
  --color-text: #e5e5e5;
  --color-text-heading: #f5f5f5;
  --color-text-secondary: #b0b0b0;
  --color-text-label: #d0d0d0;
  --color-border: #444;
  --color-accent: #66b2ff;
  --color-accent-hover: #3b91e6;
  --color-error: #ff6b6b;
  --color-shadow: rgba(0, 0, 0, 0.35);
}

body {
  margin: 0;
  padding: 0;
  background-color: var(--color-background);
  color: var(--color-text);
}

.nav {
  background-color: var(--color-background-nav);
}
```

- `:root`는 문서의 최상위 요소, HTML에서는 `<html>` 태그를 가리키는 선택자다. 여기에 `--color-background` 같은 CSS 변수(사용자 정의 속성)를 만들고 라이트모드 색을 넣어 둔다.
- `:root.dark`는 "`dark` 클래스를 가진 `<html>` 태그"에만 맞는 선택자다. 3단계에서 `<html>`에 `dark` 클래스가 붙으면 이 규칙이 적용되어 같은 이름의 변수들이 어두운 색 값으로 다시 정의된다. 이때 `:root`와 `:root.dark` 두 규칙이 모두 `<html>`에 적용되지만, `:root.dark`가 클래스 선택자가 하나 더 붙어 우선순위가 높으므로 `:root.dark`의 값이 사용된다. 반대로 `dark` 클래스가 제거되면 `:root.dark` 규칙은 더 이상 맞지 않으므로 `:root`의 라이트모드 값으로 돌아간다.
- `body`, `.nav` 같은 요소들은 `var(--color-background)`처럼 변수 이름으로 참조한다. CSS 변수는 부모에서 자식으로 상속되므로, `<html>`에 정의된 변수 값을 페이지 안의 모든 요소가 물려받는다.
- 예를 들어 `body`의 `background-color: var(--color-background)`는 라이트모드에서는 `#fff`(흰색)로, `<html>`에 `dark` 클래스가 붙으면 `#121212`(검은색에 가까운 회색)로 나온다. `color: var(--color-text)`도 `#333`에서 `#e5e5e5`로 바뀌어 글자가 밝아진다. `.nav`의 배경도 `--color-background-nav` 값에 따라 `#f0f0f0`에서 `#242424`로 바뀐다.
- 정리하면, JS는 `<html>` 태그에 `dark` 클래스를 추가/제거 하고, CSS는 그 클래스가 있는지/없는지에 따라 변수 값이 바뀐다. 변수 값이 바뀌면 브라우저가 그 변수를 참조하는 모든 요소의 색을 다시 바꾸니까 페이지 전체 색이 한 번에 바뀐다.

#### 5단계: 페이지를 열 때 저장된 테마 복원 (`darkmode.js`)

```javascript
const savedTheme = localStorage.getItem("theme");
setDarkMode(savedTheme === "dark");
```

- 1번째 줄: 이 두 줄은 함수 안에 있지 않으므로 페이지를 열거나 새로고침해서 `darkmode.js`가 실행될 때 바로 한 번 실행된다. `localStorage`에서 2단계에서 저장한 `theme` 값을 읽어 `savedTheme`에 넣는다. 한 번도 버튼을 누른 적이 없으면 `null`이다.
- 2번째 줄: `savedTheme === "dark"`는 저장된 값이 `"dark"`일 때만 `true`, `"light"`나 `null`이면 `false`다. 이 결과를 `setDarkMode`에 넘겨 3단계와 같은 방식으로 `dark` 클래스와 버튼 글자를 맞춘다.
- 그래서 다크모드로 바꾼 뒤 새로고침하거나 `index.html`에서 `contact.html`로 이동해도 다크모드가 유지되고, 처음 방문하면 라이트모드로 시작한다.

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
