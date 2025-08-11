<script setup lang="ts">
import { cn } from '@/lib/utils'
import { useField } from 'vee-validate';

const props = withDefaults(defineProps<{
  name: string
  label: string
  class?: string
  defaultValue?: boolean
}>(), {
  defaultValue: false
})

const { value: checked } = useField<boolean>(props.name)
</script>

<template>
  <div :class="cn('flex gap-2', props.class)">
    <input class="size-5 border border-icon-4 rounded-[4px] data-[state=checked]:bg-primary" :id="name" v-model="checked" type="checkbox"/>
    <label class="text-1 font-medium text-sm" :for="name">{{ label }}</label>
  </div>
</template>

<style scoped>
</style>