<template>
  <footer class="bg-dark text-white pt-20 pb-6">
    <div class="container mx-auto px-4">
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
        <!-- Company Info -->
        <div>
          <h3 class="text-xl font-bold mb-4 cursive">EaseCore</h3>
          <p class="text-gray-400 mb-4">
            Transforming businesses through innovative digital solutions.
          </p>
          <div class="flex space-x-4">
            <a v-for="social in socials"
               :key="social.id"
               :href="'#'"
               class="text-gray-400 hover:text-white transition-colors">
              <component :is="social.icon" class="w-5 h-5"/>
            </a>
          </div>
        </div>

        <!-- Quick Links -->
        <div>
          <h3 class="text-lg font-semibold mb-4">Quick Links</h3>
          <ul class="space-y-2">
            <li v-for="link in quickLinks"
                :key="link.id">
              <NuxtLink :to="link.url"
                        :target="link.target"
                        class="text-gray-400 hover:text-white transition-colors">
                {{ link.label }}
              </NuxtLink>
            </li>
          </ul>
        </div>

        <!-- Services -->
        <div>
          <h3 class="text-lg font-semibold mb-4">Services</h3>
          <ul class="space-y-2">
            <li v-for="service in services"
                :key="service.id">
              <NuxtLink :to="r('#call-to-action')"
                        class="text-gray-400 hover:text-white transition-colors">
                {{ service.title }}
              </NuxtLink>
            </li>
          </ul>
        </div>

        <!-- Newsletter -->
        <div>
          <h3 class="text-lg font-semibold mb-4">Newsletter</h3>
          <p class="text-gray-400 mb-4">
            Stay updated with our latest news and updates.
          </p>
          <form @submit.prevent="subscribeToNewsletter" class="space-y-4">
            <input type="email"
                   v-model="newsletterEmail"
                   :disabled="loading"
                   placeholder="Enter your email"
                   class="w-full px-4 py-2 rounded-lg bg-gray-800 border border-gray-700 text-white placeholder-gray-500 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none"/>
            <button type="submit"
                    class="w-full bg-primary text-white px-6 py-2 rounded-lg hover:bg-secondary transition-colors">
              <span v-if="loading" class="flex items-center justify-center">
                <svg class="animate-spin h-5 w-5 mr-3" viewBox="0 0 24 24">
                  <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4" fill="none"/>
                  <path class="opacity-75" fill="currentColor"
                        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"/>
                </svg>
                Subscribing...
              </span>
              <span v-else>Subscribe</span>
            </button>
          </form>
        </div>
      </div>
      <!-- Copyright -->
      <div class="border-t border-gray-800 mt-12 pt-6">
        <div class="container mx-auto px-4">
          <div class="flex flex-col md:flex-row justify-between items-center">
            <p class="text-gray-400 text-sm">
              © 2020 EaseCore. All rights reserved.
            </p>
            <div class="flex space-x-6 mt-4 md:mt-0">
              <NuxtLink v-for="link in legalLinks"
                        :key="link.id"
                        :to="link.url"
                        class="text-gray-400 hover:text-white text-sm transition-colors">
                {{ link.label }}
              </NuxtLink>
            </div>
          </div>
        </div>
      </div>
    </div>
  </footer>
</template>

<script setup lang="ts">
import { Github, Instagram, Linkedin, Twitter } from "lucide-vue-next";
import emailjs from "@emailjs/browser";

const runtimeConfig = useRuntimeConfig()
const route = useRoute();
const loading = ref(false);
const newsletterEmail = ref('');

const r = (path: string): string => {
  return route.path.trim() == '/' ? path : `/${ path }`;
}


const socials = [
  {id: 1, icon: Twitter, url: 'https://twitter.com/easecore'},
  {id: 2, icon: Linkedin, url: 'https://linkedin.com/company/easecore'},
  {id: 3, icon: Github, url: 'https://github.com/easecore'},
  {id: 4, icon: Instagram, url: 'https://instagram.com/easecore'}
];

const quickLinks = [
  {id: 1, label: 'About Us', url: r('#about'), target: '_self'},
  {id: 2, label: 'Blog', url: 'https://medium.com/@tlsvjdblov', target: '_blank'},
  // {id: 3, label: 'Careers', url: '/careers', target: '_self'},
  {id: 4, label: 'Contact', url: r('#contact'), target: '_self'}
];

const legalLinks = [
  {id: 1, label: 'Privacy Policy', url: '/privacy'},
  {id: 2, label: 'Terms of Service', url: '/terms'},
  {id: 3, label: 'Cookie Policy', url: '/cookies'}
];

const subscribeToNewsletter = async () => {
  loading.value = true;
  try {

    await emailjs.send(
        runtimeConfig.public.emailService,
        runtimeConfig.public.emailLetterTemplate,
        {
          email: newsletterEmail.value
        },
        {
          publicKey: runtimeConfig.public.emailKey
        },
    );

    // Reset form
    newsletterEmail.value = '';
    alert('Signed up successfully');
  } catch (error) {
    console.error('Error signing up:', error);
    alert('Something went wrong');
  } finally {
    loading.value = false;
  }
};
</script>