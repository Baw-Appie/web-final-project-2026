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
- 라이트 모드: 실험실 느낌의 흰 배경 + 회색 계열 글자·구분선 + 파란 포인트
- 다크 모드: 검은색에 가까운 짙은 회색 배경 + 밝은 회색 글자 + 밝은 파란 포인트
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

미디어쿼리 조건은 `@media (max-width: 768px)`이다. 브라우저 화면(뷰포트) 너비가 768px 이하일 때만 블록 안의 규칙이 적용되고, 769px 이상이면 블록 전체가 무시되어 기본 규칙만 적용된다.  
`style.css`에는 `@media (max-width: 1024px)` 블록도 있지만 그 안에는 헤더 관련 규칙이 없으므로, 헤더는 태블릿 너비(769px~1024px)에서도 PC와 같은 모양으로 나온다.

#### 3-1. 기본 규칙: PC/태블릿 (769px 이상) (`style.css`)

```css
.nav {
  background-color: var(--color-background-nav);
  padding: 24px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-direction: row;
}

.nav-links {
  display: flex;
  align-items: center;
  gap: 16px;
}

.nav-toggle {
  display: none;
  flex-direction: column;
  justify-content: center;
  gap: 5px;
  width: 44px;
  height: 44px;
  padding: 10px;
  border: 1px solid var(--color-border);
  border-radius: 4px;
  background-color: var(--color-background);
  cursor: pointer;
}

.nav-link {
  text-decoration: none;
  color: var(--color-text);
  font-size: 16px;
  transition: color 0.3s ease, background-color 0.3s ease;
  padding: 8px 12px;
}
```

- `.nav`
  - `display: flex`, `flex-direction: row`: 헤더 안의 자식 요소(`a.nav-title`, `button.nav-toggle`, `div.nav-links`)를 가로 한 줄로 배치한다.
  - `flex-wrap`을 따로 지정하지 않았으므로 기본값 `nowrap`이 적용된다. 그래서 자식 요소들은 다음 줄로 넘어가지 않고 항상 한 줄 안에 놓인다.
  - `justify-content: space-between`: 자식 요소 사이에 남는 공간을 고르게 나눠서 첫 번째 요소는 왼쪽 끝에, 마지막 요소는 오른쪽 끝에 붙인다. PC에서는 `.nav-toggle`이 `display: none`이라 배치에서 빠지기 때문에, 로고(`.nav-title`)는 왼쪽 끝에, 메뉴 묶음(`.nav-links`)은 오른쪽 끝에 놓인다.
  - `align-items: center`: 글자 크기가 다른 로고와 메뉴를 세로 방향 가운데에 맞춘다.
  - `padding: 24px`: 헤더 안쪽 여백을 위아래·좌우 모두 24px로 준다.
- `.nav-links`
  - `display: flex`: `flex-direction`을 지정하지 않았으므로 기본값 `row`가 적용되어, 홈 / 문의하기 / 다크 모드 버튼이 가로로 나란히 놓인다.
  - `align-items: center`: 세 항목을 세로 방향 가운데에 맞춘다.
  - `gap: 16px`: 항목 사이 간격을 16px로 준다.
- `.nav-toggle`
  - `display: none`: 넓은 화면에서 햄버거 버튼이 보이지 않는 이유가 이 속성이다. HTML에는 버튼이 항상 들어 있지만, `display: none`이라 화면에 그려지지 않고 자리도 차지하지 않는다.
  - `flex-direction: column`, `justify-content: center`, `gap: 5px`: 버튼이 `display: flex`로 바뀌었을 때(768px 이하) 안에 있는 `span.nav-toggle-bar` 3개를 5px 간격으로 세로로 쌓아 세 줄짜리 햄버거 모양을 만든다. 기본 상태에서는 `display: none`이라 효과가 보이지 않고, 미디어쿼리에서 `display: flex`로 바뀌어야 적용된다.
  - `width: 44px`, `height: 44px`, `padding: 10px`: 버튼을 손가락으로 누르기 충분한 44px 정사각형으로 만든다.
- `.nav-link`
  - `padding: 8px 12px`: 메뉴 링크의 안쪽 여백을 위아래 8px, 좌우 12px로 준다. 나머지 속성은 글자 색과 hover 전환 효과라 반응형과는 관계가 없다.

#### 3-2. 미디어쿼리 규칙: 모바일 (768px 이하) (`style.css`)

```css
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

- 미디어쿼리 안에서 기본 규칙과 같은 선택자(`.nav`, `.nav-toggle`, `.nav-links`, `.nav-link`)를 다시 쓴다. 선택자 우선순위가 같으면 파일에서 나중에 나온 규칙이 적용되는데, 미디어쿼리 블록은 기본 규칙보다 `style.css` 아래쪽에 있다. 그래서 768px 이하에서는 여기 적힌 속성 값이 기본 값을 덮어쓴다.
- 미디어쿼리에 적지 않은 속성은 기본 규칙 값이 그대로 유지된다. 예를 들어 `.nav`의 `justify-content: space-between`, `.nav-toggle`의 `flex-direction: column`은 모바일에서도 그대로 적용된다.

| 선택자 | 속성 | 기본 (769px 이상) | 768px 이하 | 결과 |
|---|---|---|---|---|
| `.nav` | `flex-wrap` | `nowrap` (기본값) | `wrap` | 한 줄에 다 들어가지 않는 자식 요소가 다음 줄로 내려갈 수 있다 |
| `.nav` | `padding` | `24px` | `16px 20px` | 위아래 여백이 줄어 헤더가 얇아지고, 좌우 여백도 줄어 좁은 화면을 넓게 쓴다 |
| `.nav-toggle` | `display` | `none` | `flex` | 햄버거 버튼이 나타난다. 기본 규칙의 `flex-direction: column`이 적용되어 막대 3개가 세로로 쌓인다 |
| `.nav-links` | `display` | `flex` | `none` | 메뉴 묶음이 숨겨지고 자리도 차지하지 않는다 |
| `.nav-links` | `flex-direction` | `row` (기본값) | `column` | 메뉴를 펼쳤을 때 항목이 위에서 아래로 쌓인다 |
| `.nav-links` | `align-items` | `center` | `stretch` | 세로로 쌓인 각 항목이 메뉴 영역의 가로 너비만큼 늘어난다 |
| `.nav-links` | `gap` | `16px` | `8px` | 세로로 쌓인 항목 사이 간격이 8px이 된다 |
| `.nav-links` | `width` | 지정 안 함 (내용 크기만큼) | `100%` | 메뉴 묶음이 헤더의 가로 너비 전체를 차지한다 |
| `.nav-links` | `margin-top` | 지정 안 함 | `16px` | 로고가 있는 줄과 메뉴 사이에 16px 여백이 생긴다 |
| `.nav-links.open` | `display` | 규칙 없음 | `flex` | `open` 클래스가 붙었을 때만 메뉴가 다시 보인다 |
| `.nav-link` | `padding` | `8px 12px` | `12px` | 위아래 여백이 8px에서 12px로 커져 손가락으로 누르기 쉬워진다 |

- 메뉴가 다음 줄로 내려가는 이유: `.nav-links`가 `width: 100%`로 헤더 너비 전체를 차지하려고 하므로 로고·햄버거 버튼과 같은 줄에 들어갈 수 없다. 이때 `.nav`가 `flex-wrap: wrap`이라 `.nav-links`가 다음 줄로 내려간다. `wrap`이 없으면 기본값 `nowrap` 때문에 세 요소가 한 줄 안에서 억지로 줄어들어 찌그러진다.
- 메뉴가 세로로 쌓이는 이유: `.nav-links`의 `flex-direction: column` 때문에 홈 / 문의하기 / 다크 모드 버튼이 위에서 아래로 놓인다. `align-items: stretch`가 함께 적용되어 각 항목이 가로 전체 너비로 늘어난다.
- 로고와 햄버거 버튼이 양 끝에 놓이는 이유: 메뉴가 닫혀 있으면 `.nav-links`가 `display: none`이라 첫 줄에는 로고와 햄버거 버튼 두 개만 남는다. `.nav`의 `justify-content: space-between`이 그대로 유지되므로 로고는 왼쪽 끝, 버튼은 오른쪽 끝에 붙는다. 메뉴가 열려도 메뉴는 둘째 줄로 내려가므로 첫 줄 모양은 바뀌지 않는다.
- `.nav-links.open`이 `.nav-links`의 `display: none`을 이기는 이유: `.nav-links.open`은 클래스 2개로 이루어진 선택자라 클래스 1개인 `.nav-links`보다 우선순위가 높다. 그래서 `open` 클래스가 붙으면 `display: flex`가 적용된다.

#### 3-3. `open` 클래스를 붙이고 떼는 코드 (`nav.js`)

```javascript
const navToggle = document.querySelector(".nav-toggle");
const navLinks = document.querySelector(".nav-links");

navToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  navToggle.setAttribute("aria-expanded", isOpen);
  navToggle.setAttribute("aria-label", isOpen ? "메뉴 닫기" : "메뉴 열기");
});
```

- `index.html`, `contact.html` 모두 `<body>` 끝에서 `<script src="nav.js"></script>`로 이 스크립트를 불러온다. 그래서 `nav.js`가 실행되는 시점에는 헤더 요소가 이미 만들어져 있어 `querySelector`로 찾을 수 있다.
- 1번째 줄: `document.querySelector(".nav-toggle")`로 햄버거 버튼(`button.nav-toggle`)을 찾아 `navToggle`에 저장한다.
- 2번째 줄: `document.querySelector(".nav-links")`로 메뉴 묶음(`div.nav-links`)을 찾아 `navLinks`에 저장한다.
- 4번째 줄: 햄버거 버튼에 click 이벤트 리스너를 등록한다. 버튼을 누를 때마다 화살표 함수 본문이 실행된다.
- 5번째 줄: `navLinks.classList.toggle("open")`은 두 번째 인자가 없으므로 "뒤집기"로 동작한다. `open` 클래스가 없으면 추가하고, 있으면 제거한다. `toggle`은 실행한 뒤 클래스가 붙어 있으면 `true`, 없으면 `false`를 돌려주므로, `isOpen`에는 "클릭 후 메뉴가 열려 있는지"가 들어간다.
  - `open`이 추가되면 3-2의 `.nav-links.open { display: flex; }`가 적용되어 메뉴가 펼쳐진다.
  - `open`이 제거되면 `.nav-links { display: none; }`만 남아 메뉴가 다시 숨겨진다.
- 6번째 줄: 버튼의 `aria-expanded` 속성을 `isOpen` 값(`"true"` / `"false"`)으로 바꾼다. 화면 모양에는 영향을 주지 않고, 스크린리더에 메뉴가 펼쳐져 있는지 알려 준다.
- 7번째 줄: 버튼의 `aria-label`을 메뉴가 열려 있으면 `"메뉴 닫기"`, 닫혀 있으면 `"메뉴 열기"`로 바꿔 다음에 누르면 어떻게 되는지 알려 준다.
- PC/태블릿에서는 햄버거 버튼이 `display: none`이라 누를 수 없으므로 이 코드가 실행되지 않는다. 또 `.nav-links.open` 규칙은 미디어쿼리 안에만 있어서, 모바일에서 메뉴를 연 채로 화면을 넓혀도 PC에서는 기본 규칙(`display: flex`, 가로 배치)대로 보인다.

4. 화면 변화 서술

**PC/태블릿 (769px 이상)**
- 미디어쿼리가 적용되지 않으므로 기본 규칙만 적용된다.
- `.nav-toggle`의 `display: none` 때문에 햄버거 버튼이 보이지 않는다.
- `.nav`의 `display: flex`, `flex-direction: row`, `justify-content: space-between` 때문에 "홍박사커피" 로고는 왼쪽 끝, 메뉴 묶음은 오른쪽 끝에 한 줄로 놓인다.
- `.nav-links`의 `display: flex`(가로 방향)와 `gap: 16px` 때문에 홈 / 문의하기 / 다크 모드 버튼이 16px 간격으로 가로로 나열된다.

**모바일, 메뉴 닫힘 (768px 이하, `open` 클래스 없음)**
- `.nav-links`의 `display: none` 때문에 홈 / 문의하기 / 다크 모드 버튼이 화면에서 사라진다.
- `.nav-toggle`의 `display: flex` 때문에 햄버거 버튼이 나타나고, 기본 규칙의 `flex-direction: column`, `gap: 5px` 때문에 막대 3개가 세로로 쌓인 세 줄 모양이 된다.
- 헤더 줄에는 로고와 햄버거 버튼 두 개만 남고, `justify-content: space-between` 때문에 로고는 왼쪽 끝, 버튼은 오른쪽 끝에 놓인다.
- `.nav`의 `padding: 16px 20px` 때문에 PC보다 헤더 위아래 여백이 줄어든다.

**모바일, 메뉴 열림 (햄버거 버튼 클릭 → `open` 클래스 추가)**
- `nav.js`가 `div.nav-links`에 `open` 클래스를 추가하면 `.nav-links.open { display: flex; }`가 `display: none`을 덮어써서 메뉴가 다시 보인다.
- `.nav-links`의 `width: 100%` 때문에 메뉴가 로고·버튼과 같은 줄에 들어갈 수 없고, `.nav`의 `flex-wrap: wrap` 때문에 메뉴가 둘째 줄로 내려간다. `margin-top: 16px` 때문에 첫 줄과 메뉴 사이에 16px 여백이 생긴다.
- `.nav-links`의 `flex-direction: column` 때문에 홈 / 문의하기 / 다크 모드 버튼이 위에서 아래로 쌓이고, `gap: 8px` 때문에 항목 사이가 8px 벌어진다.
- `.nav-links`의 `align-items: stretch` 때문에 각 항목이 헤더 가로 너비 전체로 늘어나고, `.nav-link`의 `padding: 12px` 때문에 링크의 위아래 여백이 커져 손가락으로 누르기 쉬워진다.
- 햄버거 버튼을 다시 누르면 `open` 클래스가 제거되어 `.nav-links`의 `display: none`이 다시 적용되고, 메뉴가 접혀 "모바일, 메뉴 닫힘" 상태로 돌아간다.
