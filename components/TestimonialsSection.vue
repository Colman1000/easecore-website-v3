<script setup lang="ts">
import type { Testimonial } from '~/types';

const currentSlide = ref(0);
const testimonials: Testimonial[] = [
  {
    id: 8,
    content: 'EaseCore created the school management system we use. It transformed our entire process. From admissions to attendance tracking, they have made my work easier.',
    name: 'Adekunle Bright',
    company: 'Asheley Groups',
    rating: 3,
    image: '/testimonials/empty.jpeg'
  },
  {
    id: 5,
    content: 'EaseCore has been instrumental in our digital transformation. Their HR management software has made our employee management processes more efficient and our team more productive.',
    name: 'Melody Jacob',
    company: 'Baobab Enterprises',
    rating: 5,
    image: '/testimonials/melody-jacob.jpeg'
  },
  {
    id: 9,
    content: 'Easypharmacy suite has been a great help in our daily activities here. Highly recommend you check it out',
    name: 'Ambrose Terver',
    company: 'EPharma',
    rating: 5,
    image: '/testimonials/bruce.jpg'
  },
  {
    id: 10,
    content: 'I recommend EasyPharmacy Suite - It helps keep track Sales, Expenses, Patients and Stock',
    name: 'Wandoo Sewuese E.',
    company: 'Jetason\'s Pharmacy',
    rating: 5,
    image: '/testimonials/wandoo.jpeg'
  },
  {
    id: 1,
    content: 'EaseCore Limited transformed our digital operations with a custom CRM system. It has significantly improved our client relationship management and boosted sales. We couldn\'t be happier with the results!',
    name: 'Amina Jallow',
    company: 'MaliTech Solutions',
    rating: 4,
    image: '/testimonials/amina-jallow.png'
  },
  {
    id: 2,
    content: 'EaseCore\'s commitment to quality and their deep understanding of our needs really impressed us. The e-commerce platform they developed has revolutionized our online sales. Highly recommend them.',
    name: 'John Okeke',
    rating: 5,
    company: 'Zambezi Enterprises',
    image: '/testimonials/john-okeke.jpg'
  },
  {
    id: 3,
    content: 'EaseCore built an inventory management system for us that has been a lifesaver. It has streamlined our operations, improved stock tracking, and reduced losses. We can\'t imagine going back to our old system.',
    name: 'Terungwa Kator',
    company: 'JETASONS Pharmacy',
    rating: 5,
    image: '/testimonials/kator.jpeg'
  },
  {
    id: 4,
    content: 'EaseCore created the school management system we use. It transformed our entire process. From admissions to attendance tracking, they have made my work easier.',
    name: 'Amusu Kaambe',
    company: 'Eracare Schools',
    rating: 5,
    image: '/testimonials/amusu.jpeg'
  },
  {
    id: 6,
    content: 'Working with EaseCore was a game-changer for us. Their innovative solutions streamlined our processes, boosted efficiency, and made management smoother than ever. Highly recommended!',
    name: 'Kande Tsombu',
    company: 'Koso Enterprise',
    rating: 3,
    image: '/testimonials/empty.jpeg'
  },
  {
    id: 7,
    content: 'EaseCore transformed our school management with a seamless system that simplified everything from admissions to attendance tracking. It has made my work much easier and more efficient!',
    name: 'Mary Ishomole',
    company: 'Mole & Sons',
    rating: 3,
    image: '/testimonials/empty.jpeg'
  },
];

const middleIndex = computed(() => Math.floor(testimonials.length / 2));
const firstHalf = computed(() => testimonials.slice(0, middleIndex.value));
const secondHalf = computed(() => testimonials.slice(middleIndex.value));

const previousSlide = () => {
  currentSlide.value = currentSlide.value === 0 ? testimonials.length - 1 : currentSlide.value - 1;
};

const nextSlide = () => {
  currentSlide.value = currentSlide.value === testimonials.length - 1 ? 0 : currentSlide.value + 1;
};

const clientLogos = [
  {id: 1, name: 'TechCorp', src: '/logos/paw-print.svg'},
  {id: 2, name: 'Era Care', src: '/logos/eracare.png'},
  {id: 3, name: 'Shell', src: '/logos/shell.svg'},
  // {id: 4, name: 'Zebitech', src: '/logos/zebitech.png'},
];
</script>

<template>
  <section class="py-20 bg-white">
    <div class="container mx-auto px-4">
      <h2 class="text-3xl md:text-4xl font-bold text-center mb-12">
        Client Testimonials
      </h2>

      <!-- DESKTOP AUTO SLIDER -->
      <div class="hidden md:flex overflow-hidden relative gap-4 w-full h-96 slider-cover items-center mb-1">
        <figure
            v-for="(testimonial, index) in firstHalf"
            :key="testimonial.id"
            class="flex-shrink-0 w-80 text-left inline-block scroll-item reverse md:block group"
            :style="`--position:${index + 1}; --quantity:${firstHalf.length}`">
          <blockquote
              class="-mb-12 shadow text-md h-[16rem] px-10 pt-10 pb-16 rounded-xl relative bg-white handwrite
              group-hover:shadow-md group-hover:shadow-primary/5 group-hover:outline group-hover:outline-primary/25 transition-outline transition-duration-300">
            {{ testimonial.content }}
          </blockquote>
          <div class="author m-0 uppercase text-center text-white">
            <img
                :src="testimonial.image"
                alt="testimonial.image"
                class="relative z-1 inline-block mb-4 rounded-full h-24 w-24 group-hover:shadow-md group-hover:shadow-primary/5 group-hover:outline group-hover:outline-primary/25 transition-outline transition-duration-300"
            />
            <h5 class="text-gray-400 opacity-80 m-0 font-extrabold">
              {{ testimonial.name }}
              <span
                  class="text-gray-600 block font-normal normal-case"
              >{{ testimonial.company }}</span
              >
            </h5>
          </div>
        </figure>
      </div>
      <div class="hidden md:flex overflow-hidden relative gap-4 w-full h-96 slider-cover items-center mt-1">
        <figure
            v-for="(testimonial, index) in secondHalf"
            :key="testimonial.id"
            class="flex-shrink-0 w-80 text-left inline-block scroll-item md:block group"
            :style="`--position:${index + 1}; --quantity:${secondHalf.length}`">
          <blockquote
              class="-mb-12 shadow text-md h-[16rem] px-10 pt-10 pb-16 rounded-xl relative bg-white handwrite
              group-hover:shadow-md group-hover:shadow-primary/5 group-hover:outline group-hover:outline-primary/25 transition-outline transition-duration-300">
            {{ testimonial.content }}
          </blockquote>
          <div class="author m-0 uppercase text-center text-white">
            <img
                :src="testimonial.image"
                alt="testimonial.image"
                class="relative z-1 inline-block mb-4 rounded-full h-24 w-24 group-hover:shadow-md group-hover:shadow-primary/5 group-hover:outline group-hover:outline-primary/25 transition-outline transition-duration-300"
            />
            <h5 class="text-gray-400 opacity-80 m-0 font-extrabold">
              {{ testimonial.name }}
              <span
                  class="text-gray-600 block font-normal normal-case"
              >{{ testimonial.company }}</span
              >
            </h5>
          </div>
        </figure>
      </div>

      <!-- MOBILE SLIDER -->
      <div class="block md:hidden relative">
        <div class="overflow-hidden">
          <div class="flex transition-transform duration-300"
               :style="{ transform: `translateX(-${currentSlide * 100}%)` }">
            <div v-for="testimonial in testimonials"
                 :key="testimonial.id"
                 class="w-full flex-shrink-0 px-4">
              <div class="max-w-2xl mx-auto bg-gray-50 p-8 rounded-xl">
                <div class="flex items-center gap-4 mb-6">
                  <img :src="testimonial.image"
                       :alt="testimonial.name"
                       class="w-16 h-16 rounded-full object-cover"/>
                  <div>
                    <h3 class="font-semibold">{{ testimonial.name }}</h3>
                    <p class="text-dark/70">{{ testimonial.company }}</p>
                  </div>
                  <div class="ml-auto flex">
                    <span v-for="i in 5"
                          :key="i"
                          class="text-yellow-400">
                      ★
                    </span>
                  </div>
                </div>
                <p class="text-lg italic">{{ testimonial.content }}</p>
              </div>
            </div>
          </div>
        </div>

        <!-- Navigation Buttons -->
        <button @click="previousSlide"
                class="absolute top-1/2 -left-4 transform -translate-y-1/2 bg-white p-2 rounded-full shadow-md hover:bg-primary hover:text-white transition-colors">
          ←
        </button>
        <button @click="nextSlide"
                class="absolute top-1/2 -right-4 transform -translate-y-1/2 bg-white p-2 rounded-full shadow-md hover:bg-primary hover:text-white transition-colors">
          →
        </button>
      </div>

      <!-- Company Logos -->
      <div class="hidden md:grid mt-16 grid-cols-2 md:grid-cols-3 gap-8">
        <img v-for="(logo, index) in clientLogos"
             :key="logo.id"
             :src="logo.src"
             :alt="logo.name"
             data-aos="fade-up"
             :data-aos-delay="index * 100"
             class="h-12 object-contain grayscale opacity-50 hover:grayscale-0 hover:opacity-100 hover:scale-110 transition-all place-self-center"/>
      </div>
    </div>
  </section>
</template>

<style scoped>

.slider-cover {
  mask-image: linear-gradient(
      to right,
      transparent,
      #000 10% 90%,
      transparent
  );
}

.slider-cover:hover .scroll-item {
  animation-play-state: running;
  @media (max-width: 640px) {
    animation-play-state: running;
  }
}

.scroll-item {
  position: absolute;
  left: 100%;
  animation: autoRun 100s linear infinite;
  animation-delay: calc((100s / var(--quantity)) * (var(--position) - 1));
  animation-play-state: running;
}

.reverse {
  animation-direction: reverse;
}

.handwrite {
  font-family: "Nunito", sans-serif;
}

figure blockquote:before,
figure blockquote:after {
  font-family: "FontAwesome";
  content: "\201C";
  position: absolute;
  font-size: 50px;
  opacity: 0.3;
  font-style: normal;
}

figure blockquote:before {
  top: 2rem;
  left: 1rem;
}

figure blockquote:after {
  content: "\201D";
  right: 1rem;
  bottom: 2rem;
}

@keyframes autoRun {
  from {
    left: 100%;
  }
  to {
    left: calc(20rem * -1);
  }
}
</style>
