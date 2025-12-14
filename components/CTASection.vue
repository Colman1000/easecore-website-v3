<template>
  <section id="call-to-action" class="bg-primary">
    <div class="container mx-auto px-4 py-20  text-white">
      <div class="grid md:grid-cols-2 gap-12 items-center">
        <div>
          <h2 class="text-3xl md:text-4xl font-bold mb-6">
            Ready to Transform Your Business?
          </h2>
          <p class="text-lg mb-8 text-white/90">
            Schedule a consultation with our experts and discover how we can help you achieve your digital
            transformation goals.
          </p>
          <div class="flex flex-wrap gap-4">
            <button @click="scrollToForm"
                    class="bg-white text-primary px-8 py-3 rounded-full hover:bg-gray-100 transition-colors flex flex-row gap-4">
              <span>Book Consultation</span>
              <LucideHeadset/>
            </button>
            <a href="#"
               class="border-2 border-white px-8 py-3 rounded-full hover:bg-white hover:text-primary transition-colors flex flex-row gap-4">
              <span>Download Brochure</span>
              <LucideBookOpenCheck/>
            </a>
          </div>
        </div>

        <div class="bg-white text-dark p-8 rounded-xl shadow-lg">
          <h3 class="text-2xl font-bold mb-6">Schedule Your Consultation</h3>
          <form @submit.prevent="handleSubmit" class="space-y-4">
            <div>
              <label for="fullName" class="block text-sm font-medium mb-1">Full Name</label>
              <input id="fullName"
                     v-model="formData.fullName"
                     type="text"
                     required
                     :disabled="loading"
                     class="w-full px-4 py-2 rounded-lg border border-gray-300 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none disabled:bg-gray-100"/>
            </div>

            <div>
              <label for="companyName" class="block text-sm font-medium mb-1">Company Name</label>
              <input id="companyName"
                     v-model="formData.companyName"
                     type="text"
                     required
                     :disabled="loading"
                     class="w-full px-4 py-2 rounded-lg border border-gray-300 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none disabled:bg-gray-100"/>
            </div>

            <div>
              <label for="businessEmail" class="block text-sm font-medium mb-1">Business Email</label>
              <input id="businessEmail"
                     v-model="formData.email"
                     type="email"
                     required
                     :disabled="loading"
                     class="w-full px-4 py-2 rounded-lg border border-gray-300 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none disabled:bg-gray-100"/>
            </div>

            <div>
              <label for="serviceType" class="block text-sm font-medium mb-1">Service Interest</label>
              <select id="serviceType"
                      v-model="formData.serviceType"
                      required
                      :disabled="loading"
                      class="w-full px-4 py-2 rounded-lg border border-gray-300 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none disabled:bg-gray-100">
                <option value="">Select a service</option>
                <option v-for="service in services"
                        :key="service.id"
                        :value="service.id">
                  {{ service.title }}
                </option>
              </select>
            </div>

            <div>
              <label for="message" class="block text-sm font-medium mb-1">Project Details</label>
              <textarea id="message"
                        v-model="formData.message"
                        rows="4"
                        :disabled="loading"
                        class="w-full px-4 py-2 rounded-lg border border-gray-300 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none disabled:bg-gray-100"></textarea>
            </div>

            <!-- The reCAPTCHA widget -->
            <div id="recaptcha-widget"></div>

            <button type="submit"
                    :disabled="loading"
                    class="w-full bg-primary text-white px-6 py-3 rounded-lg hover:bg-secondary transition-colors disabled:bg-primary/70 disabled:cursor-not-allowed">
              <span v-if="loading" class="flex items-center justify-center">
                <svg class="animate-spin h-5 w-5 mr-3" viewBox="0 0 24 24">
                  <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4" fill="none"/>
                  <path class="opacity-75" fill="currentColor"
                        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"/>
                </svg>
                Submitting...
              </span>
              <span v-else>Book Your Consultation</span>
            </button>
          </form>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import emailjs from '@emailjs/browser';
import { LucideBookOpenCheck, LucideHeadset } from 'lucide-vue-next'

const runtimeConfig = useRuntimeConfig()
const {$recaptcha} = useNuxtApp()

interface FormData {
  fullName: string;
  companyName: string;
  email: string;
  serviceType: string;
  message: string;
}

const loading = ref(false);
const formData = ref<FormData>({
  fullName: '',
  companyName: '',
  email: '',
  serviceType: '',
  message: ''
});

const handleSubmit = async () => {
  loading.value = true;
  try {

    await emailjs.send(
        runtimeConfig.public.emailService,
        runtimeConfig.public.emailTemplate,
        {
          name: formData.value.fullName,
          company: formData.value.companyName,
          email: formData.value.email,
          inquiry: formData.value.serviceType,
          details: formData.value.message,
        },
        {
          publicKey: runtimeConfig.public.emailKey
        },
    );

    // Reset form
    formData.value = {
      fullName: '',
      companyName: '',
      email: '',
      serviceType: '',
      message: ''
    };
    alert('Email Sent');
  } catch (error) {
    console.error('Error submitting form:', error);
    alert('Something went wrong');
  } finally {
    loading.value = false;
  }
};

const scrollToForm = () => {
  const form = document.querySelector('#serviceType');
  form?.scrollIntoView({behavior: 'smooth'});
};

onMounted(() => {
  // // Render reCAPTCHA on component mount
  // $recaptcha.render('recaptcha-widget', (response: string) => {
  //   console.log('reCAPTCHA completed:', response)
  // })
})
</script>
