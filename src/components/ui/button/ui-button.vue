<script setup lang="ts">
import { cn } from '@/lib/utils'

const props = withDefaults(defineProps<{
  variant?: 'primary' | 'secondary' | 'default'
  size?: 'icon' | 'default'
  class?: string
}>(), {
  variant: 'default',
  size: 'default',
  class: ''
})

const emit = defineEmits(['click'])
</script>

<template>
  <button 
    :class="cn(
      'rounded-lg bg-secondary text-[18px] font-semibold text-2 h-10 w-[228px] transition-all',
      {
        'bg-primary text-white hover:bg-blue-700' : props.variant === 'primary',
        'bg-primary-secondary text-white hover:bg-blue-900' : props.variant === 'secondary',
        'size-6' : size === 'icon'
      }, props.class)"
    @click="emit('click')">
    <slot></slot>
  </button>
</template>

<style scoped>
</style>