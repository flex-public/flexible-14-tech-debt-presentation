<template>
  <div class="slidev-layout cover h-full grid place-content-center">
    <div class="dots-pattern"></div>
    <div class="gradient-circle-top"></div>
    <div class="gradient-circle-bottom"></div>

    <div class="my-auto">
      <slot />
    </div>

    <div class="flex-logo">flex</div>
  </div>
</template>

<style scoped>
.dots-pattern {
  position: absolute;
  inset: 0;
  z-index: 0;
}

.dots-pattern::before {
  content: '';
  position: absolute;
  top: -50%;
  left: -50%;
  width: 200%;
  height: 200%;
  background-image: radial-gradient(circle, rgba(255,255,255,0.15) 2px, transparent 2px);
  background-size: 30px 30px;
  opacity: 0.5;
  pointer-events: none;
}

.gradient-circle-top {
  position: absolute;
  top: -20%;
  right: -10%;
  width: 60%;
  height: 60%;
  background: radial-gradient(circle at center, rgba(255,255,255,0.2), transparent 70%);
  filter: blur(60px);
  pointer-events: none;
  z-index: 1;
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
  z-index: 1;
}

.flex-logo {
  position: absolute;
  bottom: 40px;
  right: 60px;
  font-size: 1.5rem;
  font-weight: 700;
  opacity: 0.8;
  z-index: 10;
}

.flex-logo::before {
  content: '●● ';
  margin-right: 0.5rem;
}

.slidev-layout > div {
  z-index: 2;
  position: relative;
}
</style>