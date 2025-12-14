<script setup lang="ts">
interface Statistic {
  id: number;
  value: string;
  label: string;
}

interface TeamMember {
  id: number;
  name: string;
  position: string;
  description: string;
  image: string;
}

interface TechStack {
  id: number;
  name: string;
  icon: string;
}

const statistics: Statistic[] = [
  {id: 1, value: '~17', label: 'Clients Served'},
  {id: 2, value: '~90%', label: 'Client Retention'},
  {id: 3, value: '20+', label: 'Projects Completed'},
  {id: 4, value: '10+', label: 'Expert Team Members'}
];

const team: TeamMember[] = [
  {
    id: 1,
    name: 'Eblabor, John',
    position: 'CEO & Founder',
    description: 'Tech visionary with 15+ years of experience in digital transformation.',
    image: '/team/john.jpg',
  },
  {
    id: 2,
    name: 'Enger, Terseer',
    position: 'CTO',
    description: 'Expert in cloud architecture and enterprise solutions.',
    image: '/team/tc.png',
  },
  // {
  //   id: 3,
  //   name: 'Kalu, Samuel',
  //   position: 'Head of Innovation',
  //   description: 'Leading our R&D initiatives in AI and emerging technologies.',
  //   image: '/team/sam.jpg',
  // },
  {
    id: 4,
    name: 'Olobo, Maji',
    position: 'Head of Operations',
    description: 'Driving efficiency, scalability, and seamless operations.',
    image: '/team/maji.jpeg',
  },
];

const techStack: TechStack[] = [
  {id: 1, name: 'Flutter', icon: '/tech/flutter.svg'},
  {id: 2, name: 'AI', icon: '/tech/ai.svg'},
  {id: 3, name: 'Nuxt', icon: '/tech/nuxt.svg'},
  {id: 4, name: 'React', icon: '/tech/react.svg'},
  {id: 5, name: 'Node.js', icon: '/tech/nodejs.svg'},
  {id: 6, name: 'GoLang', icon: '/tech/go.svg'},
  {id: 7, name: 'AWS', icon: '/tech/aws.svg'},
  {id: 8, name: 'GCP', icon: '/tech/gcp.svg'},
  {id: 9, name: 'Firebase', icon: '/tech/firebase.svg'},
  {id: 10, name: 'Javascript', icon: '/tech/js.svg'},
  {id: 11, name: 'Nest JS', icon: '/tech/nestjs.svg'},
  {id: 12, name: 'Arduino', icon: '/tech/arduino.svg'},
];
</script>

<template>
  <section id="about" class="py-20 bg-white">
    <div class="container mx-auto px-4">
      <!-- Mission and Values -->
      <div class="max-w-3xl mx-auto text-center mb-24">
        <h2 class="text-3xl md:text-4xl font-bold mb-6">
          Transforming Ideas into Digital Reality
        </h2>
        <p class="text-lg text-dark/70">
          At EaseCore, we believe in harnessing the power of technology to drive business growth and innovation.
          Our mission is to empower organizations with cutting-edge digital solutions that create lasting impact.
        </p>
      </div>

      <!-- Key Statistics -->
      <div class="grid grid-cols-2 md:grid-cols-4 gap-8 mb-24">
        <div v-for="(stat, index) in statistics"
             :key="stat.id"
             class="text-center"
             data-aos="fade-up"
             :data-aos-delay="index * 100">
          <div class="text-4xl font-bold text-primary mb-2">
            {{ stat.value }}
          </div>
          <div class="text-dark/70">{{ stat.label }}</div>
        </div>
      </div>

      <!-- Team Highlights -->
      <div class="mb-24">
        <h3 class="text-2xl font-bold text-center mb-8">Our Leadership Team</h3>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div v-for="(member, index) in team"
               :key="member.id"
               class="text-center"
               data-aos="fade-up"
               :data-aos-delay="index* 100">
            <img :src="member.image"
                 :alt="member.name"
                 class="w-48 h-48 rounded-full mx-auto mb-4 object-cover"/>
            <h4 class="text-xl font-semibold mb-2">{{ member.name }}</h4>
            <p class="text-primary mb-2">{{ member.position }}</p>
            <p class="text-dark/70 text-sm max-w-[250px] mx-auto">{{ member.description }}</p>
          </div>
        </div>
      </div>

      <!-- Tech Stack -->
      <div>
        <h3 class="text-2xl font-bold text-center mb-8">Technologies We Excel In</h3>
        <div class="grid grid-cols-3 md:grid-cols-6 gap-8">
          <div v-for="(tech, index) in techStack"
               :key="tech.id"
               class="flex flex-col items-center"
               data-aos="fade-up"
               :data-aos-delay="(index + 1) * 20">
            <img :src="tech.icon"
                 :alt="tech.name"
                 class="w-16 h-16 mb-2 opacity-60 hover:opacity-100 transition-opacity"/>
            <span class="text-sm text-dark/70">{{ tech.name }}</span>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>