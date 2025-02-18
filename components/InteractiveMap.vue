<template>
  <section id="contact" class="py-20 bg-gray-50">
    <div class="container mx-auto px-4">
      <h2 class="text-3xl font-bold mb-6">Come Visit Our Office</h2>

      <div class="h-[35rem] rounded-xl overflow-hidden shadow-xl">
        <div ref="mapContainer" class="w-full h-full"
             data-aos="fade-up" :data-aos-delay="100">
          <iframe
              class="w-full h-[35rem] outline-4 outline-gray-500 hover:outline-primary"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3962.9359940714776!2d8.795121376059251!3d6.6548556933399565!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x105b9537a7e92507%3A0x175b6226e859284a!2sEASECORE%20LIMITED!5e0!3m2!1sen!2sng!4v1739884275073!5m2!1sen!2sng"
              allowfullscreen loading="lazy"
              referrerpolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>
      </div>
      <div class="flex flex-col md:flex-row md:justify-center m-8 gap-8">
        <nuxt-link to="tel:+2348123719114" class="text-sm flex items-center gap-2 bg-primary/5 outline outline-primary/15 rounded-full py-2 px-4 text-primary cursor-pointer select-none w-fit">
          <LucidePhone class="w-4 h-4 text-primary"/>
          <span>+234 8123 719 114</span>
        </nuxt-link>
        <nuxt-link to="mailto:yo@easecore.online" class="text-sm flex items-center gap-2 bg-primary/5 outline outline-primary/15 rounded-full py-2 px-4 text-primary cursor-pointer select-none w-fit">
          <LucideMail class="w-4 h-4 text-primary"/>
          <span>yo@easecore.online</span>
        </nuxt-link>
        <p class="text-sm flex items-center gap-2 bg-primary/5 outline outline-primary/15 rounded-full py-2 px-4 text-primary cursor-pointer select-none w-fit">
          <LucideMapPin class="w-4 h-4 text-primary"/>
          <span>EBLABOR CLOSE IBADAN STREET IGOLI OGOJA CROSS RIVER, NIGERIA</span>
        </p>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { LucideMail, LucideMapPin, LucidePhone } from 'lucide-vue-next'
import mapboxgl from 'mapbox-gl';

const mapContainer = ref<HTMLElement | null>(null);

onMounted(() => {
  if (mapContainer.value) {
    mapboxgl.accessToken = 'your-mapbox-token';
    const map = new mapboxgl.Map({
      container: mapContainer.value,
      style: 'mapbox://styles/mapbox/light-v10',
      center: [ -73.935242, 40.730610 ], // Example coordinates
      zoom: 13
    });

    new mapboxgl.Marker()
        .setLngLat([ -73.935242, 40.730610 ])
        .addTo(map);
  }
});
</script>