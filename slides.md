---
theme: default
background: black
class: text-center
highlighter: shiki
lineNumbers: false
drawings:
  persist: false
css: unocss
title: flexible #14 - 기술 부채, 도대체 언제 갚나요?
---

<style>
:root {
  --slidev-color-primary: #ffffff;
  --slidev-color-background: #000000;
  --slidev-color-text: #ffffff;
  --flex-dots-color: rgba(255, 255, 255, 0.15);
}

/* flex 브랜드 기본 스타일 */
.slidev-layout {
  background-color: var(--slidev-color-background);
  color: var(--slidev-color-text);
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
  overflow: hidden;
}

/* 점 패턴 배경 */
.dots-pattern::before {
  content: '';
  position: absolute;
  top: -50%;
  left: -50%;
  width: 200%;
  height: 200%;
  background-image: radial-gradient(circle, var(--flex-dots-color) 2px, transparent 2px);
  background-size: 30px 30px;
  opacity: 0.5;
  pointer-events: none;
}

/* 그라디언트 원 효과 */
.gradient-circle-top {
  position: absolute;
  top: 0%;
  right: -10%;
  width: 50%;
  height: 50%;
  background: radial-gradient(circle at center, rgba(255,255,255,0.2), transparent 70%);
  filter: blur(60px);
  pointer-events: none;
}

.gradient-circle-bottom {
  position: absolute;
  bottom: 0%;
  left: -10%;
  width: 50%;
  height: 40%;
  background: radial-gradient(circle at center, rgba(255,255,255,0.15), transparent 70%);
  filter: blur(60px);
  pointer-events: none;
}

/* 타이틀 슬라이드 */
.slide-title h1 {
  font-size: 2.5rem;
  font-weight: 700;
  margin-bottom: 1rem;
  line-height: 1.1;
}

.slide-title h2 {
  font-size: 1.2rem;
  font-weight: 400;
  opacity: 0.9;
  line-height: 1.5;
}

/* 퍼센트 표시 스타일 */
.percentage-display {
  font-size: 2.5rem;
  font-weight: 700;
  color: var(--slidev-color-primary);
  margin: 1.5rem 0;
}

/* flex 로고 위치 */
.flex-logo {
  position: absolute;
  bottom: 30px;
  right: 50px;
  height: 40px;
  opacity: 0.8;
}

.flex-logo img {
  height: 100%;
  width: auto;
}

/* 질문 카드 스타일 - callout 스타일로 개선 */
.question-callout {
  position: relative;
  background: linear-gradient(135deg, rgba(255, 255, 255, 0.05), rgba(255, 255, 255, 0.02));
  border-left: 4px solid rgba(255, 255, 255, 0.5);
  border-radius: 0 12px 12px 0;
  padding: 1.5rem 2rem;
  margin: 1.5rem auto;
  max-width: 85%;
  backdrop-filter: blur(10px);
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.5);
}

.question-callout::before {
  content: '💭';
  position: absolute;
  top: -0.8rem;
  left: -0.8rem;
  font-size: 1.5rem;
  background: var(--slidev-color-background);
  padding: 0.4rem;
  border-radius: 50%;
}

.question-callout p {
  font-size: 1rem;
  line-height: 1.5;
  margin: 0.6rem 0;
  opacity: 0.95;
}

.question-callout .highlight {
  color: #a8dadc;
  font-weight: 600;
}

/* TOP 3 섹션 */
.top3-section {
  margin: 3rem 0;
}

.top3-title {
  font-size: 3rem;
  font-weight: 700;
  margin-bottom: 3rem;
  text-align: center;
}

.top3-item {
  font-size: 1.5rem;
  line-height: 2;
  margin: 2rem 0;
}

.top3-item .number {
  display: inline-block;
  width: 2rem;
  height: 2rem;
  background: var(--slidev-color-primary);
  color: var(--slidev-color-background);
  border-radius: 50%;
  text-align: center;
  line-height: 2rem;
  margin-right: 1rem;
  font-weight: 700;
}

/* 26페이지 이후 개선된 스타일 */
.improved-layout {
  padding: 1rem 2rem;
  max-width: 1100px;
  margin: 0 auto;
}

.improved-layout h1 {
  font-size: 2rem;
  font-weight: 700;
  line-height: 1.1;
  margin-bottom: 0.4rem !important;
  letter-spacing: -0.02em;
}

.improved-layout h2 {
  font-size: 1.8rem;
  font-weight: 600;
  line-height: 1.4;
  margin: 1.5rem 0 1.2rem;
  letter-spacing: -0.01em;
  color: rgba(255, 255, 255, 0.95);
}

.improved-layout h3 {
  font-size: 1.2rem;
  font-weight: 500;
  line-height: 1.4;
  margin: 1rem 0 0.8rem;
  color: rgba(255, 255, 255, 0.9);
}

.improved-layout p {
  font-size: 1rem;
  line-height: 1.6;
  margin: 0.8rem 0 !important;
  letter-spacing: 0.01em;
  color: rgba(255, 255, 255, 0.85);
}

.improved-layout ul, .improved-layout ol {
  margin: 1.5rem 0;
  padding-left: 1.5rem;
}

.improved-layout li {
  font-size: 1rem;
  line-height: 1.6;
  margin: 0.5rem 0;
  color: rgba(255, 255, 255, 0.85);
}

.improved-layout blockquote {
  border-left: 4px solid rgba(255, 255, 255, 0.3);
  padding: 1rem 0 1rem 1.5rem !important;
  margin: 0.8rem 0 !important;
  font-size: 1rem;
  line-height: 1.6;
  font-style: italic;
  color: rgba(255, 255, 255, 0.8);
  background: linear-gradient(90deg, rgba(255, 255, 255, 0.05), transparent);
}

/* 메트릭 대시보드 스타일 */
.metrics-card {
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 12px;
  padding: 0.6rem 1rem;
  margin: 0.4rem 0;
}

.metrics-title {
  font-size: 0.9rem;
  font-weight: 600;
  margin-bottom: 0.3rem;
  color: #a8dadc;
  line-height: 1.2;
}

.metric-value {
  font-size: 1.4rem;
  font-weight: 700;
  color: #ffffff;
  margin: 0.1rem 0;
  line-height: 1.1;
}

.metric-label {
  font-size: 0.8rem;
  color: rgba(255, 255, 255, 0.7);
  margin-top: 0.15rem;
  line-height: 1.2;
}

/* Hexagonal Architecture 다이어그램 스타일 */
.hexagon-diagram {
  display: flex;
  justify-content: center;
  align-items: center;
  margin: 2rem auto;
  position: relative;
  height: 450px;
}

.hexagon-core {
  position: relative;
  width: 200px;
  height: 230px;
  background: linear-gradient(135deg, rgba(255, 255, 255, 0.1), rgba(255, 255, 255, 0.05));
  clip-path: polygon(30% 0%, 70% 0%, 100% 50%, 70% 100%, 30% 100%, 0% 50%);
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  border: 2px solid rgba(255, 255, 255, 0.3);
  backdrop-filter: blur(10px);
  z-index: 10;
}

.hexagon-core-title {
  font-size: 1.1rem;
  font-weight: 700;
  color: #ffffff;
  margin-bottom: 0.5rem;
}

.hexagon-core-subtitle {
  font-size: 0.75rem;
  color: rgba(255, 255, 255, 0.7);
  text-align: center;
  line-height: 1.4;
  padding: 0 1rem;
}

.adapter-box {
  position: absolute;
  background: rgba(168, 218, 220, 0.15);
  border: 1.5px solid rgba(168, 218, 220, 0.5);
  border-radius: 8px;
  padding: 0.8rem 1rem;
  min-width: 100px;
  text-align: center;
  font-size: 0.75rem;
  line-height: 1.4;
  color: rgba(255, 255, 255, 0.9);
  backdrop-filter: blur(5px);
}

.adapter-left-1 { top: 40px; left: 50px; }
.adapter-left-2 { top: 160px; left: 50px; }
.adapter-right-1 { top: 40px; right: 50px; }
.adapter-right-2 { top: 160px; right: 50px; }
.adapter-top { top: 0; left: 50%; transform: translateX(-50%); }
.adapter-bottom { bottom: 0; left: 50%; transform: translateX(-50%); }

.port-line {
  position: absolute;
  height: 2px;
  background: linear-gradient(90deg, rgba(168, 218, 220, 0.3), rgba(168, 218, 220, 0.1));
  z-index: 1;
}

.port-line-vertical {
  width: 2px;
  height: 60px;
  background: linear-gradient(180deg, rgba(168, 218, 220, 0.3), rgba(168, 218, 220, 0.1));
}

.port-label {
  font-size: 0.63rem;
  color: rgba(168, 218, 220, 0.8);
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.05em;
}
</style>

<div class="dots-pattern absolute inset-0"></div>
<div class="gradient-circle-top"></div>
<div class="gradient-circle-bottom"></div>

# Welcome to
# flex Home Ground

<div class="flex-logo"><img src="/flex-logo.png" alt="flex logo" /></div>

---
layout: two-cols
background: black
---

<div class="dots-pattern absolute inset-0"></div>
<div class="gradient-circle-top"></div>
<div class="gradient-circle-bottom"></div>

# Welcome to<br/>flex Home Ground

<div style="margin-top: 1.5rem; font-size: 1.2rem; line-height: 1.7;">

- 스낵과 음료를 자유롭게 즐기며, 편하게 flexible에 함께해 주세요.

- 네임스티커는 잘 보이게 부착해주세요.

- 다양한 분들과 관심있는 주제로 이야기 나누실 수 있도록 세션을 준비하였어요.

- 우측 QR코드 flexible 채널에 입장해주세요

- Wifi 사용 안내 (flex-guest / PW: flex=team)

- 화장실은 8층 로비 엘리베이터 앞 옆에 있어요.

</div>

::right::

<div style="display: flex; align-items: center; justify-content: center; height: 100%; flex-direction: column; gap: 1.5rem;">
  <div style="background: rgba(255,255,255,0.1); padding: 1.5rem; border-radius: 12px; text-align: center;">
    <div style="font-size: 1.1rem; font-weight: 600; margin-bottom: 0.8rem;">flexible 채널 입장하기</div>
    <div style="background: white; border-radius: 8px; padding: 1rem; display: flex; align-items: center; justify-content: center;">
      <QRCode
        value="https://discord.gg/AfjYtBr5"
        :width="200"
      />
    </div>
  </div>
</div>

<div class="flex-logo"><img src="/flex-logo.png" alt="flex logo" /></div>

---
layout: center
background: black
---

<div class="dots-pattern absolute inset-0"></div>
<div class="gradient-circle-top"></div>
<div class="gradient-circle-bottom"></div>

<div class="slide-title">
  <h1>flexible</h1>
  <h2>쌓이기만 하는 기술 부채, 도대체 언제 갚나요?</h2>
</div>

<div class="flex-logo"><img src="/flex-logo.png" alt="flex logo" /></div>

---
layout: center
background: black
---

<div class="dots-pattern absolute inset-0"></div>
<div class="gradient-circle-top"></div>
<div class="gradient-circle-bottom"></div>

<div class="text-5xl font-bold leading-relaxed">
  기술 부채, 당신의 현실은?
</div>

<div class="flex-logo"><img src="/flex-logo.png" alt="flex logo" /></div>

---
layout: default
background: black
---

<div style="padding: 0.8rem; max-width: 1100px; margin: 0 auto;">
<h2 style="font-size: 1.6rem; margin-bottom: 0.8rem; text-align: center;">가장 큰 문제</h2>
<div style="display: grid; gap: 0.6rem; max-width: 900px; margin: 0 auto;">
<div class="metrics-card"><div class="metrics-title">이 코드 왜 이렇게 짰는지 아는 사람이 아무도 없다</div><div class="metric-value">21%</div><div class="metric-label">코드 이력과 지식의 상실</div></div>
<div class="metrics-card"><div class="metrics-title">레거시 코드 건드리기가 무섭다</div><div class="metric-value">17%</div><div class="metric-label">변경의 두려움</div></div>
<div class="metrics-card"><div class="metrics-title">리팩토링 하자고 하면 '지금 할 때가 아니다'</div><div class="metric-value">17%</div><div class="metric-label">개선 기회의 반복적 좌절</div></div>
</div>
</div>

<div class="flex-logo"><img src="/flex-logo.png" alt="flex logo" /></div>

---
layout: default
background: black
---

<div style="padding: 0.8rem; max-width: 1100px; margin: 0 auto;">
<h2 style="font-size: 1.6rem; margin-bottom: 0.8rem; text-align: center;">관리 방식의 현실</h2>
<div style="display: grid; gap: 0.6rem; max-width: 900px; margin: 0 auto;">
<div class="metrics-card"><div class="metrics-title">심각한 이슈 터지면 그때 처리</div><div class="metric-value">31%</div><div class="metric-label">사후 대응</div></div>
<div class="metrics-card"><div class="metrics-title">주말/야간에 몰래(?) 조금씩 개선</div><div class="metric-value">25%</div><div class="metric-label">비공식 관리</div></div>
<div class="metrics-card"><div class="metrics-title">간헐적/정기적으로 정리 시간 갖기</div><div class="metric-value">19%</div><div class="metric-label">조직 차원 정책 (소수)</div></div>
</div>
<div style="text-align: center; margin-top: 0.8rem; font-size: 0.95rem; opacity: 0.9;">→ 56%가 <span style="color: #a8dadc; font-weight: 700;">사후 대응</span>이거나 <span style="color: #a8dadc; font-weight: 700;">개인 노력</span>에 의존</div>
</div>

<div class="flex-logo"><img src="/flex-logo.png" alt="flex logo" /></div>

---
layout: default
background: black
---

<div style="padding: 0.8rem; max-width: 1100px; margin: 0 auto;">
<h2 style="font-size: 1.6rem; margin-bottom: 0.8rem; text-align: center;">의사결정의 부재</h2>
<div style="display: grid; gap: 0.6rem; max-width: 900px; margin: 0 auto;">
<div class="metrics-card"><div class="metrics-title">백로그에만 쌓인다</div><div class="metric-value">23%</div><div class="metric-label">'언젠가 해야지'</div></div>
<div class="metrics-card"><div class="metrics-title">결정 기준이 없어서 매번 다르다</div><div class="metric-value">17%</div><div class="metric-label">일관성 부재</div></div>
<div class="metrics-card"><div class="metrics-title">PM/경영진이 결정, 항상 기능 개발 우선</div><div class="metric-value">15%</div><div class="metric-label">우선순위 편중</div></div>
</div>
<div style="text-align: center; margin-top: 0.8rem; font-size: 0.95rem; opacity: 0.9;">→ <span style="color: #a8dadc; font-weight: 700;">55%</span>가 명확한 기준 없이 의사결정</div>
</div>

<div class="flex-logo"><img src="/flex-logo.png" alt="flex logo" /></div>

---
layout: center
background: black
---

<div class="dots-pattern absolute inset-0"></div>
<div class="gradient-circle-top"></div>
<div class="gradient-circle-bottom"></div>

<div class="text-6xl font-bold">
  우리가 다룰 이야기
</div>

<div class="flex-logo"><img src="/flex-logo.png" alt="flex logo" /></div>

---
layout: default
background: black
---

<div class="question-callout">
  <p>
    <strong>극초기 스타트업</strong>이라 MVP를 끊임없이 찍어내고,
    굉장히 소규모의 인원들이 각기 다른 프로젝트와
    신규기능을 계속해서 더하고 있습니다.
  </p>
  <p>
    초기의 플렉스팀처럼 빠르게 MVP를 반복하며 다양한
    기능을 추가하는 상황에서, 기술 부채가 자연스럽게
    쌓이는데, <span class="highlight">이를 해결하기 위한 효과적인 전략은
    무엇일까요?</span>
  </p>
  <p>
    특히, 팀이 제한된 리소스와 빠른 속도를
    유지하면서도 안정성이나 성능 저하 없이 기술
    부채를 관리하는 방법에 대해 듣고 싶습니다.
  </p>
</div>

<div class="flex-logo"><img src="/flex-logo.png" alt="flex logo" /></div>

---
layout: center
background: black
---

<div class="dots-pattern absolute inset-0"></div>
<div class="gradient-circle-top"></div>
<div class="gradient-circle-bottom"></div>

<div class="text-5xl font-bold leading-relaxed">
  여러분이 던진 질문들
</div>

<div class="text-2xl" style="margin-top: 2rem; opacity: 0.8;">
  21개의 질문을 4가지 테마로 정리했습니다
</div>

<div class="flex-logo"><img src="/flex-logo.png" alt="flex logo" /></div>

---
layout: default
background: black
---

<div style="padding: 2rem 3rem;">
  <h2 style="font-size: 1.8rem; margin-bottom: 1.5rem;">
    A. 조직/문화/설득
  </h2>

  <div class="question-callout" style="margin-bottom: 1.2rem;">
    <p style="font-size: 1rem; margin: 0;">
      <span class="highlight">객관적인 판단 기준이 없는 문제</span>
    </p>
    <p style="font-size: 0.95rem; margin: 0.5rem 0 0 0; opacity: 0.9;">
      코드가 기술 부채인지 판단하고, 다른 사람을 설득하기 위한 기준이 필요합니다.
    </p>
  </div>

  <div class="question-callout" style="margin-bottom: 1.2rem;">
    <p style="font-size: 1rem; margin: 0;">
      <span class="highlight">팀 공감대 형성의 어려움</span>
    </p>
    <p style="font-size: 0.95rem; margin: 0.5rem 0 0 0; opacity: 0.9;">
      팀 전체가 기술 부채를 문제로 인식하고 함께 조치하도록 하려면 어떻게 해야 할까요?
    </p>
  </div>

  <div class="question-callout">
    <p style="font-size: 1rem; margin: 0;">
      <span class="highlight">경영진 설득의 근거 부족</span>
    </p>
    <p style="font-size: 0.95rem; margin: 0.5rem 0 0 0; opacity: 0.9;">
      기능 개발과 기술 부채 정리 사이의 균형을 어떻게 설득할 것인가?
    </p>
  </div>
</div>

<div class="flex-logo"><img src="/flex-logo.png" alt="flex logo" /></div>

---
layout: default
background: black
---

<div style="padding: 2rem 3rem;">
  <h2 style="font-size: 1.8rem; margin-bottom: 1.5rem;">
    B. 기술/실무/검증
  </h2>

  <div class="question-callout" style="margin-bottom: 1.2rem;">
    <p style="font-size: 1rem; margin: 0;">
      <span class="highlight">리팩토링 검증 방법</span>
    </p>
    <p style="font-size: 0.95rem; margin: 0.5rem 0 0 0; opacity: 0.9;">
      테스트 코드만으로는 확인하기 어려운 부분까지 어떻게 검증할 것인가?
    </p>
  </div>

  <div class="question-callout" style="margin-bottom: 1.2rem;">
    <p style="font-size: 1rem; margin: 0;">
      <span class="highlight">테스트 없는 레거시 개선</span>
    </p>
    <p style="font-size: 0.95rem; margin: 0.5rem 0 0 0; opacity: 0.9;">
      테스트 코드가 없는 상황에서 기술 부채를 어떻게 개선할 것인가?
    </p>
  </div>

  <div class="question-callout">
    <p style="font-size: 1rem; margin: 0;">
      <span class="highlight">대규모 코드 리팩토링</span>
    </p>
    <p style="font-size: 0.95rem; margin: 0.5rem 0 0 0; opacity: 0.9;">
      5000줄 이상의 초대형 클래스를 어떻게 분해하고 리팩토링할 것인가?
    </p>
  </div>
</div>

<div class="flex-logo"><img src="/flex-logo.png" alt="flex logo" /></div>

---
layout: default
background: black
---

<div style="padding: 2rem 3rem;">
  <h2 style="font-size: 1.8rem; margin-bottom: 1.5rem;">
    C. 리소스/시간/학습
  </h2>

  <div class="question-callout" style="margin-bottom: 1.2rem;">
    <p style="font-size: 1rem; margin: 0;">
      <span class="highlight">제한된 리소스의 현실</span>
    </p>
    <p style="font-size: 0.95rem; margin: 0.5rem 0 0 0; opacity: 0.9;">
      많은 일을 적은 인원으로 처리할 때, 기술 부채 해결을 어떻게 병행할 것인가?
    </p>
  </div>

  <div class="question-callout">
    <p style="font-size: 1rem; margin: 0;">
      <span class="highlight">주니어 개발자의 학습과 성장</span>
    </p>
    <p style="font-size: 0.95rem; margin: 0.5rem 0 0 0; opacity: 0.9;">
      시니어 멘토 없이 기술 부채를 인식하고 극복하는 방법은?
    </p>
  </div>
</div>

<div class="flex-logo"><img src="/flex-logo.png" alt="flex logo" /></div>

---
layout: default
background: black
---

<div style="padding: 2rem 3rem;">
  <h2 style="font-size: 1.8rem; margin-bottom: 1.5rem;">
    D. 플렉스 경험 사례
  </h2>

  <div class="question-callout" style="margin-bottom: 1.2rem;">
    <p style="font-size: 1rem; margin: 0;">
      <span class="highlight">초기 스타트업의 MVP 반복 전략</span>
    </p>
    <p style="font-size: 0.95rem; margin: 0.5rem 0 0 0; opacity: 0.9;">
      빠른 속도와 안정성 사이의 균형을 맞추며, 기술 부채를 관리하는 방법은?
    </p>
  </div>

  <div class="question-callout">
    <p style="font-size: 1rem; margin: 0;">
      <span class="highlight">기술 부채의 근거 만드는 과정</span>
    </p>
    <p style="font-size: 0.95rem; margin: 0.5rem 0 0 0; opacity: 0.9;">
      조직에 기술 부채 정리를 제안할 때, 어떻게 설득의 근거를 만들어가는가?
    </p>
  </div>
</div>

<div class="flex-logo"><img src="/flex-logo.png" alt="flex logo" /></div>

---
layout: center
background: black
---

<div class="dots-pattern absolute inset-0"></div>
<div class="gradient-circle-top"></div>
<div class="gradient-circle-bottom"></div>

<div class="text-4xl font-bold leading-relaxed" style="text-align: center;">
  오늘 함께 이 질문들에 대한<br/>
  답을 찾아가고 싶습니다
</div>

<div class="flex-logo"><img src="/flex-logo.png" alt="flex logo" /></div>

---
layout: center
background: black
---

<div class="dots-pattern absolute inset-0"></div>
<div class="gradient-circle-top"></div>
<div class="gradient-circle-bottom"></div>

<div class="text-5xl font-bold leading-relaxed" style="text-align: center;">
  기술 부채 해결의<br/>
  가장 큰 장벽
</div>

<div class="flex-logo"><img src="/flex-logo.png" alt="flex logo" /></div>

---
layout: default
background: black
---

<div style="padding: 1rem 2.5rem; max-width: 1100px; margin: 0 auto;">
<h2 style="font-size: 1.8rem; margin-bottom: 1rem; text-align: center;">설득의 벽</h2>
<div style="display: grid; gap: 1.2rem; max-width: 900px; margin: 0 auto;">
<div class="metrics-card"><div class="metrics-title">의사결정 기준 부재</div><div class="metric-value">39%</div><div class="metric-label">기준이 없거나 백로그만 쌓인다</div></div>
<div class="metrics-card"><div class="metrics-title">경영진 우선순위 편중</div><div class="metric-value">15%</div><div class="metric-label">거의 항상 기능 개발이 우선</div></div>
<div class="metrics-card"><div class="metrics-title">설득 근거 부족</div><div class="metric-value">9%</div><div class="metric-label">개선 필요성은 알지만 경영진 설득이 어렵다</div></div>
</div>
<div style="text-align: center; margin-top: 1rem; font-size: 1.1rem; opacity: 0.9;">→ 총 <span style="color: #a8dadc; font-weight: 700;">63%</span>가 "설득"의 문제에 직면</div>
</div>

<div class="flex-logo"><img src="/flex-logo.png" alt="flex logo" /></div>

---
layout: center
background: black
---

<div class="dots-pattern absolute inset-0"></div>
<div class="gradient-circle-top"></div>
<div class="gradient-circle-bottom"></div>

<div style="text-align: center; padding: 0 3rem;">
  <h2 style="font-size: 2.5rem; margin-bottom: 2rem;">그래서 우리에게 필요한 것은</h2>

  <div style="font-size: 1.8rem; line-height: 2; opacity: 0.95; margin: 3rem 0;">
    <p style="margin: 1.5rem 0;">대규모 리팩토링은 <span style="color: #a8dadc; font-weight: 600;">승인</span>이 필요하다</p>
    <p style="margin: 1.5rem 0;">하지만 <span style="color: #a8dadc; font-weight: 600;">점진적 개선</span>은<br/>일상 업무 속에서 가능하다</p>
    <p style="margin: 1.5rem 0; font-size: 1.5rem; opacity: 0.8;">"허락"보다 "습관"으로<br/>기술 부채를 줄여가는 방식</p>
  </div>
</div>

<div class="flex-logo"><img src="/flex-logo.png" alt="flex logo" /></div>

---
layout: default
background: black
---

<div class="improved-layout">
  <h1 style="text-align: center; margin-bottom: 0.4rem;">
    "he regretted coining the phrase<br/>'technical debt.'"
  </h1>

  <p style="text-align: center; font-size: 0.9rem; opacity: 0.7; margin-top: 0.4rem;">
    https://news.ycombinator.com/item?id=36636914
  </p>
</div>

<div class="flex-logo"><img src="/flex-logo.png" alt="flex logo" /></div>

---
layout: default
background: black
---

<div class="improved-layout">
  <blockquote>
    Ward Cunningham은 1992년에 "기술부채(Technical Debt)"라는 용어를 만들었지만,
    나중에 이 용어가 잘못 사용되는 것에 대해 후회를 표명했습니다.
  </blockquote>

  <p style="margin: 1rem 0;">
    이 용어가 사람들로 하여금 부채를 바닥 없이 쌓을 수 있다고 생각하게 만들었다고 했습니다.
  </p>

  <p style="margin: 1rem 0;">
    일단 부채가 조금 쌓이면, 더 쌓아도 되지 않겠냐는 식의 사고방식을 가능하게 했다는 것입니다.
  </p>
</div>

<div class="flex-logo"><img src="/flex-logo.png" alt="flex logo" /></div>

---
layout: default
background: black
---

<div class="improved-layout" style="padding: 1.8rem 3rem 1.5rem 3rem;">
  <h2 style="margin-bottom: 1.2rem; font-size: 1.8rem;">기술부채 메타포의 대안들</h2>

  <h3 style="margin-top: 0.8rem; margin-bottom: 0.5rem; font-size: 1.2rem;">1. Opportunity (기회)</h3>
  <p style="margin-left: 1.5rem; font-size: 0.9rem; color: rgba(255,255,255,0.8); line-height: 1.5; margin-top: 0; margin-bottom: 0.6rem;">
    Ward Cunningham의 제안<br/>
    • 좋은 관행이 "기회를 생산"하고, 그 기회를 "소비"<br/>
    • 긍정적 프레이밍: 품질을 높이는 방향
  </p>

  <h3 style="margin-top: 0.8rem; margin-bottom: 0.5rem; font-size: 1.2rem;">2. Design Integrity (설계 무결성)</h3>
  <p style="margin-left: 1.5rem; font-size: 0.9rem; color: rgba(255,255,255,0.8); line-height: 1.5; margin-top: 0; margin-bottom: 0.6rem;">
    Alberto Brandolini<br/>
    • "현재 코드베이스가 목적에 얼마나 맞는가?"<br/>
    • 빚을 갚는 것이 아니라 달성하고 보존하는 것
  </p>

  <h3 style="margin-top: 0.8rem; margin-bottom: 0.5rem; font-size: 1.2rem;">3. Trade-offs (트레이드오프)</h3>
  <p style="margin-left: 1.5rem; font-size: 0.9rem; color: rgba(255,255,255,0.8); line-height: 1.5; margin-top: 0; margin-bottom: 0.6rem;">
    • 부채가 아닌 의도적 선택과 절충안으로 프레이밍<br/>
    • 더 정확한 프레임워크로 평가됨
  </p>
</div>

<div class="flex-logo"><img src="/flex-logo.png" alt="flex logo" /></div>

---
layout: default
background: black
---

<div class="improved-layout" style="padding: 1.5rem;">
<h2 style="text-align: center; margin-bottom: 1.5rem; font-size: 1.5rem;">🚴 케이던스 → 기어 → 도달 거리</h2>

<p style="text-align: center; font-size: 0.9rem; color: rgba(255,255,255,0.7); margin-bottom: 1.5rem;">
기술부채가 케이던스를 낮추고, 낮은 케이던스는 기어 변속을 막아 목표에 도달하지 못한다
</p>

<div style="display: flex; justify-content: space-around; align-items: center; margin: 1.5rem 0;">
<div style="text-align: center;">
<div style="font-size: 2.5rem;">🚴‍♂️</div>
<div style="font-size: 1rem; font-weight: 600; margin-top: 0.4rem;">Sprint 1</div>
<div style="font-size: 0.8rem; color: #4ade80; margin-top: 0.25rem;">90 RPM ✓</div>
<div style="font-size: 0.75rem; opacity: 0.8;">높은 기어</div>
<div style="font-size: 1.2rem; margin-top: 0.4rem;">5️⃣</div>
<div style="font-size: 0.75rem; opacity: 0.8;">100% 달성</div>
</div>

<div style="text-align: center;">
<div style="font-size: 2.5rem;">🚴</div>
<div style="font-size: 1rem; font-weight: 600; margin-top: 0.4rem;">Sprint 2-3</div>
<div style="font-size: 0.8rem; color: #fbbf24; margin-top: 0.25rem;">60 RPM ⚠️</div>
<div style="font-size: 0.75rem; opacity: 0.8;">중간 기어</div>
<div style="font-size: 1.2rem; margin-top: 0.4rem;">3️⃣</div>
<div style="font-size: 0.75rem; opacity: 0.8;">65% 달성</div>
</div>

<div style="text-align: center;">
<div style="font-size: 2.5rem;">🚴‍♀️</div>
<div style="font-size: 1rem; font-weight: 600; margin-top: 0.4rem;">Sprint 4-5+</div>
<div style="font-size: 0.8rem; color: #ef4444; margin-top: 0.25rem;">40 RPM ⚠️</div>
<div style="font-size: 0.75rem; opacity: 0.8;">낮은 기어</div>
<div style="font-size: 1.2rem; margin-top: 0.4rem;">1️⃣</div>
<div style="font-size: 0.75rem; opacity: 0.8;">35% 달성</div>
</div>
</div>
</div>

<div class="flex-logo"><img src="/flex-logo.png" alt="flex logo" /></div>

---
layout: default
background: black
---

<div class="improved-layout" style="padding: 2rem;">
<h2 style="text-align: center; margin-bottom: 2.5rem; font-size: 1.6rem;">추상적 메타포에서 측정 가능한 비즈니스 영향으로</h2>

<div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 1.5rem; margin-top: 1rem;">
<div class="metrics-card" style="padding: 1.2rem;">
<div class="metrics-title" style="display: flex; align-items: center; gap: 0.5rem; margin-bottom: 0.8rem;">
<span style="font-size: 1.2rem;">🕐</span>
<span style="font-size: 1rem; font-weight: 600; color: #a8dadc;">Lost Time</span>
</div>
<div class="metric-value" style="font-size: 2rem; margin: 0.5rem 0;">150</div>
<div class="metric-label" style="font-size: 0.8rem; margin-bottom: 0.8rem;">hours/month lost</div>
<div style="font-size: 0.63rem; line-height: 1.2; opacity: 0.7;">
• Build: 15min → 45min<br/>
• Bug fix: 2hrs → 8hrs<br/>
• Onboarding: 1wk → 4wks
</div>
</div>

<div class="metrics-card" style="padding: 1.2rem;">
<div class="metrics-title" style="display: flex; align-items: center; gap: 0.5rem; margin-bottom: 0.8rem;">
<span style="font-size: 1.2rem;">💰</span>
<span style="font-size: 1rem; font-weight: 600; color: #a8dadc;">Wasted Cost</span>
</div>
<div class="metric-value" style="font-size: 2rem; margin: 0.5rem 0;">$50K</div>
<div class="metric-label" style="font-size: 0.8rem; margin-bottom: 0.8rem;">per year wasted</div>
<div style="font-size: 0.63rem; line-height: 1.2; opacity: 0.7;">
• Dev salary: $50K/year<br/>
• Opportunity: $200K<br/>
• Support: $30K/year
</div>
</div>

<div class="metrics-card" style="padding: 1.2rem;">
<div class="metrics-title" style="display: flex; align-items: center; gap: 0.5rem; margin-bottom: 0.8rem;">
<span style="font-size: 1.2rem;">📉</span>
<span style="font-size: 1rem; font-weight: 600; color: #a8dadc;">Decreasing Velocity</span>
</div>
<div class="metric-value" style="font-size: 2rem; margin: 0.5rem 0;">40%</div>
<div class="metric-label" style="font-size: 0.8rem; margin-bottom: 0.8rem;">slower delivery</div>
<div style="font-size: 0.63rem; line-height: 1.2; opacity: 0.7;">
• Sprint capacity: -40%<br/>
• Features: 10 → 4/qtr<br/>
• Time to market: 2x
</div>
</div>
</div>
</div>

<div class="flex-logo"><img src="/flex-logo.png" alt="flex logo" /></div>

---
layout: center
background: black
class: text-center
---

<div class="dots-pattern absolute inset-0"></div>
<div class="gradient-circle-top"></div>
<div class="gradient-circle-bottom"></div>

<div class="text-6xl font-bold leading-relaxed">
  flex가 기술부채를<br/>
  해결한 사례
</div>

<div class="text-3xl mt-8 opacity-80">
  Hexagonal Modular Monolith
</div>

<div class="flex-logo"><img src="/flex-logo.png" alt="flex logo" /></div>

---
layout: default
background: black
---

<div class="improved-layout" style="padding: 2rem 3rem 1.5rem 3rem;">
  <h1 style="font-size: 2.2rem; margin-bottom: 1.5rem;">문제 상황: 레거시가 되기 쉬운 구조</h1>

  <div style="margin-top: 1rem;">
    <h3 style="font-size: 1.4rem; margin-bottom: 0.6rem;">@ComponentScan의 저주</h3>
    <ul style="margin-left: 2rem; margin-top: 0.4rem; margin-bottom: 0.6rem;">
      <li style="font-size: 0.95rem; line-height: 1.5; margin: 0.3rem 0;">모든 Bean이 자동 스캔되어 등록</li>
      <li style="font-size: 0.95rem; line-height: 1.5; margin: 0.3rem 0;">도메인 간 참조 관계의 위계가 관리되지 않음</li>
      <li style="font-size: 0.95rem; line-height: 1.5; margin: 0.3rem 0;">도메인 경계를 넘는 참조와 결합이 발생하기 쉬움</li>
      <li style="font-size: 0.95rem; line-height: 1.5; margin: 0.3rem 0;">아주 쉽게 발생하는 순환 참조 (@Lazy가 있다면 위험 신호)</li>
    </ul>
  </div>

  <div style="margin-top: 1rem;">
    <h3 style="font-size: 1.4rem; margin-bottom: 0.6rem;">Common 모듈의 딜레마</h3>
    <ul style="margin-left: 2rem; margin-top: 0.4rem; margin-bottom: 0.6rem;">
      <li style="font-size: 0.95rem; line-height: 1.5; margin: 0.3rem 0;">공통 사용을 위해 대부분의 Bean을 Common에 선언</li>
      <li style="font-size: 0.95rem; line-height: 1.5; margin: 0.3rem 0;">일부 애플리케이션에서만 필요한 경우 제외가 더 어려움</li>
      <li style="font-size: 0.95rem; line-height: 1.5; margin: 0.3rem 0;">결국 copy & paste 선택 → DRY 원칙 위반</li>
    </ul>
  </div>
</div>

<div class="flex-logo"><img src="/flex-logo.png" alt="flex logo" /></div>

---
layout: default
background: black
---

<div class="improved-layout" style="padding: 0.7rem 3rem 0.4rem 3rem;"><h1 style="margin-bottom: 0.45rem; font-size: 1.65rem;">flex의 해결 방법: Hexagonal Modular Monolith</h1><div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1.1rem; align-items: start;"><div><h3 style="font-size: 0.95rem; margin-bottom: 0.28rem;">핵심 원칙</h3><ul style="margin-left: 1.5rem; font-size: 0.7rem; line-height: 1.22;"><li style="margin: 0.16rem 0;"><strong>@ComponentScan 버리기</strong> → Spring Boot Auto Configuration 활용</li><li style="margin: 0.16rem 0;"><strong>코드와 Configuration의 분리</strong> → 메타데이터 기반 설정</li><li style="margin: 0.16rem 0;"><strong>엄격한 격리, 강력한 기본값</strong> → Hexagonal Architecture 적용</li></ul><h3 style="font-size: 0.95rem; margin-top: 0.65rem; margin-bottom: 0.28rem;">구현 방식</h3><ul style="margin-left: 1.5rem; font-size: 0.7rem; line-height: 1.22;"><li style="margin: 0.16rem 0;">Gradle Module로 Layer 분리 (api, service, repository, model 등)</li><li style="margin: 0.16rem 0;">Spring Boot Auto Configuration으로 필요한 모듈만 자동 구성</li><li style="margin: 0.16rem 0;">도메인별로 독립적인 모듈 구조 유지</li></ul></div><div class="hexagon-diagram" style="height: 270px; margin: 0;"><div class="hexagon-core" style="width: 135px; height: 157px;"><div class="hexagon-core-title" style="font-size: 0.83rem;">Domain Logic</div><div class="hexagon-core-subtitle" style="font-size: 0.56rem;">Business Rules / Use Cases / Domain Models</div></div><div class="adapter-box" style="position: absolute; top: 18px; left: 18px; padding: 0.36rem 0.56rem; font-size: 0.56rem; min-width: 68px;"><div class="port-label" style="font-size: 0.47rem;">Primary Port</div>REST API Controller</div><div class="adapter-box" style="position: absolute; top: 105px; left: 18px; padding: 0.36rem 0.56rem; font-size: 0.56rem; min-width: 68px;"><div class="port-label" style="font-size: 0.47rem;">Primary Port</div>gRPC Service</div><div class="adapter-box" style="position: absolute; top: 18px; right: 18px; padding: 0.36rem 0.56rem; font-size: 0.56rem; min-width: 68px;"><div class="port-label" style="font-size: 0.47rem;">Secondary Port</div>Database Repository</div><div class="adapter-box" style="position: absolute; top: 105px; right: 18px; padding: 0.36rem 0.56rem; font-size: 0.56rem; min-width: 68px;"><div class="port-label" style="font-size: 0.47rem;">Secondary Port</div>External API Client</div><div class="adapter-box" style="position: absolute; top: 0; left: 50%; transform: translateX(-50%); padding: 0.36rem 0.56rem; font-size: 0.56rem; min-width: 68px;"><div class="port-label" style="font-size: 0.47rem;">Primary Port</div>Event Handler</div><div class="adapter-box" style="position: absolute; bottom: 0; left: 50%; transform: translateX(-50%); padding: 0.36rem 0.56rem; font-size: 0.56rem; min-width: 68px;"><div class="port-label" style="font-size: 0.47rem;">Secondary Port</div>Message Queue</div></div></div></div>

<div class="flex-logo"><img src="/flex-logo.png" alt="flex logo" /></div>

---
layout: default
background: black
---

<div class="improved-layout">
  <h1>Gradle Module 구조: 모듈 구성</h1>

  <div style="margin-top: 3rem;">
    <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 2rem; margin: 2rem 0;">
      <div style="background: rgba(6, 182, 212, 0.1); border: 2px solid #06b6d4; border-radius: 10px; padding: 1.5rem;">
        <h4 style="color: #06b6d4; margin-bottom: 1rem; font-size: 1.1rem;">module-order</h4>
        <ul style="list-style: none; padding: 0; font-size: 0.9rem;">
          <li style="padding: 0.4rem 0; opacity: 0.8;">domain/</li>
          <li style="padding: 0.4rem 0; color: #fbbf24; font-weight: 600;">application/ ⭐</li>
          <li style="padding: 0.4rem 0; opacity: 0.8;">adapter-in-web/</li>
          <li style="padding: 0.4rem 0; opacity: 0.8;">adapter-out-persistence/</li>
        </ul>
      </div>
      <div style="background: rgba(168, 85, 247, 0.1); border: 2px solid #a855f7; border-radius: 10px; padding: 1.5rem;">
        <h4 style="color: #a855f7; margin-bottom: 1rem; font-size: 1.1rem;">module-payment</h4>
        <ul style="list-style: none; padding: 0; font-size: 0.9rem;">
          <li style="padding: 0.4rem 0; opacity: 0.8;">domain/</li>
          <li style="padding: 0.4rem 0; color: #fbbf24; font-weight: 600;">application/ ⭐</li>
          <li style="padding: 0.4rem 0; opacity: 0.8;">adapter-in-event/</li>
          <li style="padding: 0.4rem 0; opacity: 0.8;">adapter-out-api/</li>
        </ul>
      </div>
      <div style="background: rgba(16, 185, 129, 0.1); border: 2px solid #10b981; border-radius: 10px; padding: 1.5rem;">
        <h4 style="color: #10b981; margin-bottom: 1rem; font-size: 1.1rem;">boot</h4>
        <ul style="list-style: none; padding: 0; font-size: 0.9rem;">
          <li style="padding: 0.4rem 0; color: #34d399;">Application.kt</li>
          <li style="padding: 0.4rem 0; color: #34d399;">runtime 의존</li>
        </ul>
      </div>
    </div>
  </div>

  <p style="text-align: center; margin-top: 3rem; font-size: 1rem; opacity: 0.9;">
    각 모듈은 헥사고널 구조를 가지며<br/>
    <strong style="color: #fbbf24;">application 레이어(포트)</strong>를 통해서만 통신
  </p>
</div>

<div class="flex-logo"><img src="/flex-logo.png" alt="flex logo" /></div>

---
layout: default
background: black
---

<div class="improved-layout" style="overflow: hidden; max-height: 100vh;">
  <h1 style="margin: 0.3rem 0 0.4rem 0; font-size: 1.8rem; line-height: 1.3;">Gradle Module 구조: 의존성 흐름</h1>

  <div style="margin-top: 0.4rem; background: rgba(255,255,255,0.03); border-radius: 8px; padding: 0.8rem;">
    <h4 style="color: #fbbf24; margin: 0 0 0.5rem 0; font-size: 0.9rem;">모듈 간 의존성 흐름</h4>
    <div style="display: flex; align-items: center; justify-content: center; gap: 0.7rem; margin: 0.4rem 0;">
      <div style="background: rgba(168, 85, 247, 0.2); border: 2px solid #a855f7; border-radius: 6px; padding: 0.5rem; text-align: center;">
        <div style="font-weight: 600; color: #c084fc; font-size: 0.8rem;">module-payment</div>
        <div style="font-size: 0.7rem; opacity: 0.7; margin-top: 0.2rem;">(결제)</div>
      </div>
      <div style="font-size: 1.2rem; color: #64748b;">→</div>
      <div style="background: rgba(6, 182, 212, 0.2); border: 2px solid #06b6d4; border-radius: 6px; padding: 0.5rem; text-align: center;">
        <div style="font-weight: 600; color: #67e8f9; font-size: 0.8rem;">module-order</div>
        <div style="font-weight: 600; color: #67e8f9; font-size: 0.8rem;">:infrastructure</div>
        <div style="font-size: 0.7rem; opacity: 0.7; margin-top: 0.2rem;">(포트)</div>
      </div>
    </div>
    <pre style="background: #0f172a; border: 1px solid #334155; border-radius: 6px; padding: 0.6rem; margin-top: 0.4rem; font-size: 0.7rem; color: #cbd5e0; line-height: 1.3;"><code>dependencies {
    implementation(project(":module-order:infrastructure"))
}</code></pre>
  </div>

  <p style="text-align: center; margin-top: 0.4rem; margin-bottom: 0; font-size: 0.75rem; opacity: 0.9;">
    Gradle이 컴파일 타임에 모듈 경계를 강제<br/>
    <strong style="color: #fbbf24;">포트(infrastructure)를 통해서만 접근 가능</strong>
  </p>
</div>

<div class="flex-logo"><img src="/flex-logo.png" alt="flex logo" /></div>

---
layout: default
background: black
---

<div class="improved-layout" style="overflow: hidden; max-height: 100vh;">
  <h1 style="margin: 0.3rem 0 0.4rem 0; font-size: 1.8rem; line-height: 1.3;">전환 전: 기존 모놀리스</h1>

  <div style="margin-top: 0.4rem; max-width: 700px; margin-left: auto; margin-right: auto; width: 100%;">
    <div style="background: rgba(239, 68, 68, 0.1); border: 3px solid #ef4444; border-radius: 8px; padding: 0.8rem;">
      <h3 style="color: #f87171; margin: 0 0 0.5rem 0; text-align: center; font-size: 0.95rem;">기존 모놀리스의 문제점</h3>
      <ul style="margin: 0; padding-left: 1.2rem; font-size: 0.8rem; line-height: 1.3;">
        <li style="margin: 0.15rem 0;">ComponentScan으로 전역 결합</li>
        <li style="margin: 0.15rem 0;">순환 참조 발생</li>
        <li style="margin: 0.15rem 0;">코드 한 줄 수정 → 전체 영향</li>
        <li style="margin: 0.15rem 0;">테스트 실행 시간 증가</li>
        <li style="margin: 0.15rem 0;">신규 기능 개발 속도 저하</li>
        <li style="margin: 0.15rem 0;">기술부채 기하급수적 증가</li>
        <li style="font-weight: 600; color: #ef4444; margin: 0.15rem 0;">케이던스 40 RPM ⚠️</li>
      </ul>
    </div>
  </div>
</div>

<div class="flex-logo"><img src="/flex-logo.png" alt="flex logo" /></div>

---
layout: default
background: black
---

<div class="improved-layout">
  <h1 style="margin: 0.2rem 0 0.3rem 0; font-size: 1.5rem;">전환 후: Hexagonal Modular Monolith</h1>
  <div style="background: rgba(16, 185, 129, 0.1); border: 1px solid #10b981; border-radius: 3px; padding: 0.3rem; margin-bottom: 0.2rem;">
    <ul style="margin: 0; padding-left: 0.9rem; font-size: 0.65rem; line-height: 1.05;">
      <li style="margin: 0.05rem 0;">명확한 모듈 경계</li>
      <li style="margin: 0.05rem 0;">컴파일 타임 의존성 검증</li>
      <li style="margin: 0.05rem 0;">변경 영향 범위 제한</li>
      <li style="margin: 0.05rem 0;">모듈별 독립 테스트</li>
      <li style="margin: 0.05rem 0;">일정한 개발 속도 유지</li>
      <li style="margin: 0.05rem 0;">기술부채 선형적 관리</li>
      <li style="font-weight: 600; color: #10b981; margin: 0.05rem 0;">케이던스 90 RPM ✓</li>
    </ul>
  </div>
  <div style="background: linear-gradient(135deg, rgba(251, 191, 36, 0.2), rgba(245, 158, 11, 0.2)); border: 1px solid #f59e0b; border-radius: 3px; padding: 0.25rem; text-align: center;">
    <p style="color: #fbbf24; font-size: 0.6rem; margin: 0;">
      <strong>3배</strong> 개선 · <strong>60%</strong> 감소
    </p>
  </div>
</div>

<div class="flex-logo"><img src="/flex-logo.png" alt="flex logo" /></div>

---
layout: default
background: black
---

<div class="improved-layout" style="padding: 0.7rem 3rem;">
  <h1 style="font-size: 1.2rem; margin-bottom: 0.3rem;">실전 적용 전략</h1>

  <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 0.45rem; margin-top: 0.45rem;">
  <div style="background: rgba(255,255,255,0.03); border: 2px solid #334155; border-radius: 8px; padding: 0.4rem;">
    <h3 style="color: #34d399; font-size: 0.8rem; margin-bottom: 0.25rem;">1. 도메인 식별</h3>
    <p style="font-size: 0.63rem; line-height: 1.2; opacity: 0.85;">
      이벤트 스토밍이나 DDD로 바운디드 컨텍스트 파악
    </p>
    <div style="background: rgba(6, 182, 212, 0.1); border-left: 3px solid #06b6d4; padding: 0.3rem; margin-top: 0.3rem; border-radius: 5px; font-size: 0.6rem; opacity: 0.8;">
      예: Order, Payment, Shipping, Notification
    </div>
  </div>

  <div style="background: rgba(255,255,255,0.03); border: 2px solid #334155; border-radius: 8px; padding: 0.4rem;">
    <h3 style="color: #34d399; font-size: 0.8rem; margin-bottom: 0.25rem;">2. 점진적 분리</h3>
    <p style="font-size: 0.63rem; line-height: 1.2; opacity: 0.85;">
      한 번에 전환하지 말고, 하나씩 모듈로 추출
    </p>
    <div style="background: rgba(6, 182, 212, 0.1); border-left: 3px solid #06b6d4; padding: 0.3rem; margin-top: 0.3rem; border-radius: 5px; font-size: 0.6rem; opacity: 0.8;">
      Sprint 마다 1개 모듈 분리 (Strangler Pattern)
    </div>
  </div>

  <div style="background: rgba(255,255,255,0.03); border: 2px solid #334155; border-radius: 8px; padding: 0.4rem;">
    <h3 style="color: #34d399; font-size: 0.8rem; margin-bottom: 0.25rem;">3. 포트 우선 정의</h3>
    <p style="font-size: 0.63rem; line-height: 1.2; opacity: 0.85;">
      모듈 간 인터페이스를 먼저 설계
    </p>
    <div style="background: rgba(6, 182, 212, 0.1); border-left: 3px solid #06b6d4; padding: 0.3rem; margin-top: 0.3rem; border-radius: 5px; font-size: 0.6rem; opacity: 0.8;">
      OrderPort, PaymentPort 등 계약 정의
    </div>
  </div>

  <div style="background: rgba(255,255,255,0.03); border: 2px solid #334155; border-radius: 8px; padding: 0.4rem;">
    <h3 style="color: #34d399; font-size: 0.8rem; margin-bottom: 0.25rem;">4. 테스트로 검증</h3>
    <p style="font-size: 0.63rem; line-height: 1.2; opacity: 0.85;">
      Architecture Test로 의존성 규칙 강제
    </p>
    <div style="background: rgba(6, 182, 212, 0.1); border-left: 3px solid #06b6d4; padding: 0.3rem; margin-top: 0.3rem; border-radius: 5px; font-size: 0.6rem; opacity: 0.8;">
      ArchUnit으로 레이어/모듈 규칙 검증
    </div>
  </div>

  <div style="background: rgba(255,255,255,0.03); border: 2px solid #334155; border-radius: 8px; padding: 0.4rem;">
    <h3 style="color: #34d399; font-size: 0.8rem; margin-bottom: 0.25rem;">5. 문서화</h3>
    <p style="font-size: 0.63rem; line-height: 1.2; opacity: 0.85;">
      모듈 경계와 책임을 명확히 기록
    </p>
    <div style="background: rgba(6, 182, 212, 0.1); border-left: 3px solid #06b6d4; padding: 0.3rem; margin-top: 0.3rem; border-radius: 5px; font-size: 0.6rem; opacity: 0.8;">
      README, Architecture Decision Record
    </div>
  </div>

  <div style="background: rgba(255,255,255,0.03); border: 2px solid #334155; border-radius: 8px; padding: 0.4rem;">
    <h3 style="color: #34d399; font-size: 0.8rem; margin-bottom: 0.25rem;">6. 팀 교육</h3>
    <p style="font-size: 0.63rem; line-height: 1.2; opacity: 0.85;">
      헥사고널 아키텍처와 모듈 규칙 공유
    </p>
    <div style="background: rgba(6, 182, 212, 0.1); border-left: 3px solid #06b6d4; padding: 0.3rem; margin-top: 0.3rem; border-radius: 5px; font-size: 0.6rem; opacity: 0.8;">
      코드 리뷰로 패턴 강화
    </div>
  </div>
  </div>
</div>

<div class="flex-logo"><img src="/flex-logo.png" alt="flex logo" /></div>

---
layout: default
background: black
---

<div class="improved-layout" style="padding: 0.35rem 2.5rem;">
  <h1 style="text-align: center; margin-bottom: 0.18rem; font-size: 1.02rem;">샘플 프로젝트</h1>

  <div style="background: rgba(255,255,255,0.05); border: 2px solid rgba(255,255,255,0.1); border-radius: 8px; padding: 0.35rem; margin: 0.18rem 0;">
    <h2 style="color: #06b6d4; font-size: 0.7rem; margin-bottom: 0.08rem;">flex team의 Hexagonal Module Sample</h2>
    <p style="font-size: 0.56rem; margin: 0.08rem 0; line-height: 1.12;">
      <a href="https://github.com/flex-public/hexagonal-module-sample" style="color: #34d399; text-decoration: underline;">
        https://github.com/flex-public/hexagonal-module-sample
      </a>
    </p>
    <h3 style="color: #fbbf24; font-size: 0.66rem; margin: 0.18rem 0 0.08rem;">주요 특징</h3>
    <ul style="list-style: none; padding: 0; font-size: 0.56rem; line-height: 1.12; margin: 0;">
      <li style="margin: 0.01rem 0;">✅ Spring Boot + Gradle Multi-Module</li>
      <li style="margin: 0.01rem 0;">✅ Hexagonal Architecture 구조</li>
      <li style="margin: 0.01rem 0;">✅ 모듈별 독립적인 빌드 및 테스트</li>
      <li style="margin: 0.01rem 0;">✅ TestContainers 기반 통합 테스트</li>
      <li style="margin: 0.01rem 0;">✅ Swagger UI 제공</li>
    </ul>
    <h3 style="color: #fbbf24; font-size: 0.66rem; margin: 0.16rem 0 0.06rem;">빠른 시작</h3>
    <div style="background: rgba(0,0,0,0.3); border: 1px solid rgba(255,255,255,0.1); border-radius: 5px; padding: 0.18rem; font-family: monospace; font-size: 0.5rem; line-height: 1.08;">
      <p style="margin: 0.01rem 0;"><span style="color: #34d399;">$</span> ./gradlew check      <span style="color: #666;"># 전체 검증</span></p>
      <p style="margin: 0.01rem 0;"><span style="color: #34d399;">$</span> ./gradlew bootRun    <span style="color: #666;"># 서버 실행 (8080 포트)</span></p>
    </div>
    <h3 style="color: #fbbf24; font-size: 0.66rem; margin: 0.16rem 0 0.06rem;">Swagger UI</h3>
    <p style="font-size: 0.56rem; margin: 0.06rem 0; line-height: 1.12;">
      <a href="http://localhost:8080/swagger-ui.html" style="color: #34d399; text-decoration: underline;">
        http://localhost:8080/swagger-ui.html
      </a>
    </p>
  </div>

  <div style="text-align: center; margin-top: 0.25rem; background: linear-gradient(135deg, rgba(251, 191, 36, 0.2), rgba(245, 158, 11, 0.2)); border: 3px solid #f59e0b; border-radius: 10px; padding: 0.35rem; max-width: 800px; margin: 0.25rem auto 0;">
    <h3 style="color: #fbbf24; font-size: 0.72rem; margin-bottom: 0.08rem;">실제로 돌아가는 코드로 학습하세요</h3>
    <p style="font-size: 0.58rem; line-height: 1.18; margin: 0;">
      최소한의 코드로 구조를 표현한 예제<br/>
      Discord 커뮤니티에서 논의 가능
    </p>
  </div>
</div>

<div class="flex-logo"><img src="/flex-logo.png" alt="flex logo" /></div>

---
layout: default
background: black
---

<div class="improved-layout">
  <h1 style="font-size: 32px; line-height: 1.1; margin-bottom: 16px;">적용 결과와 이점</h1>

  <div style="margin-top: 12px;">
    <h3 style="font-size: 17px; line-height: 1.2; margin-top: 12px; margin-bottom: 8px;">1. 명확한 의존성 관리</h3>
    <ul style="margin-left: 2rem; margin-top: 4px; margin-bottom: 4px;">
      <li style="font-size: 13px; line-height: 1.35; margin-top: 3px; margin-bottom: 3px;">Gradle dependency만 추가하면 필요한 기능이 자동 활성화</li>
      <li style="font-size: 13px; line-height: 1.35; margin-top: 3px; margin-bottom: 3px;">순환 참조 원천 차단</li>
      <li style="font-size: 13px; line-height: 1.35; margin-top: 3px; margin-bottom: 3px;">도메인 경계가 명확하게 유지됨</li>
    </ul>
  </div>

  <div style="margin-top: 12px;">
    <h3 style="font-size: 17px; line-height: 1.2; margin-top: 12px; margin-bottom: 8px;">2. 테스트 용이성 향상</h3>
    <ul style="margin-left: 2rem; margin-top: 4px; margin-bottom: 4px;">
      <li style="font-size: 13px; line-height: 1.35; margin-top: 3px; margin-bottom: 3px;">MockBean/MockitoBean 사용 최소화</li>
      <li style="font-size: 13px; line-height: 1.35; margin-top: 3px; margin-bottom: 3px;">진정한 Integration Test 가능</li>
      <li style="font-size: 13px; line-height: 1.35; margin-top: 3px; margin-bottom: 3px;">격리된 모듈 단위 테스트</li>
    </ul>
  </div>

  <div style="margin-top: 12px;">
    <h3 style="font-size: 17px; line-height: 1.2; margin-top: 12px; margin-bottom: 8px;">3. 개발 생산성 향상</h3>
    <ul style="margin-left: 2rem; margin-top: 4px; margin-bottom: 4px;">
      <li style="font-size: 13px; line-height: 1.35; margin-top: 3px; margin-bottom: 3px;">어떤 모듈을 사용해야 할지 자연스러운 가이드 제공</li>
      <li style="font-size: 13px; line-height: 1.35; margin-top: 3px; margin-bottom: 3px;">신규 기능 추가 시 구조 고민 시간 감소</li>
      <li style="font-size: 13px; line-height: 1.35; margin-top: 3px; margin-bottom: 3px;">팀 전체의 코드 일관성 유지</li>
    </ul>
  </div>
</div>

<div class="flex-logo"><img src="/flex-logo.png" alt="flex logo" /></div>

---
layout: default
background: black
---

<div class="improved-layout">
  <h1>교훈: 레거시를 대물림하지 않기 위해</h1>

  <blockquote style="margin: 2rem 0; font-size: 1.1rem;">
    "한 번에 모든 것을 바꿀 수는 없습니다.<br/>
    그리고 그럴 필요도 없습니다."
  </blockquote>

  <div style="margin-top: 2rem;">
    <h3>지속적 개선의 핵심</h3>
    <ul style="margin-left: 2rem;">
      <li><strong>쉬워야 하는 변경과 어려워야 하는 변경의 격리</strong></li>
      <li><strong>재사용성의 scope에 따라 코드 저장소 분리</strong></li>
      <li><strong>모듈 구성의 표준화</strong> - 다를 필요가 없는 것들을 같은 형상으로 유지</li>
      <li><strong>비즈니스 특성에 맞는 아키텍처 선택</strong></li>
    </ul>
  </div>

  <p style="margin-top: 2rem; font-size: 1rem; opacity: 0.8;">
    flex는 Single Monolith → Modular Monolith → Hexagonal Modular Monoliths → MSA로
    점진적으로 진화하며 각 단계에서 필요한 아키텍처를 선택했습니다.
  </p>
</div>

<div class="flex-logo"><img src="/flex-logo.png" alt="flex logo" /></div>

---
layout: section
background: black
---

<div class="dots-pattern absolute inset-0"></div>
<div class="gradient-circle-top"></div>
<div class="gradient-circle-bottom"></div>

# 부록: 기술 상세
### Technical Deep Dive

<div class="flex-logo"><img src="/flex-logo.png" alt="flex logo" /></div>

---
background: black
---

<div class="dots-pattern absolute inset-0"></div>
<div class="gradient-circle-top"></div>
<div class="gradient-circle-bottom"></div>

<div class="improved-layout">
<h1>레거시의 정의</h1>
<div style="display: grid; grid-template-columns: 1fr 1fr; gap: 2rem; margin-top: 1.5rem;">
<div>
<h3 style="color: #ff6b6b;">❌ 흔한 오해</h3>
<ul style="font-size: 0.9rem; line-height: 1.6;">
<li>오래된 코드 = 레거시?</li>
<li>특정 기술 스택 = 레거시?</li>
<li>다른 사람이 작성한 코드 = 레거시?</li>
</ul>
</div>
<div>
<h3 style="color: #4ecdc4;">✅ 실제 정의</h3>
<ul style="font-size: 0.9rem; line-height: 1.6;">
<li><strong>변경하기 어려운 코드</strong></li>
<li><strong>이해하기 어려운 코드</strong></li>
<li><strong>테스트하기 어려운 코드</strong></li>
</ul>
</div>
</div>
<blockquote style="margin-top: 1.5rem; font-size: 0.95rem; border-left: 3px solid #4ecdc4; padding-left: 1rem;">
"레거시 코드는 단순히 테스트가 없는 코드다"<br/>
<span style="opacity: 0.7;">- Michael Feathers, Working Effectively with Legacy Code</span>
</blockquote>
<p style="margin-top: 1rem; font-size: 0.85rem; opacity: 0.8;">
→ 핵심은 <strong>나이</strong>가 아니라 <strong>변경 용이성</strong>입니다
</p>
</div>

<div class="flex-logo"><img src="/flex-logo.png" alt="flex logo" /></div>

---
background: black
---

<div class="dots-pattern absolute inset-0"></div>
<div class="gradient-circle-top"></div>
<div class="gradient-circle-bottom"></div>

<div class="improved-layout">
<h1>레거시 위험 신호 (Code Smells)</h1>
<div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1.5rem; margin-top: 1rem;">
<div style="background: rgba(255,107,107,0.1); padding: 1rem; border-radius: 8px; border-left: 3px solid #ff6b6b;">
<h4 style="color: #ff6b6b; margin-bottom: 0.5rem;">🔴 구조적 문제</h4>
<ul style="font-size: 0.8rem; line-height: 1.5;">
<li>순환 의존성 (Circular Dependencies)</li>
<li>God Class / God Module</li>
<li>모듈 경계 침범</li>
<li>Common 모듈의 비대화</li>
</ul>
</div>
<div style="background: rgba(255,165,0,0.1); padding: 1rem; border-radius: 8px; border-left: 3px solid orange;">
<h4 style="color: orange; margin-bottom: 0.5rem;">🟠 빌드/배포 문제</h4>
<ul style="font-size: 0.8rem; line-height: 1.5;">
<li>빌드 시간 증가</li>
<li>테스트 실행 시간 증가</li>
<li>배포 주기 길어짐</li>
<li>롤백 어려움</li>
</ul>
</div>
<div style="background: rgba(78,205,196,0.1); padding: 1rem; border-radius: 8px; border-left: 3px solid #4ecdc4;">
<h4 style="color: #4ecdc4; margin-bottom: 0.5rem;">🔵 개발 경험 문제</h4>
<ul style="font-size: 0.8rem; line-height: 1.5;">
<li>"이 코드 누가 알아?"</li>
<li>"여기 건들면 어디가 깨질지..."</li>
<li>새 기능 개발보다 버그 수정이 더 많음</li>
</ul>
</div>
<div style="background: rgba(155,89,182,0.1); padding: 1rem; border-radius: 8px; border-left: 3px solid #9b59b6;">
<h4 style="color: #9b59b6; margin-bottom: 0.5rem;">🟣 팀 문제</h4>
<ul style="font-size: 0.8rem; line-height: 1.5;">
<li>온보딩 기간 증가</li>
<li>특정 개발자만 수정 가능</li>
<li>코드 리뷰가 형식적</li>
</ul>
</div>
</div>
</div>

<div class="flex-logo"><img src="/flex-logo.png" alt="flex logo" /></div>

---
background: black
---

<div class="dots-pattern absolute inset-0"></div>
<div class="gradient-circle-top"></div>
<div class="gradient-circle-bottom"></div>

<div class="improved-layout">
<h1>@ComponentScan의 함정</h1>
<div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1.5rem; margin-top: 1rem;">
<div>
<h3 style="color: #ff6b6b; font-size: 1rem;">문제 상황</h3>

```java
// 편리해 보이지만...
@SpringBootApplication
@ComponentScan(basePackages = {
    "com.flex.common",
    "com.flex.moduleA",
    "com.flex.moduleB"
})
public class Application { }
```

<p style="font-size: 0.75rem; margin-top: 0.5rem; opacity: 0.8;">
→ 모든 Bean이 자동으로 등록되어 "편리"
</p>
</div>
<div>
<h3 style="color: #4ecdc4; font-size: 1rem;">숨겨진 문제</h3>
<ul style="font-size: 0.8rem; line-height: 1.6;">
<li><strong>암묵적 의존성</strong><br/>
<span style="opacity: 0.7;">어떤 Bean이 어디서 오는지 불명확</span></li>
<li><strong>순환 참조 위험</strong><br/>
<span style="opacity: 0.7;">모듈 간 경계가 무너짐</span></li>
<li><strong>테스트 어려움</strong><br/>
<span style="opacity: 0.7;">불필요한 Bean까지 로드</span></li>
<li><strong>시작 시간 증가</strong><br/>
<span style="opacity: 0.7;">모든 패키지 스캔</span></li>
</ul>
</div>
</div>
</div>

<div class="flex-logo"><img src="/flex-logo.png" alt="flex logo" /></div>

---
background: black
---

<div class="dots-pattern absolute inset-0"></div>
<div class="gradient-circle-top"></div>
<div class="gradient-circle-bottom"></div>

<div class="improved-layout">
<h1>Common 모듈의 저주</h1>
<div style="text-align: center; margin: 1rem 0;">
<img src="/images/common-module-curse.svg" style="width: 100%; max-width: 550px; margin: 0 auto;" />
</div>
<div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1.5rem;">
<div style="background: rgba(255,107,107,0.1); padding: 1rem; border-radius: 8px;">
<h4 style="color: #ff6b6b; font-size: 0.9rem;">발생하는 문제</h4>
<ul style="font-size: 0.75rem; line-height: 1.5;">
<li>Common 변경 → 전체 모듈 재빌드</li>
<li>Common에 무분별한 코드 추가</li>
<li>실제로는 1-2개 모듈만 사용하는 코드</li>
<li>의존성 방향 역전</li>
</ul>
</div>
<div style="background: rgba(78,205,196,0.1); padding: 1rem; border-radius: 8px;">
<h4 style="color: #4ecdc4; font-size: 0.9rem;">해결 방향</h4>
<ul style="font-size: 0.75rem; line-height: 1.5;">
<li>Common 모듈 최소화</li>
<li>도메인별 공유 코드 분리</li>
<li>진정한 공통 코드만 Common에</li>
<li>재사용 범위에 따른 저장소 분리</li>
</ul>
</div>
</div>
</div>

<div class="flex-logo"><img src="/flex-logo.png" alt="flex logo" /></div>

---
background: black
---

<div class="dots-pattern absolute inset-0"></div>
<div class="gradient-circle-top"></div>
<div class="gradient-circle-bottom"></div>

<div class="improved-layout">
<h1>Java SPI (Service Provider Interface)</h1>
<div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1.5rem; margin-top: 1rem;">
<div>
<h3 style="font-size: 0.95rem; color: #4ecdc4;">서비스 인터페이스 정의</h3>

```java
// api 모듈
public interface PaymentProcessor {
    void process(Payment payment);
    String getType();
}
```

<h3 style="font-size: 0.95rem; color: #4ecdc4; margin-top: 1rem;">구현체 제공</h3>

```java
// card-payment 모듈
public class CardPaymentProcessor
    implements PaymentProcessor {
    // 구현...
}
```

</div>
<div>
<h3 style="font-size: 0.95rem; color: #4ecdc4;">SPI 설정</h3>

```text
# META-INF/services/
# com.flex.PaymentProcessor
com.flex.card.CardPaymentProcessor
com.flex.bank.BankPaymentProcessor
```

<h3 style="font-size: 0.95rem; color: #4ecdc4; margin-top: 1rem;">런타임 로드</h3>

```java
ServiceLoader<PaymentProcessor> loader =
    ServiceLoader.load(PaymentProcessor.class);

for (PaymentProcessor p : loader) {
    registry.register(p.getType(), p);
}
```

</div>
</div>
<p style="margin-top: 1rem; font-size: 0.8rem; text-align: center; opacity: 0.8;">
→ 컴파일 타임 의존 없이 런타임에 구현체 발견 및 로드
</p>
</div>

<div class="flex-logo"><img src="/flex-logo.png" alt="flex logo" /></div>

---
background: black
---

<div class="dots-pattern absolute inset-0"></div>
<div class="gradient-circle-top"></div>
<div class="gradient-circle-bottom"></div>

<div class="improved-layout">
<h1>Spring Boot Auto Configuration</h1>
<div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1.5rem; margin-top: 1rem;">
<div>
<h3 style="font-size: 0.95rem; color: #4ecdc4;">Auto Configuration 클래스</h3>

```java
@AutoConfiguration
@ConditionalOnClass(PaymentProcessor.class)
public class PaymentAutoConfiguration {

    @Bean
    @ConditionalOnMissingBean
    public PaymentService paymentService(
            List<PaymentProcessor> processors) {
        return new PaymentService(processors);
    }
}
```

<h3 style="font-size: 0.95rem; color: #4ecdc4; margin-top: 1rem;">등록 파일</h3>

```text
# META-INF/spring/
# org.springframework.boot.autoconfigure
# .AutoConfiguration.imports
com.flex.PaymentAutoConfiguration
```

</div>
<div>
<h3 style="font-size: 0.95rem; color: #ff6b6b;">@ComponentScan 대비 장점</h3>
<ul style="font-size: 0.8rem; line-height: 1.6;">
<li><strong>명시적 의존성</strong><br/>
<span style="opacity: 0.7;">어떤 Bean이 어떤 모듈에서 오는지 명확</span></li>
<li><strong>조건부 로딩</strong><br/>
<span style="opacity: 0.7;">@Conditional 계열 애노테이션 활용</span></li>
<li><strong>순서 제어</strong><br/>
<span style="opacity: 0.7;">@AutoConfigureBefore/After</span></li>
<li><strong>모듈 독립성</strong><br/>
<span style="opacity: 0.7;">각 모듈이 자신의 Bean 정의 책임</span></li>
<li><strong>테스트 용이성</strong><br/>
<span style="opacity: 0.7;">@SpringBootTest(classes=...)</span></li>
</ul>
</div>
</div>
</div>

<div class="flex-logo"><img src="/flex-logo.png" alt="flex logo" /></div>

---
background: black
---

<div class="dots-pattern absolute inset-0"></div>
<div class="gradient-circle-top"></div>
<div class="gradient-circle-bottom"></div>

<div class="improved-layout">
<h1>Gradle Build Recipe</h1>
<p style="font-size: 0.85rem; opacity: 0.8; margin-bottom: 1rem;">모듈 유형별 공통 설정을 재사용 가능한 레시피로 정의</p>
<div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1.5rem;">
<div>
<h3 style="font-size: 0.9rem; color: #4ecdc4;">Recipe 정의 (buildSrc)</h3>

```kotlin
// buildSrc에서 확장 함수 정의
fun Project.configureByTypePrefix(
    prefix: String,
    configure: Project.() -> Unit
) {
    if (name.startsWith(prefix)) {
        configure()
    }
}

fun Project.configureByTypeSuffix(
    suffix: String,
    configure: Project.() -> Unit
) {
    if (name.endsWith(suffix)) {
        configure()
    }
}
```

</div>
<div>
<h3 style="font-size: 0.9rem; color: #4ecdc4;">적용 예시</h3>

```kotlin
// root build.gradle.kts
subprojects {
    configureByTypeSuffix("-api") {
        // API 모듈 공통 설정
        dependencies {
            api("jakarta.validation:...")
        }
    }

    configureByTypeSuffix("-domain") {
        // Domain 모듈 공통 설정
        dependencies {
            implementation("org.springframework:...")
        }
    }
}
```

</div>
</div>
</div>

<div class="flex-logo"><img src="/flex-logo.png" alt="flex logo" /></div>

---
background: black
---

<div class="dots-pattern absolute inset-0"></div>
<div class="gradient-circle-top"></div>
<div class="gradient-circle-bottom"></div>

<div class="improved-layout">
<h1>Build Recipe 패턴들</h1>
<div style="display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 1rem; margin-top: 1rem;">
<div style="background: rgba(78,205,196,0.1); padding: 1rem; border-radius: 8px;">
<h4 style="color: #4ecdc4; font-size: 0.85rem;">configureByTypePrefix</h4>
<p style="font-size: 0.75rem; opacity: 0.8;">이름이 특정 접두사로 시작하는 모듈</p>

```kotlin
configureByTypePrefix("flex-") {
    // flex- 로 시작하는 모듈
    group = "com.flex"
}
```

</div>
<div style="background: rgba(155,89,182,0.1); padding: 1rem; border-radius: 8px;">
<h4 style="color: #9b59b6; font-size: 0.85rem;">configureByTypeSuffix</h4>
<p style="font-size: 0.75rem; opacity: 0.8;">이름이 특정 접미사로 끝나는 모듈</p>

```kotlin
configureByTypeSuffix("-impl") {
    // -impl 로 끝나는 모듈
    // 구현 모듈 설정
}
```

</div>
<div style="background: rgba(255,165,0,0.1); padding: 1rem; border-radius: 8px;">
<h4 style="color: orange; font-size: 0.85rem;">configureByTypeHaving</h4>
<p style="font-size: 0.75rem; opacity: 0.8;">특정 파일/디렉토리가 있는 모듈</p>

```kotlin
configureByTypeHaving(
    "src/main/proto"
) {
    // protobuf 설정
    apply(plugin = "protobuf")
}
```

</div>
</div>
<div style="margin-top: 1.5rem; text-align: center;">
<p style="font-size: 0.85rem;">
<strong>효과:</strong> 200+ 모듈에서 일관된 빌드 설정 유지<br/>
새 모듈 추가 시 네이밍 컨벤션만 따르면 자동 설정 적용
</p>
</div>
</div>

<div class="flex-logo"><img src="/flex-logo.png" alt="flex logo" /></div>

---
background: black
---

<div class="dots-pattern absolute inset-0"></div>
<div class="gradient-circle-top"></div>
<div class="gradient-circle-bottom"></div>

<div class="improved-layout">
<h1>코드 저장소 분리 전략</h1>
<div style="text-align: center; margin: 1.5rem 0;">
<img src="/images/repository-separation.svg" style="width: 100%; max-width: 600px; margin: 0 auto;" />
</div>
<p style="font-size: 0.8rem; text-align: center; opacity: 0.9;">
각 저장소는 독립적인 버전 관리 → 영향 범위 최소화
</p>
</div>

<div class="flex-logo"><img src="/flex-logo.png" alt="flex logo" /></div>

---
background: black
---

<div class="dots-pattern absolute inset-0"></div>
<div class="gradient-circle-top"></div>
<div class="gradient-circle-bottom"></div>

<div class="improved-layout">
<h1>아키텍처 진화: Design Stamina Hypothesis</h1>
<div style="text-align: center; margin: 1rem 0;">
<img src="/images/design-stamina.svg" style="width: 100%; max-width: 500px; margin: 0 auto;" />
</div>
<div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1.5rem; margin-top: 1rem;">
<div style="background: rgba(255,107,107,0.1); padding: 1rem; border-radius: 8px;">
<h4 style="color: #ff6b6b; font-size: 0.85rem;">No Design (설계 없이)</h4>
<ul style="font-size: 0.75rem; line-height: 1.5;">
<li>초기: 빠른 개발 속도</li>
<li>시간이 지날수록 급격히 느려짐</li>
<li>기술 부채 누적</li>
</ul>
</div>
<div style="background: rgba(78,205,196,0.1); padding: 1rem; border-radius: 8px;">
<h4 style="color: #4ecdc4; font-size: 0.85rem;">Good Design (좋은 설계)</h4>
<ul style="font-size: 0.75rem; line-height: 1.5;">
<li>초기: 약간의 투자 필요</li>
<li>Design Payoff Line 이후 이득</li>
<li>지속 가능한 개발 속도</li>
</ul>
</div>
</div>
</div>

<div class="flex-logo"><img src="/flex-logo.png" alt="flex logo" /></div>

---
background: black
---

<div class="dots-pattern absolute inset-0"></div>
<div class="gradient-circle-top"></div>
<div class="gradient-circle-bottom"></div>

<div class="improved-layout">
<h1>flex의 아키텍처 진화 과정</h1>
<div style="text-align: center; margin: 1rem 0;">
<img src="/images/architecture-evolution.svg" style="width: 100%; max-width: 650px; margin: 0 auto;" />
</div>
<div style="display: grid; grid-template-columns: repeat(4, 1fr); gap: 0.5rem; margin-top: 1rem;">
<div style="background: rgba(78,205,196,0.1); padding: 0.5rem; border-radius: 4px; text-align: center;">
<p style="font-size: 0.7rem; margin: 0;"><strong>Single</strong><br/>빠른 시작</p>
</div>
<div style="background: rgba(155,89,182,0.1); padding: 0.5rem; border-radius: 4px; text-align: center;">
<p style="font-size: 0.7rem; margin: 0;"><strong>Modular</strong><br/>경계 정의</p>
</div>
<div style="background: rgba(255,165,0,0.1); padding: 0.5rem; border-radius: 4px; text-align: center;">
<p style="font-size: 0.7rem; margin: 0;"><strong>Hexagonal</strong><br/>포트/어댑터</p>
</div>
<div style="background: rgba(255,107,107,0.1); padding: 0.5rem; border-radius: 4px; text-align: center;">
<p style="font-size: 0.7rem; margin: 0;"><strong>MSA</strong><br/>독립 배포</p>
</div>
</div>
<p style="font-size: 0.8rem; text-align: center; margin-top: 1rem; opacity: 0.9;">
핵심: 각 단계에서 <strong>다음 단계로 갈 준비</strong>를 함께 진행
</p>
</div>

<div class="flex-logo"><img src="/flex-logo.png" alt="flex logo" /></div>

---
background: black
---

<div class="dots-pattern absolute inset-0"></div>
<div class="gradient-circle-top"></div>
<div class="gradient-circle-bottom"></div>

<div class="improved-layout">
<h1>비즈니스 특성별 아키텍처 선택</h1>
<div style="margin: 1rem 0;">
<table style="width: 100%; font-size: 0.75rem; border-collapse: collapse;">
<thead>
<tr style="background: rgba(78,205,196,0.2);">
<th style="padding: 0.5rem; text-align: left; border-bottom: 2px solid #4ecdc4;">특성</th>
<th style="padding: 0.5rem; text-align: center; border-bottom: 2px solid #4ecdc4;">Monolith</th>
<th style="padding: 0.5rem; text-align: center; border-bottom: 2px solid #4ecdc4;">Modular Monolith</th>
<th style="padding: 0.5rem; text-align: center; border-bottom: 2px solid #4ecdc4;">MSA</th>
</tr>
</thead>
<tbody>
<tr>
<td style="padding: 0.4rem;">변경 빈도</td>
<td style="padding: 0.4rem; text-align: center;">낮음</td>
<td style="padding: 0.4rem; text-align: center;">중간</td>
<td style="padding: 0.4rem; text-align: center;">높음</td>
</tr>
<tr style="background: rgba(255,255,255,0.05);">
<td style="padding: 0.4rem;">팀 규모</td>
<td style="padding: 0.4rem; text-align: center;">소규모</td>
<td style="padding: 0.4rem; text-align: center;">중규모</td>
<td style="padding: 0.4rem; text-align: center;">대규모</td>
</tr>
<tr>
<td style="padding: 0.4rem;">독립 배포 필요</td>
<td style="padding: 0.4rem; text-align: center;">❌</td>
<td style="padding: 0.4rem; text-align: center;">△</td>
<td style="padding: 0.4rem; text-align: center;">✅</td>
</tr>
<tr style="background: rgba(255,255,255,0.05);">
<td style="padding: 0.4rem;">트랜잭션 일관성</td>
<td style="padding: 0.4rem; text-align: center;">✅ 쉬움</td>
<td style="padding: 0.4rem; text-align: center;">✅ 쉬움</td>
<td style="padding: 0.4rem; text-align: center;">❌ 어려움</td>
</tr>
<tr>
<td style="padding: 0.4rem;">운영 복잡도</td>
<td style="padding: 0.4rem; text-align: center;">낮음</td>
<td style="padding: 0.4rem; text-align: center;">낮음</td>
<td style="padding: 0.4rem; text-align: center;">높음</td>
</tr>
</tbody>
</table>
</div>
<div style="background: rgba(78,205,196,0.1); padding: 1rem; border-radius: 8px; margin-top: 1rem;">
<p style="font-size: 0.8rem; margin: 0;">
<strong>💡 flex의 선택:</strong> 도메인별로 다른 아키텍처 적용<br/>
<span style="opacity: 0.8;">• 급여/근태: Modular Monolith (트랜잭션 일관성 중요)</span><br/>
<span style="opacity: 0.8;">• 채용/평가: MSA 지향 (독립적 변경/배포 필요)</span>
</p>
</div>
</div>

<div class="flex-logo"><img src="/flex-logo.png" alt="flex logo" /></div>

---
background: black
---

<div class="dots-pattern absolute inset-0"></div>
<div class="gradient-circle-top"></div>
<div class="gradient-circle-bottom"></div>

<div class="improved-layout">
<h1>개발 환경 & 관측 도구</h1>
<div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1.5rem; margin-top: 1rem;">
<div>
<h3 style="font-size: 0.95rem; color: #4ecdc4;">CI/CD Pipeline</h3>
<div style="background: rgba(78,205,196,0.1); padding: 0.8rem; border-radius: 8px; margin-top: 0.5rem;">
<img src="/images/cicd-pipeline.svg" style="width: 100%; max-width: 400px;" />
</div>
<ul style="font-size: 0.75rem; margin-top: 0.5rem; line-height: 1.5;">
<li><strong>Jenkins:</strong> 빌드 & 테스트</li>
<li><strong>ArgoCD:</strong> GitOps 기반 배포</li>
<li><strong>Kubernetes:</strong> 컨테이너 오케스트레이션</li>
</ul>
</div>
<div>
<h3 style="font-size: 0.95rem; color: #ff6b6b;">관측 스택 (Observability)</h3>
<div style="background: rgba(255,107,107,0.1); padding: 0.8rem; border-radius: 8px; margin-top: 0.5rem;">
<img src="/images/observability-stack.svg" style="width: 100%; max-width: 380px;" />
</div>
<ul style="font-size: 0.75rem; margin-top: 0.5rem; line-height: 1.5;">
<li><strong>Fluentd:</strong> 로그 수집</li>
<li><strong>VictoriaMetrics:</strong> 메트릭 저장</li>
<li><strong>OpenTelemetry:</strong> 분산 추적</li>
</ul>
</div>
</div>
</div>

<div class="flex-logo"><img src="/flex-logo.png" alt="flex logo" /></div>

---
background: black
---

<div class="dots-pattern absolute inset-0"></div>
<div class="gradient-circle-top"></div>
<div class="gradient-circle-bottom"></div>

<div class="improved-layout">
<h1>Module Federation (Micro Frontends)</h1>
<div style="text-align: center; margin: 1rem 0;">
<img src="/images/module-federation.svg" style="width: 100%; max-width: 520px; margin: 0 auto;" />
</div>
<div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; margin-top: 1rem;">
<div style="background: rgba(78,205,196,0.1); padding: 0.8rem; border-radius: 8px;">
<h4 style="color: #4ecdc4; font-size: 0.85rem;">장점</h4>
<ul style="font-size: 0.75rem; line-height: 1.5;">
<li>팀별 독립 개발/배포</li>
<li>기술 스택 자유도</li>
<li>점진적 마이그레이션</li>
</ul>
</div>
<div style="background: rgba(255,165,0,0.1); padding: 0.8rem; border-radius: 8px;">
<h4 style="color: orange; font-size: 0.85rem;">고려 사항</h4>
<ul style="font-size: 0.75rem; line-height: 1.5;">
<li>공유 상태 관리</li>
<li>스타일 충돌 방지</li>
<li>버전 호환성</li>
</ul>
</div>
</div>
</div>

<div class="flex-logo"><img src="/flex-logo.png" alt="flex logo" /></div>

---
layout: center
background: black
class: text-center
---

<div class="dots-pattern absolute inset-0"></div>
<div class="gradient-circle-top"></div>
<div class="gradient-circle-bottom"></div>

# 감사합니다

### Q&A

<div class="flex-logo"><img src="/flex-logo.png" alt="flex logo" /></div>
