# flexible #14 - 기술 부채 프레젠테이션

flex Home Ground의 flexible #14 세션 "쌓이기만 하는 기술 부채, 도대체 언제 갚나요?" 프레젠테이션입니다.

## 🚀 시작하기

### 설치
```bash
npm install
```

### 개발 서버 실행
```bash
npm run dev
```

브라우저가 자동으로 열리며 http://localhost:3030 에서 프레젠테이션을 확인할 수 있습니다.

## ✏️ 실시간 편집

`slides.md` 파일을 수정하면 즉시 브라우저에 반영됩니다.

### 새 슬라이드 추가하기
```markdown
---
layout: center
background: black
---

# 새로운 슬라이드 제목

내용을 여기에 작성하세요.

<div class="flex-logo">flex</div>
```

## 🎨 flex 브랜드 스타일

- **배경**: 검은색 (#000000)
- **텍스트**: 흰색 (#ffffff)
- **점 패턴**: flex 브랜드 아이덴티티
- **그라디언트 효과**: 부드러운 조명 효과

## 📦 빌드 및 배포

### 정적 사이트 빌드
```bash
npm run build
```

### PDF로 내보내기
```bash
npm run export
```

## 🔧 커스터마이징

### 스타일 수정
`theme/styles/main.css` 파일에서 전체적인 스타일을 수정할 수 있습니다.

### 레이아웃 추가
`layouts/` 폴더에 새로운 Vue 컴포넌트를 추가하여 커스텀 레이아웃을 만들 수 있습니다.

## 💡 팁

1. **즉시 반영**: 파일 저장 시 자동으로 브라우저가 업데이트됩니다.
2. **프레젠터 모드**: `P` 키를 눌러 프레젠터 모드를 활성화할 수 있습니다.
3. **다크 모드**: 이미 검은 배경이므로 별도 설정 불필요
4. **네비게이션**:
   - 다음 슬라이드: `→` 또는 `Space`
   - 이전 슬라이드: `←`
   - 슬라이드 목록: `O`

## 📝 마크다운 확장 기능

- **코드 하이라이팅**: ``` 사용
- **수식**: KaTeX 지원
- **다이어그램**: Mermaid 지원
- **Vue 컴포넌트**: 직접 삽입 가능

## 🎯 세션 중 실시간 업데이트

세션 진행 중 새로운 질문이나 토픽이 나오면:

1. `slides.md` 파일을 열고
2. 맨 아래에 새 슬라이드 추가
3. 저장하면 즉시 반영!

예시:
```markdown
---
layout: center
background: black
---

<div class="text-center">
  <h1 class="text-5xl font-bold mb-8">방금 나온 질문</h1>
  <p class="text-2xl">실시간으로 추가된 답변</p>
</div>

<div class="flex-logo">flex</div>
```