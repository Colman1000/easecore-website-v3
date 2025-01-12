<template>
  <section class="relative min-h-screen flex items-center overflow-hidden">
    <!-- Background Gradient & Particles -->
    <div class="absolute inset-0 bg-gradient-to-br from-primary/10 to-secondary/10">
      <ParticlesBackground />
    </div>

    <div class="absolute h-16 w-full bottom-0 bg-white rounded-t-full grid place-items-center">
      <div class="animate-bounce-fade relative">
        <ArrowDownToDot class="w-6 h-6 text-gray-800 animate-pulse"/>
        <div class="absolute top-0 left-0 w-full h-full opacity-50">
          <ArrowDownToDot class="w-6 h-6 text-gray-400"/>
        </div>
      </div>
    </div>

    <div class="container mx-auto px-4 relative z-10">
      <div class="max-w-3xl">
        <h1 class="text-4xl md:text-6xl font-bold text-dark mb-6">
          Transform Your Business with Digital Innovation
        </h1>
        <p class="text-lg md:text-xl text-dark/80 mb-8">
          Empower your enterprise with cutting-edge solutions that drive growth,
          efficiency, and digital transformation.
        </p>
        <div class="flex flex-row gap-4 justify-center md:justify-start">
          <NuxtLink to="#call-to-action" class="bg-primary text-white px-8 py-4 rounded-full hover:bg-secondary transition-colors">
            Start Your Journey
          </NuxtLink>
          <NuxtLink to="#about" class="border-2 border-primary text-primary px-8 py-4 rounded-full hover:bg-primary hover:text-white transition-colors">
            Learn More
          </NuxtLink>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import {ArrowDownToDot} from "lucide-vue-next"
</script>


<style scoped>
.animate-bounce-fade {
  animation: bounce-fade 2s infinite;
}

@keyframes bounce-fade {
  0%, 100% {
    transform: translateY(0);
    opacity: 0.5;
  }
  50% {
    transform: translateY(-12px);
    opacity: 1;
  }
}
</style>