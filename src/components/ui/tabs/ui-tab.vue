<script setup lang="ts">
import { cn } from '@/lib/utils'

const props = withDefaults(defineProps<{
  isSelected?: boolean
  isDisabled?: boolean
  class?: string
}>(), {
  isSelected: false,
  isDisabled: false,
  class: ''
})

const emit = defineEmits(['click'])
</script>

<template>
  <button @click="emit('click')" :disabled="isDisabled" :class="cn('border-b-2 text-2 ', {'font-semibold text-primary border-primary': props.isSelected}, props.class)">
    <slot></slot>
  </button>
</template>

<style scoped>
</style>