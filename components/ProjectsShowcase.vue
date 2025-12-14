<script setup lang="ts">
import type { Project } from '~/types';
import { ProjectCategories } from "~/utils/constants";

type CategoryType = typeof categories[number];

const selectedCategory = ref<CategoryType>('All');
const categories = [ 'All', ...ProjectCategories ] as const;

const projects: Project[] = [
  // {
  //   id: 'zebitech-exams',
  //   name: 'Zebitech Exams',
  //   description: 'Cutting-edge exams solution for all institutions',
  //   category: 'Education',
  //   features: [ 'Automated grading', 'Secure exam management', 'Customizable exam templates' ],
  //   technologies: [ 'React', 'Laravel', 'MySQL' ],
  //   metrics: [
  //     {value: '60%', label: 'Time Savings'},
  //     {value: '80%', label: 'Error Reduction'}
  //   ],
  //   image: '/projects/zebitech.jpg',
  //   url: 'https://www.zebitech.com/',
  // },
  {
    id: 'easypharmacy',
    name: 'EasyPharmacy',
    description: 'Track sales, manage inventory, and order medical supplies directly from verified suppliers',
    category: 'Healthcare',
    features: [ 'Inventory tracking', 'Sales reporting', 'Supplier management' ],
    technologies: [ 'VueJS', 'PHP', 'MySQL', 'Electron' ],
    metrics: [
      {value: '40%', label: 'Stock Turnover Increase'},
      {value: '25%', label: 'Order Fulfillment Speed'}
    ],
    image: '/projects/easy.webp',
    url: 'https://easypharmacysuite.web.app/',
  },
  {
    id: 'qwikserve',
    name: 'QwikServe',
    description: 'Track sales, manage inventory, and order medical supplies directly from verified suppliers',
    category: 'E-Commerce',
    features: [ 'E Marketplace', 'Rider Management' ],
    technologies: [ 'Flutter', 'Firebase', 'Google Maps'],
    metrics: [
      {value: '40%', label: 'Stock Turnover Increase'},
      {value: '25%', label: 'Order Fulfillment Speed'}
    ],
    image: '/projects/qwikserve.png',
    url: 'https://qwikserve.ng/',
  },
  {
    id: 'zerutram',
    name: 'ZeruTram',
    description: 'Waste management solution that enables governments to collect and manage waste revenue efficiently',
    category: 'Government',
    features: [ 'Revenue tracking', 'Citizen engagement', 'Optimized collection routes' ],
    technologies: [ 'React.js', 'NestJS', 'PostgreSQL', 'Flutter' ],
    metrics: [
      {value: '50%', label: 'Revenue Growth'},
      {value: '35%', label: 'Waste Collection Efficiency'}
    ],
    image: '/projects/zerutram.jpg',
    url: '#',
  },
  // {
  //   id: 'cg',
  //   name: 'Constellation Global - UK',
  //   description: 'The future is a fully connected workforce',
  //   category: 'ERP',
  //   features: [ 'Intuitive UI', 'Cross border user management' ],
  //   technologies: [ 'React', 'NestJS', 'MongoDB Atlas' ],
  //   metrics: [
  //     {value: '70%', label: 'User Retention'},
  //     {value: '50%', label: 'Delivery Time Reduction'}
  //   ],
  //   image: '/projects/cg.png',
  //   url: 'https://www.constellation-global.com/',
  // },
  // {
  //   id: 'petrite',
  //   name: 'Petrite',
  //   description: 'For pet lovers, by pet lovers - Everything your pet needs to stay healthy and happy.',
  //   category: 'E-Commerce',
  //   features: [ 'User-friendly interface', 'Secure payment gateway', 'Real-time order tracking' ],
  //   technologies: [ 'Flutter', 'Firebase', 'Algolia' ],
  //   metrics: [
  //     {value: '70%', label: 'User Retention'},
  //     {value: '50%', label: 'Delivery Time Reduction'}
  //   ],
  //   image: '/projects/petrite.png',
  //   url: 'https://www.petrite.ng/',
  // }
];

const filteredProjects = computed(() =>
    selectedCategory.value === 'All'
        ? projects
        : projects.filter(p => p.category === selectedCategory.value)
);
</script>

<template>
  <section id="projects" class="py-20 bg-gray-50">
    <div class="container mx-auto px-4">
      <h2 class="text-3xl md:text-4xl font-bold text-center mb-12">
        Our Success Stories
      </h2>

      <!-- Project Filters -->
      <div class="flex flex-wrap justify-center gap-4 mb-12">
        <div v-for="category in categories"
             role="button"
             :key="category"
             @click="selectedCategory = category;"
             class="px-6 py-2 rounded-full transition-colors"
             :class="selectedCategory === category ?
                  'bg-primary text-white' :
                  'bg-white text-dark hover:bg-primary/10'">
          {{ category }}
        </div>
      </div>

      <!-- Projects Grid -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <div v-for="(project, index) in filteredProjects"
             :key="project.id"
             data-aos="fade-up"
             :data-aos-delay="index * 100"
             class="group bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-shadow">
          <div class="relative overflow-hidden">
            <img :src="project.image"
                 :alt="project.name"
                 class="w-full h-48 object-cover transform group-hover:scale-105 group-hover:backdrop-blur transition-transform"/>
            <div
                class="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 group-hover:backdrop-blur-md transition-all flex items-center justify-center">
<!--              <NuxtLink :to="`/case-study/${project.id}`"-->
              <NuxtLink :to="project.url" :disabled="project.url === '#'" target="_blank"
                        :class="{'': project.url === '#'}"
                        class="text-white border-2 border-white px-6 py-2 rounded-full hover:bg-white hover:text-primary transition-colors">
                {{project.url === '#'? 'Redacted' : 'Visit'}}
              </NuxtLink>
            </div>
          </div>
          <div class="p-6">
            <h3 class="text-xl font-semibold mb-3">{{ project.name }}</h3>
            <p class="text-dark/70 mb-4">{{ project.description }}</p>
            <div class="flex flex-wrap gap-2">
              <span v-for="tech in project.technologies"
                    :key="tech"
                    class="text-xs bg-primary/10 text-primary px-3 py-1 rounded-full">
                {{ tech }}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>