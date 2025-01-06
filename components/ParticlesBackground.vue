<template>
  <div
      class="absolute inset-0 overflow-hidden"
      @mousemove="handleMouseMove"
      ref="containerRef">
    <div v-for="particle in particles"
         :key="particle.id"
         class="absolute rounded-full particle pointer-events-none"
         :style="getParticleStyles(particle)"></div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'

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
}

interface MousePosition {
  x: number;
  y: number;
}

const INTERACTION_RADIUS = 150; // Increased radius for more noticeable effect
const MOVEMENT_FACTOR = 0.5; // Increased movement factor for more noticeable effect

const containerRef = ref<HTMLElement | null>(null);
const particles = ref<Particle[]>([]);
const mousePosition = ref<MousePosition>({ x: 0, y: 0});
const colors = ['#60a5fa', '#3b82f6', '#2563eb'];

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
      size: Math.random() * (30 - 5) + 5,
      speed: Math.random() * (2 - 1) + 1,
      opacity: Math.random() * (0.3 - 0.1) + 0.1,
      color: colors[Math.floor(Math.random() * colors.length)],
      delay: Math.random() * -20
    });
  }
  particles.value = particlesArray;
};

const handleMouseMove = (event: MouseEvent) => {
  if (!containerRef.value) return;

  const rect = containerRef.value.getBoundingClientRect();
  const x = event.clientX - rect.left;
  const y = event.clientY - rect.top;

  // Debug log to verify mouse tracking
  console.log('Mouse position:', x, y);

  particles.value = particles.value.map(particle => {
    const containerWidth = containerRef.value?.clientWidth || 0;
    const containerHeight = containerRef.value?.clientHeight || 0;

    // Convert percentage to pixels for calculation
    const particleX = (particle.baseX / 100) * containerWidth;
    const particleY = (particle.baseY / 100) * containerHeight;

    // Calculate distance between particle and mouse
    const dx = x - particleX;
    const dy = y - particleY;
    const distance = Math.sqrt(dx * dx + dy * dy);

    if (distance < INTERACTION_RADIUS) {
      // Calculate movement based on distance (closer particles move more)
      const factor = (1 - distance / INTERACTION_RADIUS) * MOVEMENT_FACTOR;

      // Convert back to percentage
      const newX = particle.baseX + (dx / containerWidth) * 100 * factor;
      const newY = particle.baseY + (dy / containerHeight) * 100 * factor;

      return {
        ...particle,
        x: newX,
        y: newY
      };
    }

    // Gradually return to base position
    return {
      ...particle,
      x: particle.x + (particle.baseX - particle.x) * 0.1,
      y: particle.y + (particle.baseY - particle.y) * 0.1
    };
  });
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
    animationDuration: `${particle.speed * 3}s`,
    transition: 'left 0.2s ease-out, top 0.2s ease-out' // Faster transition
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