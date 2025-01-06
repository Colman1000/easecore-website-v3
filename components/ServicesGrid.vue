<template>
  <section id="services" class="py-20 bg-white">
    <div class="container mx-auto px-4">
      <h2 class="text-3xl md:text-4xl font-bold text-center mb-12">
        Our Services
      </h2>
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <a href="#call-to-action" v-for="(service, index) in services"
             :key="service.id"
           data-aos="fade-up"
           :data-aos-delay="(index + 1) * 50"
             class="p-6 rounded-3xl border border-gray-100 hover:shadow-md hover:shadow-primary/5 hover:border hover:border-primary/25 transition-border transition-duration-300 group">
          <div class="w-12 h-12 mb-4 text-primary opacity-5 group-hover:scale-150 transition-transform transition-duration-300">
            <component :is="service.icon" :size="120"/>
          </div>
          <h3 class="text-xl font-semibold my-3">{{ service.title }}</h3>
          <p class="text-dark/70">{{ service.description }}</p>
        </a>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">

import { services } from "~/utils/constants";

</script>