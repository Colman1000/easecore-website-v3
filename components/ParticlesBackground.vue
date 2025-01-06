<template>
  <div
      class="absolute inset-0 overflow-hidden"
      @mousemove="handleMouseMove"
      @click="handleClick"
      ref="containerRef">
    <div v-for="particle in particles"
         :key="particle.id"
         class="absolute pointer-events-none particle"
         :class="particle.shape"
         :style="getParticleStyles(particle)">
    </div>

    <!-- Click effect particles -->
    <div v-for="particle in clickParticles"
         :key="particle.id"
         class="absolute pointer-events-none click-particle"
         :style="getClickParticleStyles(particle)">
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'

interface Particle {
  id: number;
  x: number;
  y: number;
  baseX: number;
  baseY: number;
  size: number;
  speed: number;
  opacity: number;
  color: string;
  delay: number;
  shape: string;
  rotation: number;
}

interface ClickParticle {
  id: number;
  x: number;
  y: number;
  size: number;
  color: string;
  angle: number;
  speed: number;
  life: number;
}

const INTERACTION_RADIUS = 150;
const MOVEMENT_FACTOR = 0.5;

const containerRef = ref<HTMLElement | null>(null);
const particles = ref<Particle[]>([]);
const clickParticles = ref<ClickParticle[]>([]);
let clickParticleId = 0;

// Enhanced color palette
const colors = [
  '#60a5fa', // blue
  '#34d399', // green
  '#f472b6', // pink
  '#a78bfa', // purple
  '#fbbf24', // yellow
];

// Different particle shapes
const shapes = [
  'rounded-full', // circle
  'rounded-none rotate-45', // diamond
  'rounded-sm', // slightly rounded square
  'triangle', // triangle
];

const createParticles = () => {
  const particlesArray = [];
  for (let i = 0; i < 50; i++) {
    const x = Math.random() * 100;
    const y = Math.random() * 100;
    particlesArray.push({
      id: i,
      x: x,
      y: y,
      baseX: x,
      baseY: y,
      size: Math.random() * (20 - 8) + 8, // Slightly smaller size range
      speed: Math.random() * (2 - 1) + 1,
      opacity: Math.random() * (0.4 - 0.2) + 0.2, // Increased base opacity
      color: colors[Math.floor(Math.random() * colors.length)],
      delay: Math.random() * -20,
      shape: shapes[Math.floor(Math.random() * shapes.length)],
      rotation: Math.random() * 360
    });
  }
  particles.value = particlesArray;
};

const handleMouseMove = (event: MouseEvent) => {
  if (!containerRef.value) return;

  const rect = containerRef.value.getBoundingClientRect();
  const x = event.clientX - rect.left;
  const y = event.clientY - rect.top;

  particles.value = particles.value.map(particle => {
    const containerWidth = containerRef.value?.clientWidth || 0;
    const containerHeight = containerRef.value?.clientHeight || 0;

    const particleX = (particle.baseX / 100) * containerWidth;
    const particleY = (particle.baseY / 100) * containerHeight;

    const dx = x - particleX;
    const dy = y - particleY;
    const distance = Math.sqrt(dx * dx + dy * dy);

    if (distance < INTERACTION_RADIUS) {
      const factor = (1 - distance / INTERACTION_RADIUS) * MOVEMENT_FACTOR;
      const newX = particle.baseX + (dx / containerWidth) * 100 * factor;
      const newY = particle.baseY + (dy / containerHeight) * 100 * factor;

      return { ...particle, x: newX, y: newY };
    }

    return {
      ...particle,
      x: particle.x + (particle.baseX - particle.x) * 0.1,
      y: particle.y + (particle.baseY - particle.y) * 0.1
    };
  });
};

const handleClick = (event: MouseEvent) => {
  if (!containerRef.value) return;

  const rect = containerRef.value.getBoundingClientRect();
  const x = event.clientX - rect.left;
  const y = event.clientY - rect.top;

  // Create burst particles
  for (let i = 0; i < 12; i++) {
    const angle = (i * 30) * (Math.PI / 180); // Evenly spaced angles
    clickParticles.value.push({
      id: clickParticleId++,
      x: x,
      y: y,
      size: Math.random() * (15 - 5) + 5,
      color: colors[Math.floor(Math.random() * colors.length)],
      angle: angle,
      speed: Math.random() * (100 - 50) + 50,
      life: 1
    });
  }

  // Animate and remove click particles
  const animateClickParticles = () => {
    clickParticles.value = clickParticles.value.map(particle => ({
      ...particle,
      x: particle.x + Math.cos(particle.angle) * particle.speed * (1 - particle.life) * 0.2,
      y: particle.y + Math.sin(particle.angle) * particle.speed * (1 - particle.life) * 0.2,
      life: particle.life - 0.02
    })).filter(particle => particle.life > 0);

    if (clickParticles.value.length > 0) {
      requestAnimationFrame(animateClickParticles);
    }
  };

  requestAnimationFrame(animateClickParticles);
};

const getParticleStyles = (particle: Particle) => {
  return {
    left: `${particle.x}%`,
    top: `${particle.y}%`,
    width: `${particle.size}px`,
    height: `${particle.size}px`,
    backgroundColor: particle.color,
    opacity: particle.opacity,
    transform: `translate(-50%, -50%) rotate(${particle.rotation}deg)`,
    animationDelay: `${particle.delay}s`,
    animationDuration: `${particle.speed * 3}s`,
    transition: 'left 0.2s ease-out, top 0.2s ease-out'
  };
};

const getClickParticleStyles = (particle: ClickParticle) => {
  return {
    left: `${particle.x}px`,
    top: `${particle.y}px`,
    width: `${particle.size}px`,
    height: `${particle.size}px`,
    backgroundColor: particle.color,
    opacity: particle.life,
    transform: 'translate(-50%, -50%)',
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

.triangle {
  clip-path: polygon(50% 0%, 0% 100%, 100% 100%);
}

@keyframes float {
  0% {
    transform: translate(-50%, -50%) translateY(0) rotate(0deg);
  }
  33% {
    transform: translate(-50%, -50%) translateY(-15px) rotate(5deg);
  }
  67% {
    transform: translate(-50%, -50%) translateY(10px) rotate(-5deg);
  }
  100% {
    transform: translate(-50%, -50%) translateY(0) rotate(0deg);
  }
}

.click-particle {
  position: absolute;
  border-radius: 50%;
  pointer-events: none;
}
</style>