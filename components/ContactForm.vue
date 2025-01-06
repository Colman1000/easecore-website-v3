<template>
  <form @submit.prevent="handleSubmit" class="space-y-4">
    <div>
      <label for="name" class="block text-sm font-medium text-dark mb-1">Name</label>
      <input id="name"
             v-model="formData.name"
             type="text"
             class="w-full px-4 py-2 rounded-lg border border-gray-300 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none" />
    </div>
    <div>
      <label for="email" class="block text-sm font-medium text-dark mb-1">Email</label>
      <input id="email"
             v-model="formData.email"
             type="email"
             class="w-full px-4 py-2 rounded-lg border border-gray-300 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none" />
    </div>
    <div>
      <label for="service" class="block text-sm font-medium text-dark mb-1">Service</label>
      <select id="service"
              v-model="formData.service"
              class="w-full px-4 py-2 rounded-lg border border-gray-300 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none">
        <option value="">Select a service</option>
        <option v-for="service in services"
                :key="service.id"
                :value="service.id">
          {{ service.title }}
        </option>
      </select>
    </div>
    <div>
      <label for="message" class="block text-sm font-medium text-dark mb-1">Message</label>
      <textarea id="message"
                v-model="formData.message"
                rows="4"
                class="w-full px-4 py-2 rounded-lg border border-gray-300 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none"></textarea>
    </div>
    <button type="submit"
            class="w-full bg-primary text-white px-6 py-3 rounded-lg hover:bg-secondary transition-colors">
      Send Message
    </button>
  </form>
</template>

<script setup lang="ts">
import { services } from "~/utils/constants";

interface FormData {
  name: string;
  email: string;
  service: string;
  message: string;
}

const formData = ref<FormData>({
  name: '',
  email: '',
  service: '',
  message: ''
});

const handleSubmit = async () => {
  try {
    // API call would go here
    console.log('Form submitted:', formData.value);
  } catch (error) {
    console.error('Error submitting form:', error);
  }
};
</script>