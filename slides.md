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
  top: -20%;
  right: -10%;
  width: 60%;
  height: 60%;
  background: radial-gradient(circle at center, rgba(255,255,255,0.2), transparent 70%);
  filter: blur(60px);
  pointer-events: none;
}

.gradient-circle-bottom {
  position: absolute;
  bottom: -20%;
  left: -10%;
  width: 50%;
  height: 50%;
  background: radial-gradient(circle at center, rgba(255,255,255,0.15), transparent 70%);
  filter: blur(60px);
  pointer-events: none;
}

/* 타이틀 슬라이드 */
.slide-title h1 {
  font-size: 4rem;
  font-weight: 700;
  margin-bottom: 2rem;
  line-height: 1.2;
}

.slide-title h2 {
  font-size: 2rem;
  font-weight: 400;
  opacity: 0.9;
}

/* 퍼센트 표시 스타일 */
.percentage-display {
  font-size: 3rem;
  font-weight: 700;
  color: var(--slidev-color-primary);
  margin: 2rem 0;
}

/* flex 로고 위치 */
.flex-logo {
  position: absolute;
  bottom: 40px;
  right: 60px;
  font-size: 1.5rem;
  font-weight: 700;
  opacity: 0.8;
}

.flex-logo::before {
  content: '●● ';
  margin-right: 0.5rem;
}

/* 질문 카드 스타일 - callout 스타일로 개선 */
.question-callout {
  position: relative;
  background: linear-gradient(135deg, rgba(255, 255, 255, 0.05), rgba(255, 255, 255, 0.02));
  border-left: 4px solid rgba(255, 255, 255, 0.5);
  border-radius: 0 12px 12px 0;
  padding: 2rem 2.5rem;
  margin: 2rem auto;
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
  font-size: 1.1rem;
  line-height: 1.7;
  margin: 0.8rem 0;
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
  padding: 3rem;
  max-width: 1100px;
  margin: 0 auto;
}

.improved-layout h1 {
  font-size: 2.8rem;
  font-weight: 700;
  line-height: 1.3;
  margin-bottom: 2rem;
  letter-spacing: -0.02em;
}

.improved-layout h2 {
  font-size: 2rem;
  font-weight: 600;
  line-height: 1.4;
  margin: 2rem 0 1.5rem;
  letter-spacing: -0.01em;
  color: rgba(255, 255, 255, 0.95);
}

.improved-layout h3 {
  font-size: 1.5rem;
  font-weight: 500;
  line-height: 1.5;
  margin: 1.5rem 0 1rem;
  color: rgba(255, 255, 255, 0.9);
}

.improved-layout p {
  font-size: 1.1rem;
  line-height: 1.7;
  margin: 1rem 0;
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
  padding: 1rem 0 1rem 2rem;
  margin: 1.5rem 0;
  font-size: 1.1rem;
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
  padding: 1.5rem;
  margin: 1rem 0;
}

.metrics-title {
  font-size: 1.2rem;
  font-weight: 600;
  margin-bottom: 0.8rem;
  color: #a8dadc;
}

.metric-value {
  font-size: 2.2rem;
  font-weight: 700;
  color: #ffffff;
}

.metric-label {
  font-size: 0.9rem;
  color: rgba(255, 255, 255, 0.7);
  margin-top: 0.3rem;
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
  font-size: 0.65rem;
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

<div class="flex-logo">flex</div>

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

<div class="flex-logo">flex</div>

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

<div class="flex-logo">flex</div>

---
layout: center
background: black
---

<div class="text-center">
  <div class="text-5xl font-bold leading-relaxed mb-8">
    이 코드 왜 이렇게 짰는지<br/>
    아는 사람이 아무도 없다
  </div>
  <div class="percentage-display">
    응답자 중 50%
  </div>
</div>

<div class="flex-logo">flex</div>

---
layout: center
background: black
---

<div class="text-center">
  <div class="text-5xl font-bold leading-relaxed mb-8">
    내가 만든 임시방편이 몇<br/>
    년째 프로덕션에서 돌아간다
  </div>
  <div class="percentage-display">
    응답자 중 43%
  </div>
</div>

<div class="flex-logo">flex</div>

---
layout: center
background: black
---

<div class="text-center">
  <div class="text-5xl font-bold leading-relaxed mb-8">
    기술 부채 때문에<br/>
    개발 속도가 느린 걸 알지만<br/>
    설득할 근거가 부족하다
  </div>
  <div class="percentage-display">
    응답자 중 36%
  </div>
</div>

<div class="flex-logo">flex</div>

---
layout: center
background: black
---

<div class="text-center">
  <div class="text-4xl font-bold leading-relaxed">
    리팩토링 하자고 하면<br/>
    '그건 지금 할 때가 아니다'<br/>
    라는 이야기를 듣는다 또는<br/>
    '해야하는데...'라고 대화가<br/>
    끝난다
  </div>
</div>

<div class="flex-logo">flex</div>

---
layout: center
background: black
---

<div class="text-center">
  <div class="text-5xl font-bold leading-relaxed mb-8">
    빌드/배포 파이프라인이<br/>
    느리고 불안정한데<br/>
    개선할 시간이 없다
  </div>
</div>

<div class="flex-logo">flex</div>

---
layout: center
background: black
---

<div class="text-center">
  <div class="text-5xl font-bold leading-relaxed">
    아키텍처에 대한 깊은 고민<br/>
    없이 짜여진 코드가<br/>
    프로덕션에서 돌아가는<br/>
    중이다
  </div>
</div>

<div class="flex-logo">flex</div>

---
layout: center
background: black
---

<div class="dots-pattern absolute inset-0"></div>
<div class="gradient-circle-top"></div>
<div class="gradient-circle-bottom"></div>

<div class="text-5xl font-bold leading-relaxed">
  당신의 팀만의 '기술 부채<br/>
  관리법'이 있나요?
</div>

<div class="flex-logo">flex</div>

---
layout: default
background: black
---

<div class="top3-section">
  <div class="top3-title">TOP 3</div>

  <div class="top3-item">
    <span class="number">1</span> 심각한 이슈 터지면 그때 처리한다
  </div>

  <div class="top3-item">
    <span class="number">2</span> 밤/야간에 몰래(?) 조금씩 개선한다
  </div>

  <div class="top3-item">
    <span class="number">3</span> CI/CD 파이프라인 구축후 혼자서 틈틈이 조금씩 고친다
  </div>
</div>

<div class="flex-logo">flex</div>

---
layout: center
background: black
---

<div class="dots-pattern absolute inset-0"></div>
<div class="gradient-circle-top"></div>
<div class="gradient-circle-bottom"></div>

<div class="text-5xl font-bold leading-relaxed">
  기능 개발 vs 기술 부채,<br/>
  충돌 시 어떻게 결정하나요?
</div>

<div class="flex-logo">flex</div>

---
layout: default
background: black
---

<div class="top3-section">
  <div class="top3-title">TOP 3</div>

  <div class="top3-item">
    <span class="number">1</span> 기술 부채는 '언젠가 해야지' 백로그에만 쌓인다
  </div>

  <div class="top3-item">
    <span class="number">2</span> PM/경영진이 결정하는데, 거의 항상 기능 개발이 우선이다
  </div>

  <div class="top3-item">
    <span class="number">3</span> 결정 기준이 없어서 매번 다르다
  </div>
</div>

<div class="flex-logo">flex</div>

---
layout: default
background: black
---

<div class="text-2xl leading-loose" style="padding: 3rem;">
  <ol style="list-style: decimal; padding-left: 2rem;">
    <li style="margin: 2rem 0;">감각적으로 개선시 돌아 올 효과가 큰 기술 부채를 선정 한다.</li>
    <li style="margin: 2rem 0;">기술을 사용하는 사용자를 찾아가서 불만 사항을 들어 본다.</li>
    <li style="margin: 2rem 0;">개선 방법을 설계 한다.</li>
    <li style="margin: 2rem 0;">개선 전과 후를 비교하여 효과를 리드에게 제시하며 설득한다.</li>
  </ol>
</div>

<div class="flex-logo">flex</div>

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

<div class="flex-logo">flex</div>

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

<div class="flex-logo">flex</div>

---
layout: default
background: black
---

<div class="question-callout">
  <p>
    '지금 코드가 기술 부채다 아니다'를 판단하고,
    다른 사람에게 설득하려면 <span class="highlight">객관적인 기준</span>이 필요할 것 같은데,
    현재 제가 작성했던 코드는 성능 트래킹이 잘 되고 있지 않습니다.
  </p>
  <p>
    또한 구조적으로도 최적화되어 있는 상태인지 판단하기에 지식이 부족한 상태입니다.
    때문에 종종 서버가 다운되는 등 문제가 발생했을 때 근본적인 원인을 고치지 못하고,
    서버 재실행 등 임시방편으로 문제를 해결하고 있습니다.
  </p>
  <p>
    이를 해결하기 위해서 1. 아키텍처 및 devOps 지식, 2. 성능 트래킹을 위한 방법론을
    공부해야 한다는 것을 매번 느끼지만, 기능 개발에 밀려 뒷전이 되기도 하고,
    결정적으로 저희 팀에는 시니어 개발자 분이 계시지 않아서
    스스로 공부하여 보충하는 데에 어려움을 느끼고 있는 것 같습니다.
  </p>
  <p>
    <strong>한 줄로 정리하자면 "주니어가 기술 부채를 인식하고 극복하기 위한 공부 방법"이
    요즘의 가장 큰 고민인 것 같습니다.</strong>
  </p>
</div>

<div class="flex-logo">flex</div>

---
layout: default
background: black
---

<div class="question-callout">
  <p>
    팀의 가장 주니어지만, <span class="highlight">문제를 문제라 인식하는
    주체가 팀 모두가 아닌게</span> 좀 답답합니다.
  </p>
  <p>
    어떻게하면 팀 모두가 기술 부채의 문제를
    인지하고 조치를 취하게 할 수 있을까요?
  </p>
</div>

<div class="flex-logo">flex</div>

---
layout: default
background: black
---

<div class="question-callout">
  <p>
    기술부채를 해결할 때 <span class="highlight">리팩토링에 대한
    검증 방법</span>이 궁금합니다.
  </p>
  <p>
    테스트코드만으로는 확인하기 어려운 부분도
    있을거같은데 그런 경험이 있다면 같이 듣고
    싶어요
  </p>
</div>

<div class="flex-logo">flex</div>

---
layout: default
background: black
---

<div class="question-callout">
  <p>
    기술 부채를 공유하고 개선시키기 위한
    <span class="highlight">근거를 만들어가는 과정</span>과 근거를 만드는 데,
  </p>
  <p>
    가장 중요한 점은 무엇이라고 판단하는지
    플렉스의 경험이 궁금합니다.
  </p>
</div>

<div class="flex-logo">flex</div>

---
layout: default
background: black
---

<div class="improved-layout">
  <h1 style="text-align: center; margin-bottom: 2rem;">
    "he regretted coining the phrase<br/>'technical debt.'"
  </h1>

  <p style="text-align: center; font-size: 1.2rem; opacity: 0.7; margin-top: 2rem;">
    https://news.ycombinator.com/item?id=36636914
  </p>
</div>

<div class="flex-logo">flex</div>

---
layout: default
background: black
---

<div class="improved-layout">
  <blockquote>
    Ward Cunningham은 1992년에 "기술부채(Technical Debt)"라는 용어를 만들었지만,
    나중에 이 용어가 잘못 사용되는 것에 대해 후회를 표명했습니다.
  </blockquote>

  <p style="margin: 2rem 0;">
    이 용어가 사람들로 하여금 부채를 바닥 없이 쌓을 수 있다고 생각하게 만들었다고 했습니다.
  </p>

  <p style="margin: 2rem 0;">
    일단 부채가 조금 쌓이면, 더 쌓아도 되지 않겠냐는 식의 사고방식을 가능하게 했다는 것입니다.
  </p>
</div>

<div class="flex-logo">flex</div>

---
layout: default
background: black
---

<div class="improved-layout">
  <h2 style="margin-bottom: 2rem;">기술부채 메타포의 대안들</h2>

  <h3>1. Opportunity (기회)</h3>
  <p style="margin-left: 1.5rem; font-size: 0.95rem; color: rgba(255,255,255,0.8);">
    Ward Cunningham의 제안<br/>
    • 좋은 관행이 "기회를 생산"하고, 그 기회를 "소비"<br/>
    • 긍정적 프레이밍: 품질을 높이는 방향
  </p>

  <h3>2. Design Integrity (설계 무결성)</h3>
  <p style="margin-left: 1.5rem; font-size: 0.95rem; color: rgba(255,255,255,0.8);">
    Alberto Brandolini<br/>
    • "현재 코드베이스가 목적에 얼마나 맞는가?"<br/>
    • 빚을 갚는 것이 아니라 달성하고 보존하는 것
  </p>

  <h3>3. Trade-offs (트레이드오프)</h3>
  <p style="margin-left: 1.5rem; font-size: 0.95rem; color: rgba(255,255,255,0.8);">
    • 부채가 아닌 의도적 선택과 절충안으로 프레이밍<br/>
    • 더 정확한 프레임워크로 평가됨
  </p>
</div>

<div class="flex-logo">flex</div>

---
layout: default
background: black
---

<div class="improved-layout" style="padding: 2rem;">
<h2 style="text-align: center; margin-bottom: 2.5rem; font-size: 1.6rem;">추상적 메타포에서 측정 가능한 비즈니스 영향으로</h2>

<div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 1.5rem; margin-top: 1rem;">
<div class="metrics-card" style="padding: 1.2rem;">
<div class="metrics-title" style="display: flex; align-items: center; gap: 0.5rem; margin-bottom: 0.8rem;">
<span style="font-size: 1.3rem;">🕐</span>
<span style="font-size: 1rem; font-weight: 600; color: #a8dadc;">Lost Time</span>
</div>
<div class="metric-value" style="font-size: 2rem; margin: 0.5rem 0;">150</div>
<div class="metric-label" style="font-size: 0.85rem; margin-bottom: 0.8rem;">hours/month lost</div>
<div style="font-size: 0.75rem; line-height: 1.4; opacity: 0.7;">
• Build: 15min → 45min<br/>
• Bug fix: 2hrs → 8hrs<br/>
• Onboarding: 1wk → 4wks
</div>
</div>

<div class="metrics-card" style="padding: 1.2rem;">
<div class="metrics-title" style="display: flex; align-items: center; gap: 0.5rem; margin-bottom: 0.8rem;">
<span style="font-size: 1.3rem;">💰</span>
<span style="font-size: 1rem; font-weight: 600; color: #a8dadc;">Wasted Cost</span>
</div>
<div class="metric-value" style="font-size: 2rem; margin: 0.5rem 0;">$50K</div>
<div class="metric-label" style="font-size: 0.85rem; margin-bottom: 0.8rem;">per year wasted</div>
<div style="font-size: 0.75rem; line-height: 1.4; opacity: 0.7;">
• Dev salary: $50K/year<br/>
• Opportunity: $200K<br/>
• Support: $30K/year
</div>
</div>

<div class="metrics-card" style="padding: 1.2rem;">
<div class="metrics-title" style="display: flex; align-items: center; gap: 0.5rem; margin-bottom: 0.8rem;">
<span style="font-size: 1.3rem;">📉</span>
<span style="font-size: 1rem; font-weight: 600; color: #a8dadc;">Decreasing Velocity</span>
</div>
<div class="metric-value" style="font-size: 2rem; margin: 0.5rem 0;">40%</div>
<div class="metric-label" style="font-size: 0.85rem; margin-bottom: 0.8rem;">slower delivery</div>
<div style="font-size: 0.75rem; line-height: 1.4; opacity: 0.7;">
• Sprint capacity: -40%<br/>
• Features: 10 → 4/qtr<br/>
• Time to market: 2x
</div>
</div>
</div>
</div>

<div class="flex-logo">flex</div>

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
<div style="font-size: 0.85rem; color: #4ade80; margin-top: 0.25rem;">90 RPM ✓</div>
<div style="font-size: 0.75rem; opacity: 0.8;">높은 기어</div>
<div style="font-size: 1.3rem; margin-top: 0.4rem;">5️⃣</div>
<div style="font-size: 0.75rem; opacity: 0.8;">100% 달성</div>
</div>

<div style="text-align: center;">
<div style="font-size: 2.5rem;">🚴</div>
<div style="font-size: 1rem; font-weight: 600; margin-top: 0.4rem;">Sprint 2-3</div>
<div style="font-size: 0.85rem; color: #fbbf24; margin-top: 0.25rem;">60 RPM ⚠️</div>
<div style="font-size: 0.75rem; opacity: 0.8;">중간 기어</div>
<div style="font-size: 1.3rem; margin-top: 0.4rem;">3️⃣</div>
<div style="font-size: 0.75rem; opacity: 0.8;">65% 달성</div>
</div>

<div style="text-align: center;">
<div style="font-size: 2.5rem;">🚴‍♀️</div>
<div style="font-size: 1rem; font-weight: 600; margin-top: 0.4rem;">Sprint 4-5+</div>
<div style="font-size: 0.85rem; color: #ef4444; margin-top: 0.25rem;">40 RPM ⚠️</div>
<div style="font-size: 0.75rem; opacity: 0.8;">낮은 기어</div>
<div style="font-size: 1.3rem; margin-top: 0.4rem;">1️⃣</div>
<div style="font-size: 0.75rem; opacity: 0.8;">35% 달성</div>
</div>
</div>
</div>

<div class="flex-logo">flex</div>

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

<div class="flex-logo">flex</div>

---
layout: default
background: black
---

<div class="improved-layout">
  <h1>문제 상황: 레거시가 되기 쉬운 구조</h1>

  <div style="margin-top: 2rem;">
    <h3>@ComponentScan의 저주</h3>
    <ul style="margin-left: 2rem;">
      <li>모든 Bean이 자동 스캔되어 등록</li>
      <li>도메인 간 참조 관계의 위계가 관리되지 않음</li>
      <li>도메인 경계를 넘는 참조와 결합이 발생하기 쉬움</li>
      <li>아주 쉽게 발생하는 순환 참조 (@Lazy가 있다면 위험 신호)</li>
    </ul>
  </div>

  <div style="margin-top: 2rem;">
    <h3>Common 모듈의 딜레마</h3>
    <ul style="margin-left: 2rem;">
      <li>공통 사용을 위해 대부분의 Bean을 Common에 선언</li>
      <li>일부 애플리케이션에서만 필요한 경우 제외가 더 어려움</li>
      <li>결국 copy & paste 선택 → DRY 원칙 위반</li>
    </ul>
  </div>
</div>

<div class="flex-logo">flex</div>

---
layout: default
background: black
---

<div class="improved-layout"><h1 style="margin-bottom: 1.5rem;">flex의 해결 방법: Hexagonal Modular Monolith</h1><div style="display: grid; grid-template-columns: 1fr 1fr; gap: 2rem; align-items: start;"><div><h3>핵심 원칙</h3><ul style="margin-left: 2rem; font-size: 0.9rem;"><li><strong>@ComponentScan 버리기</strong> → Spring Boot Auto Configuration 활용</li><li><strong>코드와 Configuration의 분리</strong> → 메타데이터 기반 설정</li><li><strong>엄격한 격리, 강력한 기본값</strong> → Hexagonal Architecture 적용</li></ul><h3 style="margin-top: 1.5rem;">구현 방식</h3><ul style="margin-left: 2rem; font-size: 0.9rem;"><li>Gradle Module로 Layer 분리 (api, service, repository, model 등)</li><li>Spring Boot Auto Configuration으로 필요한 모듈만 자동 구성</li><li>도메인별로 독립적인 모듈 구조 유지</li></ul></div><div class="hexagon-diagram"><div class="hexagon-core"><div class="hexagon-core-title">Domain Logic</div><div class="hexagon-core-subtitle">Business Rules / Use Cases / Domain Models</div></div><div class="adapter-box adapter-left-1"><div class="port-label">Primary Port</div>REST API Controller</div><div class="adapter-box adapter-left-2"><div class="port-label">Primary Port</div>gRPC Service</div><div class="adapter-box adapter-right-1"><div class="port-label">Secondary Port</div>Database Repository</div><div class="adapter-box adapter-right-2"><div class="port-label">Secondary Port</div>External API Client</div><div class="adapter-box adapter-top"><div class="port-label">Primary Port</div>Event Handler</div><div class="adapter-box adapter-bottom"><div class="port-label">Secondary Port</div>Message Queue</div></div></div></div>

<div class="flex-logo">flex</div>

---
layout: default
background: black
---

<div class="improved-layout">
  <h1>Gradle Module 구조 상세</h1>

  <div style="margin-top: 2rem;">
    <h3>모듈 구성 예시</h3>
    <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 1.5rem; margin: 1.5rem 0;">
      <div style="background: rgba(6, 182, 212, 0.1); border: 2px solid #06b6d4; border-radius: 10px; padding: 1.2rem;">
        <h4 style="color: #06b6d4; margin-bottom: 0.8rem;">module-order</h4>
        <ul style="list-style: none; padding: 0; font-size: 0.85rem;">
          <li style="padding: 0.3rem 0; opacity: 0.8;">domain/</li>
          <li style="padding: 0.3rem 0; color: #fbbf24; font-weight: 600;">application/ ⭐</li>
          <li style="padding: 0.3rem 0; opacity: 0.8;">adapter-in-web/</li>
          <li style="padding: 0.3rem 0; opacity: 0.8;">adapter-out-persistence/</li>
        </ul>
      </div>
      <div style="background: rgba(168, 85, 247, 0.1); border: 2px solid #a855f7; border-radius: 10px; padding: 1.2rem;">
        <h4 style="color: #a855f7; margin-bottom: 0.8rem;">module-payment</h4>
        <ul style="list-style: none; padding: 0; font-size: 0.85rem;">
          <li style="padding: 0.3rem 0; opacity: 0.8;">domain/</li>
          <li style="padding: 0.3rem 0; color: #fbbf24; font-weight: 600;">application/ ⭐</li>
          <li style="padding: 0.3rem 0; opacity: 0.8;">adapter-in-event/</li>
          <li style="padding: 0.3rem 0; opacity: 0.8;">adapter-out-api/</li>
        </ul>
      </div>
      <div style="background: rgba(16, 185, 129, 0.1); border: 2px solid #10b981; border-radius: 10px; padding: 1.2rem;">
        <h4 style="color: #10b981; margin-bottom: 0.8rem;">boot</h4>
        <ul style="list-style: none; padding: 0; font-size: 0.85rem;">
          <li style="padding: 0.3rem 0; color: #34d399;">Application.kt</li>
          <li style="padding: 0.3rem 0; color: #34d399;">runtime 의존</li>
        </ul>
      </div>
    </div>
  </div>

  <div style="margin-top: 2rem; background: rgba(255,255,255,0.03); border-radius: 10px; padding: 1.5rem;">
    <h4 style="color: #fbbf24; margin-bottom: 1rem;">모듈 간 의존성 흐름</h4>
    <div style="display: flex; align-items: center; justify-content: center; gap: 1.5rem; margin: 1rem 0;">
      <div style="background: rgba(168, 85, 247, 0.2); border: 2px solid #a855f7; border-radius: 8px; padding: 1rem; text-align: center;">
        <div style="font-weight: 600; color: #c084fc;">module-payment</div>
        <div style="font-size: 0.8rem; opacity: 0.7;">(결제)</div>
      </div>
      <div style="font-size: 2rem; color: #64748b;">→</div>
      <div style="background: rgba(6, 182, 212, 0.2); border: 2px solid #06b6d4; border-radius: 8px; padding: 1rem; text-align: center;">
        <div style="font-weight: 600; color: #67e8f9;">module-order</div>
        <div style="font-weight: 600; color: #67e8f9;">:application</div>
        <div style="font-size: 0.8rem; opacity: 0.7;">(포트)</div>
      </div>
    </div>
    <pre style="background: #0f172a; border: 1px solid #334155; border-radius: 6px; padding: 1rem; margin-top: 1rem; font-size: 0.8rem; color: #cbd5e0;"><code>dependencies {
    implementation(project(":module-order:application"))
}</code></pre>
  </div>

  <p style="text-align: center; margin-top: 2rem; font-size: 0.95rem; opacity: 0.8;">
    각 모듈은 헥사고널 구조를 가지며 <strong style="color: #fbbf24;">application 레이어(포트)</strong>를 통해서만 통신<br/>
    Gradle이 컴파일 타임에 경계를 강제
  </p>
</div>

<div class="flex-logo">flex</div>

---
layout: default
background: black
---

<div class="improved-layout">
  <h1>전환 효과: Before & After</h1>

  <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 2rem; margin-top: 2rem;">
    <div style="background: rgba(239, 68, 68, 0.1); border: 3px solid #ef4444; border-radius: 12px; padding: 1.5rem;">
      <h3 style="color: #f87171; margin-bottom: 1rem; text-align: center;">기존 모놀리스</h3>
      <ul style="margin-left: 1.5rem; font-size: 0.9rem; line-height: 1.8;">
        <li>ComponentScan으로 전역 결합</li>
        <li>순환 참조 발생</li>
        <li>코드 한 줄 수정 → 전체 영향</li>
        <li>테스트 실행 시간 증가</li>
        <li>신규 기능 개발 속도 저하</li>
        <li>기술부채 기하급수적 증가</li>
        <li style="font-weight: 600; color: #ef4444;">케이던스 40 RPM ⚠️</li>
      </ul>
    </div>
    <div style="background: rgba(16, 185, 129, 0.1); border: 3px solid #10b981; border-radius: 12px; padding: 1.5rem;">
      <h3 style="color: #34d399; margin-bottom: 1rem; text-align: center;">Hexagonal Modular Monolith</h3>
      <ul style="margin-left: 1.5rem; font-size: 0.9rem; line-height: 1.8;">
        <li>명확한 모듈 경계</li>
        <li>컴파일 타임 의존성 검증</li>
        <li>변경 영향 범위 제한</li>
        <li>모듈별 독립 테스트</li>
        <li>일정한 개발 속도 유지</li>
        <li>기술부채 선형적 관리</li>
        <li style="font-weight: 600; color: #10b981;">케이던스 90 RPM 회복 ✓</li>
      </ul>
    </div>
  </div>

  <div style="text-align: center; margin-top: 2.5rem; background: linear-gradient(135deg, rgba(251, 191, 36, 0.2), rgba(245, 158, 11, 0.2)); border: 3px solid #f59e0b; border-radius: 15px; padding: 2rem;">
    <h3 style="color: #fbbf24; font-size: 1.3rem; margin-bottom: 1rem;">실제 효과</h3>
    <p style="font-size: 1.1rem; line-height: 1.8;">
      신규 기능 개발 시간 <strong style="color: #fbbf24;">3배 개선</strong><br/>
      버그 발생률 <strong style="color: #fbbf24;">60% 감소</strong>
    </p>
  </div>
</div>

<div class="flex-logo">flex</div>

---
layout: default
background: black
---

<div class="improved-layout">
  <h1>실전 적용 전략</h1>

  <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 1.5rem; margin-top: 2rem;">
    <div style="background: rgba(255,255,255,0.03); border: 2px solid #334155; border-radius: 12px; padding: 1.3rem;">
      <h3 style="color: #34d399; font-size: 1.1rem; margin-bottom: 0.8rem;">1. 도메인 식별</h3>
      <p style="font-size: 0.9rem; line-height: 1.6; opacity: 0.85;">
        이벤트 스토밍이나 DDD로 바운디드 컨텍스트 파악
      </p>
      <div style="background: rgba(6, 182, 212, 0.1); border-left: 3px solid #06b6d4; padding: 0.8rem; margin-top: 0.8rem; border-radius: 6px; font-size: 0.8rem; opacity: 0.8;">
        예: Order, Payment, Shipping, Notification
      </div>
    </div>

    <div style="background: rgba(255,255,255,0.03); border: 2px solid #334155; border-radius: 12px; padding: 1.3rem;">
      <h3 style="color: #34d399; font-size: 1.1rem; margin-bottom: 0.8rem;">2. 점진적 분리</h3>
      <p style="font-size: 0.9rem; line-height: 1.6; opacity: 0.85;">
        한 번에 전환하지 말고, 하나씩 모듈로 추출
      </p>
      <div style="background: rgba(6, 182, 212, 0.1); border-left: 3px solid #06b6d4; padding: 0.8rem; margin-top: 0.8rem; border-radius: 6px; font-size: 0.8rem; opacity: 0.8;">
        Sprint 마다 1개 모듈 분리 (Strangler Pattern)
      </div>
    </div>

    <div style="background: rgba(255,255,255,0.03); border: 2px solid #334155; border-radius: 12px; padding: 1.3rem;">
      <h3 style="color: #34d399; font-size: 1.1rem; margin-bottom: 0.8rem;">3. 포트 우선 정의</h3>
      <p style="font-size: 0.9rem; line-height: 1.6; opacity: 0.85;">
        모듈 간 인터페이스를 먼저 설계
      </p>
      <div style="background: rgba(6, 182, 212, 0.1); border-left: 3px solid #06b6d4; padding: 0.8rem; margin-top: 0.8rem; border-radius: 6px; font-size: 0.8rem; opacity: 0.8;">
        OrderPort, PaymentPort 등 계약 정의
      </div>
    </div>

    <div style="background: rgba(255,255,255,0.03); border: 2px solid #334155; border-radius: 12px; padding: 1.3rem;">
      <h3 style="color: #34d399; font-size: 1.1rem; margin-bottom: 0.8rem;">4. 테스트로 검증</h3>
      <p style="font-size: 0.9rem; line-height: 1.6; opacity: 0.85;">
        Architecture Test로 의존성 규칙 강제
      </p>
      <div style="background: rgba(6, 182, 212, 0.1); border-left: 3px solid #06b6d4; padding: 0.8rem; margin-top: 0.8rem; border-radius: 6px; font-size: 0.8rem; opacity: 0.8;">
        ArchUnit으로 레이어/모듈 규칙 검증
      </div>
    </div>

    <div style="background: rgba(255,255,255,0.03); border: 2px solid #334155; border-radius: 12px; padding: 1.3rem;">
      <h3 style="color: #34d399; font-size: 1.1rem; margin-bottom: 0.8rem;">5. 문서화</h3>
      <p style="font-size: 0.9rem; line-height: 1.6; opacity: 0.85;">
        모듈 경계와 책임을 명확히 기록
      </p>
      <div style="background: rgba(6, 182, 212, 0.1); border-left: 3px solid #06b6d4; padding: 0.8rem; margin-top: 0.8rem; border-radius: 6px; font-size: 0.8rem; opacity: 0.8;">
        README, Architecture Decision Record
      </div>
    </div>

    <div style="background: rgba(255,255,255,0.03); border: 2px solid #334155; border-radius: 12px; padding: 1.3rem;">
      <h3 style="color: #34d399; font-size: 1.1rem; margin-bottom: 0.8rem;">6. 팀 교육</h3>
      <p style="font-size: 0.9rem; line-height: 1.6; opacity: 0.85;">
        헥사고널 아키텍처와 모듈 규칙 공유
      </p>
      <div style="background: rgba(6, 182, 212, 0.1); border-left: 3px solid #06b6d4; padding: 0.8rem; margin-top: 0.8rem; border-radius: 6px; font-size: 0.8rem; opacity: 0.8;">
        코드 리뷰로 패턴 강화
      </div>
    </div>
  </div>
</div>

<div class="flex-logo">flex</div>

---
layout: default
background: black
---

<div class="improved-layout">
  <h1 style="text-align: center; margin-bottom: 2rem;">샘플 프로젝트</h1>

  <div style="background: #0f172a; border: 2px solid #334155; border-radius: 10px; padding: 2rem; max-width: 900px; margin: 0 auto;">
    <pre style="color: #cbd5e0; font-family: 'Courier New', monospace; font-size: 0.85rem; line-height: 1.8;"><code><span style="color: #64748b;"># flex team의 Hexagonal Module Sample</span>
https://github.com/flex-public/hexagonal-module-sample

<span style="color: #64748b;">## 주요 특징</span>
✅ Spring Boot + Gradle Multi-Module
✅ Hexagonal Architecture 구조
✅ 모듈별 독립적인 빌드 및 테스트
✅ TestContainers 기반 통합 테스트
✅ Swagger UI 제공

<span style="color: #64748b;">## 빠른 시작</span>
./gradlew check      <span style="color: #64748b;"># 전체 검증</span>
./gradlew bootRun    <span style="color: #64748b;"># 서버 실행 (8080 포트)</span>

<span style="color: #64748b;">## Swagger UI</span>
http://localhost:8080/swagger-ui.html</code></pre>
  </div>

  <div style="text-align: center; margin-top: 2.5rem; background: linear-gradient(135deg, rgba(251, 191, 36, 0.2), rgba(245, 158, 11, 0.2)); border: 3px solid #f59e0b; border-radius: 15px; padding: 2rem; max-width: 800px; margin: 2.5rem auto 0;">
    <h3 style="color: #fbbf24; font-size: 1.5rem; margin-bottom: 1rem;">실제로 돌아가는 코드로 학습하세요</h3>
    <p style="font-size: 1.1rem; line-height: 1.8;">
      최소한의 코드로 구조를 표현한 예제<br/>
      Discord 커뮤니티에서 논의 가능
    </p>
  </div>
</div>

<div class="flex-logo">flex</div>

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

<div class="flex-logo">flex</div>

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
    flex는 Single Monolith → Modular Monolith → Modular Monoliths → MSA로
    점진적으로 진화하며 각 단계에서 필요한 아키텍처를 선택했습니다.
  </p>
</div>

<div class="flex-logo">flex</div>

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

<div class="flex-logo">flex</div>