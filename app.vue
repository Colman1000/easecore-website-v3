<template>
  <NuxtLayout>
    <NuxtPage :key="$route.fullPath"/>
  </NuxtLayout>
</template>

<script lang="ts" setup>

const BASEURL = 'https://easecore.online'

useSeoMeta({
  title: 'EaseCore Limited - Cutting Edge Software Solutions',
  description: 'EaseCore Limited specializes in creating cutting-edge software solutions for businesses, schools, and organizations. Our mission is to deliver innovative technology to help you succeed.',
  author: 'EaseCore Limited',
  ogTitle: 'EaseCore Limited - Cutting Edge Software Solutions',
  ogDescription: 'EaseCore Limited specializes in creating cutting-edge software solutions for businesses, schools, and organizations. Our mission is to deliver innovative technology to help you succeed.',
  ogImage: `${BASEURL}/img/cover.jpeg`,
  ogType: 'website',
  ogUrl: `${BASEURL}/`,
  twitterTitle: 'EaseCore Limited - Cutting Edge Software Solutions',
  twitterDescription: 'EaseCore Limited specializes in creating cutting-edge software solutions for businesses, schools, and organizations. Our mission is to deliver innovative technology to help you succeed.',
  twitterImage: `${BASEURL}/img/cover.jpeg`,
  twitterCard: 'summary_large_image'
})

useHead({
  title: 'EaseCore - Digital Transformation Solutions',
  meta: [
    {
      name: 'description',
      content: 'EaseCore provides enterprise-grade digital transformation solutions, software development, and IT consulting services.'
    },
    {property: 'og:title', content: 'EaseCore - Digital Transformation Solutions'},
    {property: 'og:description', content: 'Transform your business with EaseCore\'s cutting-edge digital solutions.'},
    {property: 'og:type', content: 'website'},
    {name: 'twitter:card', content: 'summary_large_image'}
  ],
  htmlAttrs: {
    lang: 'en'
  },
  link: [
    {
      rel: 'icon',
      type: 'image/png',
      href: '/favicon-16x16.png'
    },
    {
      rel: 'manifest',
      href: `${BASEURL}/manifest.json`
    },
  ]
})
</script>


