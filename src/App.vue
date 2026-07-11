<template>
  <div class="sparkle-layer" aria-hidden="true">
    <span
      v-for="(sparkle, index) in sparkles"
      :key="index"
      class="sparkle"
      :style="sparkle"
    ></span>
  </div>

  <main class="container">
    <section class="hero">
      <h1>İrem <Heart :size="26" /> Eren</h1>

      <img
        src="/Users/eren/wedding-photo-upload/src/assets/we.jpg"
        alt="İrem ve Eren"
        class="hero-image"
      />

      <p class="subtitle">Hadi biriktirdiğin anıları bizimle paylaş!</p>
    </section>

    <section class="cards">
      <PhotoUpload />

      <VideoUpload />
    </section>

    <footer>
      <p>7 Ağustos 2026</p>
      <small> Yanımızda olduğunuz için teşekkür ederiz ❤ </small>
    </footer>
  </main>
</template>

<script setup>
import PhotoUpload from "./components/PhotoUpload.vue";
import VideoUpload from "./components/VideoUpload.vue";
import { Heart } from "lucide-vue-next";

const randomValue = (min, max) =>
  Number((Math.random() * (max - min) + min).toFixed(2));

const palette = [
  "255, 176, 165",
  "142, 214, 255",
  "248, 202, 255",
  "255, 237, 143",
  "171, 255, 199",
  "255, 203, 166",
  "175, 207, 255",
  "255, 169, 255",
];

const sparkles = Array.from({ length: 8 }, () => {
  const color = palette[Math.floor(Math.random() * palette.length)];
  const dx = randomValue(-100, 100);
  const dy = randomValue(-140, -50);
  const rot = randomValue(15, 195);
  const scaleEnd = randomValue(1.8, 2.8);

  return {
    left: `${randomValue(6, 90)}%`,
    top: `${randomValue(8, 86)}%`,
    width: `${randomValue(8, 16)}px`,
    height: `${randomValue(8, 16)}px`,
    animationDelay: `${randomValue(0, 2.5)}s`,
    animationDuration: `${randomValue(2.4, 4.3)}s`,
    background: `radial-gradient(circle, rgba(${color}, 1) 0%, rgba(${color}, 0.22) 85%)`,
    boxShadow: `0 0 16px rgba(${color}, 0.95), 0 0 36px rgba(${color}, 0.45)`,
    "--dx": `${dx}px`,
    "--dy": `${dy}px`,
    "--rot": `${rot}deg`,
    "--scale-end": scaleEnd,
  };
});
</script>

<style scoped>
.container {
  max-width: 1000px;
  margin: auto;
  padding: 40px 20px;
  animation: fadeIn 0.9s ease both;
}

.hero {
  text-align: center;
}

.hero h1 {
  font-size: 48px;
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 10px;
  margin-top: 0;
  animation: popIn 0.9s ease 0.1s both;
}

.subtitle {
  margin-top: -10px;
  font-size: 20px;
  color: #555;
  max-width: 760px;
  margin-left: auto;
  margin-right: auto;
  animation: popIn 0.9s ease 0.25s both;
}

.cards {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(340px, 1fr));
  gap: 30px;
}

footer {
  text-align: center;
  margin-top: 30px;
  color: #666;
  animation: fadeIn 0.9s ease 0.4s both;
}

.hero-image {
  width: 100%;
  max-width: 820px;
  height: auto;
  margin: 30px auto 0;
  border-radius: 24px;
  display: block;
  animation: float 3s ease-in-out infinite;
}

button {
  transition:
    transform 0.25s ease,
    box-shadow 0.25s ease,
    background 0.25s ease;
}

button:hover {
  transform: translateY(-3px) scale(1.02);
}

.sparkle-layer {
  position: fixed;
  inset: 0;
  pointer-events: none;
  z-index: 1;
  overflow: hidden;
}

.sparkle {
  position: absolute;
  border-radius: 50%;
  opacity: 0;
  mix-blend-mode: screen;
  animation: sparkleBurst linear infinite;
  transform-origin: center center;
}

@keyframes sparkleBurst {
  0% {
    transform: scale(0.35) translate(0, 0) rotate(0deg);
    opacity: 0;
  }

  10% {
    opacity: 1;
  }

  35% {
    transform: scale(calc(var(--scale-end) * 0.85))
      translate(calc(var(--dx) * 0.35), calc(var(--dy) * 0.3))
      rotate(calc(var(--rot) * 0.35));
    opacity: 0.85;
  }

  60% {
    transform: scale(calc(var(--scale-end) * 1.2))
      translate(calc(var(--dx) * 0.65), calc(var(--dy) * 0.55))
      rotate(calc(var(--rot) * 0.65));
    opacity: 0.65;
  }

  85% {
    transform: scale(calc(var(--scale-end) * 1.45))
      translate(calc(var(--dx) * 0.85), calc(var(--dy) * 0.8))
      rotate(calc(var(--rot) * 0.85));
    opacity: 0.3;
  }

  100% {
    transform: scale(var(--scale-end)) translate(var(--dx), var(--dy))
      rotate(var(--rot));
    opacity: 0;
  }
}

@keyframes float {
  0%,
  100% {
    transform: translateY(0);
  }

  50% {
    transform: translateY(-10px);
  }
}

@keyframes popIn {
  from {
    opacity: 0;
    transform: translateY(20px);
  }

  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes fadeIn {
  from {
    opacity: 0;
  }

  to {
    opacity: 1;
  }
}
</style>
