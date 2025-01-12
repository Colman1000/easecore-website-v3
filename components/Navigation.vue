<template>
  <header class="fixed w-full bg-transparent transition-all duration-300 z-50"
          :class="{ 'bg-white/80 backdrop-blur-sm shadow-md': scrolled || isMobileMenuOpen }">
    <nav class="container mx-auto px-4 py-4 flex items-center justify-between">
      <NuxtLink to="/" class="text-2xl font-bold text-primary cursive">
        EaseCore
      </NuxtLink>

      <!-- Desktop Navigation -->
      <div class="hidden md:flex items-center space-x-8">
        <NuxtLink v-for="item in navItems"
                  :key="item.id"
                  :to="r(item.path)"
                  class="text-dark hover:text-primary transition-colors">
          {{ item.label }}
        </NuxtLink>
        <NuxtLink :to="r('#call-to-action')" class="bg-primary text-white px-6 py-2 rounded-full hover:bg-secondary transition-colors">
          Book Consultation
        </NuxtLink>
      </div>

      <!-- Mobile Navigation -->
      <button class="md:hidden" @click="toggleMobileMenu">
        <span class="sr-only">Toggle menu</span>
        <span class="w-6 h-6 flex">
          <LucideX v-if="isMobileMenuOpen" />
          <LucideAlignLeft v-else />
        </span>
      </button>
    </nav>

    <!-- Mobile Menu -->
    <div v-if="isMobileMenuOpen"
         class="md:hidden absolute top-full left-0 w-full bg-white/95 backdrop-blur-sm shadow-md py-4">
      <div class="container mx-auto px-4 space-y-4">
        <NuxtLink v-for="item in navItems"
                  :key="item.id"
                  :to="r(item.path)"
                  class="block text-dark hover:text-primary py-2">
          {{ item.label }}
        </NuxtLink>
        <NuxtLink :to="r('#call-to-action')" class=" my-4 w-full bg-primary text-white px-6 py-2 rounded-full hover:bg-secondary transition-colors">
          Book Consultation
        </NuxtLink>
      </div>
    </div>
  </header>
</template>

<script setup lang="ts">
import {LucideAlignLeft, LucideX} from 'lucide-vue-next'
const scrolled = ref(false);
const isMobileMenuOpen = ref(false);
const route = useRoute();

const navItems = [
  {id: 'about', label: 'About', path: '#about'},
  {id: 'services', label: 'Services', path: '#services'},
  {id: 'projects', label: 'Projects', path: '#projects'},
  {id: 'contact', label: 'Contact', path: '#contact'}
];

const toggleMobileMenu = () => {
  isMobileMenuOpen.value = !isMobileMenuOpen.value;
};

const r = (path: string): string => {
  return route.path.trim() == '/' ? path : `/${path}`;
}

onMounted(() => {
  window.addEventListener('scroll', () => {
    scrolled.value = window.scrollY > 20;
  });
});
</script>