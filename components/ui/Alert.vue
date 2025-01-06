<template>
  <div :class="[
    'rounded-lg p-4 mb-4',
    variantClasses[variant]
  ]" role="alert">
    <div class="flex items-center">
      <component :is="icon" class="w-5 h-5 mr-3" />
      <div>
        <h3 v-if="title" class="font-semibold mb-1">{{ title }}</h3>
        <p><slot /></p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">

import { LucideBadgeInfo, LucideCheckCircle, LucideTriangleAlert, LucideXCircle } from "#components";

interface Props {
  variant?: 'success' | 'error' | 'warning' | 'info';
  title?: string;
}

const props = withDefaults(defineProps<Props>(), {
  variant: 'info'
});

const variantClasses = {
  success: 'bg-green-50 text-green-800',
  error: 'bg-red-50 text-red-800',
  warning: 'bg-yellow-50 text-yellow-800',
  info: 'bg-blue-50 text-blue-800'
};

const icon = computed(() => ({
  success: LucideCheckCircle,
  error: LucideXCircle,
  warning: LucideTriangleAlert,
  info: LucideBadgeInfo
}[props.variant]));
</script>