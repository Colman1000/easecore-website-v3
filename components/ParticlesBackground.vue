<template>
  <div class="absolute inset-0 overflow-hidden pointer-events-none">
    <div v-for="particle in particles"
         :key="particle.id"
         class="absolute rounded-full particle"
         :style="getParticleStyles(particle)"></div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'

interface Particle {
  id: number;
  x: number;
  y: number;
  size: number;
  speed: number;
  opacity: number;
  color: string;
  delay: number; // Added delay property
}

const particles = ref<Particle[]>([]);
const colors = ['#60a5fa', '#3b82f6', '#2563eb'];

const createParticles = () => {
  const particlesArray = [];
  for (let i = 0; i < 50; i++) {
    particlesArray.push({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * (30 - 5) + 5,
      speed: Math.random() * (2 - 1) + 1, // Adjusted speed range
      opacity: Math.random() * (0.3 - 0.1) + 0.1,
      color: colors[Math.floor(Math.random() * colors.length)],
      delay: Math.random() * -20 // Random start time
    });
  }
  particles.value = particlesArray;
};

const getParticleStyles = (particle: Particle) => {
  return {
    left: `${particle.x}%`,
    top: `${particle.y}%`,
    width: `${particle.size}px`,
    height: `${particle.size}px`,
    backgroundColor: particle.color,
    opacity: particle.opacity,
    transform: 'translate(-50%, -50%)',
    animationDelay: `${particle.delay}s`,
    animationDuration: `${particle.speed * 3}s`
  };
};

onMounted(() => {
  createParticles();
});
</script>

<style scoped>
.particle {
  animation: float 3s ease-in-out infinite;
}

@keyframes float {
  0%, 100% {
    transform: translate(-50%, -50%) translateY(0);
  }
  50% {
    transform: translate(-50%, -50%) translateY(-20px);
  }
}
</style>