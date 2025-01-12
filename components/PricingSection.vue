<script setup lang="ts">
import {
  LightbulbIcon,
  PaletteIcon,
  CodeIcon,
  Cpu,
  CheckCircleIcon,
  ChevronDownIcon
} from 'lucide-vue-next';

interface FAQ {
  id: number;
  question: string;
  answer: string;
}

const faqs: FAQ[] = [
  {
    id: 1,
    question: "How do you determine project pricing?",
    answer: "Our pricing is based on project scope, complexity, timeline, and resource requirements. We provide detailed estimates after the initial consultation and requirements gathering phase."
  },
  {
    id: 2,
    question: "Do you offer ongoing maintenance and support?",
    answer: "Yes, we offer various maintenance and support packages. These can be customized based on your needs and typically range from 15-25% of the initial project cost annually."
  },
  {
    id: 3,
    question: "Can you work with our existing systems and technologies?",
    answer: "Absolutely! We specialize in both creating new solutions and integrating with existing systems. Our team has experience working with a wide range of technologies and platforms."
  },
  {
    id: 4,
    question: "What's included in the initial consultation?",
    answer: "The initial consultation includes needs assessment, technical requirements gathering, preliminary solution design, timeline estimation, and high-level budget planning."
  }
];
</script>

<template>
  <section id="pricing" class="py-20 bg-gray-50">
    <div class="container mx-auto px-4">
      <!-- Section Header -->
      <div class="max-w-3xl mx-auto text-center mb-16">
        <h2 class="text-3xl md:text-4xl font-bold mb-6">
          Transparent Pricing for Your Digital Journey
        </h2>
        <p class="text-lg text-dark/70">
          Our pricing is tailored to your specific needs. All projects begin with a consultation to understand your requirements and provide accurate estimates.
        </p>
      </div>

      <!-- Service Categories -->
      <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        <!-- Consultation & Strategy -->
        <div class="bg-white rounded-xl shadow-md hover:shadow-xl transition-shadow p-8">
          <div class="flex items-center justify-between mb-6">
            <div>
              <h3 class="text-xl font-bold mb-2">Consultation & Strategy</h3>
              <p class="text-dark/70">Expert guidance for your digital transformation</p>
            </div>
            <div class="text-primary">
              <LightbulbIcon class="w-8 h-8" />
            </div>
          </div>
          <div class="space-y-4 mb-8">
            <div class="flex items-start gap-3">
              <CheckCircleIcon class="w-5 h-5 text-primary mt-1" />
              <span>Initial Consultation: <strong>$250 - $500</strong></span>
            </div>
            <div class="flex items-start gap-3">
              <CheckCircleIcon class="w-5 h-5 text-primary mt-1" />
              <span>Digital Strategy Planning: <strong>$2,000 - $5,000</strong></span>
            </div>
            <div class="flex items-start gap-3">
              <CheckCircleIcon class="w-5 h-5 text-primary mt-1" />
              <span>Technology Assessment: <strong>$1,500 - $3,000</strong></span>
            </div>
          </div>
          <button class="w-full bg-primary/10 text-primary px-6 py-3 rounded-lg hover:bg-primary hover:text-white transition-colors">
            Schedule Consultation
          </button>
        </div>

        <!-- Design & Branding -->
        <div class="bg-white rounded-xl shadow-md hover:shadow-xl transition-shadow p-8">
          <div class="flex items-center justify-between mb-6">
            <div>
              <h3 class="text-xl font-bold mb-2">Design & Branding</h3>
              <p class="text-dark/70">Create a powerful digital presence</p>
            </div>
            <div class="text-primary">
              <PaletteIcon class="w-8 h-8" />
            </div>
          </div>
          <div class="space-y-4 mb-8">
            <div class="flex items-start gap-3">
              <CheckCircleIcon class="w-5 h-5 text-primary mt-1" />
              <span>Brand Identity: <strong>$5,000 - $15,000</strong></span>
            </div>
            <div class="flex items-start gap-3">
              <CheckCircleIcon class="w-5 h-5 text-primary mt-1" />
              <span>UI/UX Design: <strong>$8,000 - $20,000</strong></span>
            </div>
            <div class="flex items-start gap-3">
              <CheckCircleIcon class="w-5 h-5 text-primary mt-1" />
              <span>Design System: <strong>$10,000 - $25,000</strong></span>
            </div>
          </div>
          <button class="w-full bg-primary/10 text-primary px-6 py-3 rounded-lg hover:bg-primary hover:text-white transition-colors">
            Request Quote
          </button>
        </div>

        <!-- Software Development -->
        <div class="bg-white rounded-xl shadow-md hover:shadow-xl transition-shadow p-8">
          <div class="flex items-center justify-between mb-6">
            <div>
              <h3 class="text-xl font-bold mb-2">Software Development</h3>
              <p class="text-dark/70">Custom solutions for your business</p>
            </div>
            <div class="text-primary">
              <CodeIcon class="w-8 h-8" />
            </div>
          </div>
          <div class="space-y-4 mb-8">
            <div class="flex items-start gap-3">
              <CheckCircleIcon class="w-5 h-5 text-primary mt-1" />
              <span>Web Applications: <strong>$20,000 - $100,000+</strong></span>
            </div>
            <div class="flex items-start gap-3">
              <CheckCircleIcon class="w-5 h-5 text-primary mt-1" />
              <span>Mobile Apps: <strong>$25,000 - $150,000+</strong></span>
            </div>
            <div class="flex items-start gap-3">
              <CheckCircleIcon class="w-5 h-5 text-primary mt-1" />
              <span>Enterprise Software: <strong>$50,000 - $500,000+</strong></span>
            </div>
          </div>
          <button class="w-full bg-primary/10 text-primary px-6 py-3 rounded-lg hover:bg-primary hover:text-white transition-colors">
            Discuss Project
          </button>
        </div>

        <!-- Hardware & Embedded -->
        <div class="bg-white rounded-xl shadow-md hover:shadow-xl transition-shadow p-8">
          <div class="flex items-center justify-between mb-6">
            <div>
              <h3 class="text-xl font-bold mb-2">Hardware & Embedded</h3>
              <p class="text-dark/70">IoT and embedded solutions</p>
            </div>
            <div class="text-primary">
              <Cpu class="w-8 h-8" />
            </div>
          </div>
          <div class="space-y-4 mb-8">
            <div class="flex items-start gap-3">
              <CheckCircleIcon class="w-5 h-5 text-primary mt-1" />
              <span>IoT Solutions: <strong>$15,000 - $100,000+</strong></span>
            </div>
            <div class="flex items-start gap-3">
              <CheckCircleIcon class="w-5 h-5 text-primary mt-1" />
              <span>Embedded Systems: <strong>$20,000 - $150,000+</strong></span>
            </div>
            <div class="flex items-start gap-3">
              <CheckCircleIcon class="w-5 h-5 text-primary mt-1" />
              <span>Hardware Integration: <strong>$10,000 - $80,000+</strong></span>
            </div>
          </div>
          <button class="w-full bg-primary/10 text-primary px-6 py-3 rounded-lg hover:bg-primary hover:text-white transition-colors">
            Explore Solutions
          </button>
        </div>

        <!-- Custom Projects -->
        <div class="md:col-span-2 lg:col-span-3 bg-gradient-to-r from-primary to-secondary text-white rounded-xl shadow-md p-8">
          <div class="max-w-3xl mx-auto text-center">
            <h3 class="text-2xl font-bold mb-4">Custom Enterprise Solutions</h3>
            <p class="mb-6">
              Need a tailored solution for your enterprise? Our team of experts will work with you to create a custom package that meets your specific requirements and budget.
            </p>
            <div class="flex flex-wrap justify-center gap-4">
              <button class="bg-white text-primary px-8 py-3 rounded-full hover:bg-gray-100 transition-colors">
                Contact Enterprise Sales
              </button>
              <NuxtLink to="#projects" class="border-2 border-white px-8 py-3 rounded-full hover:bg-white/10 transition-colors">
                View Case Studies
              </NuxtLink>
            </div>
          </div>
        </div>
      </div>

      <!-- FAQ Section -->
      <div class="mt-20 max-w-3xl mx-auto">
        <h3 class="text-2xl font-bold text-center mb-8">Frequently Asked Questions</h3>
        <div class="space-y-4">
          <details v-for="faq in faqs"
                   :key="faq.id"
                   class="bg-white rounded-lg p-6 group">
            <summary class="font-semibold cursor-pointer list-none flex justify-between items-center">
              {{ faq.question }}
              <ChevronDownIcon class="w-5 h-5 transform group-open:rotate-180 transition-transform" />
            </summary>
            <p class="mt-4 text-dark/70">{{ faq.answer }}</p>
          </details>
        </div>
      </div>
    </div>
  </section>
</template>