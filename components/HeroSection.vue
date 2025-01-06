<template>
  <section class="relative min-h-screen flex items-center overflow-hidden">
    <!-- Background Gradient & Particles -->
    <div class="absolute inset-0 bg-gradient-to-br from-primary/10 to-secondary/10">
      <ParticlesBackground />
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
// ParticlesBackground component implementation would go here
</script>
