<script setup lang="ts">
import { useField } from 'vee-validate'
import { cn } from '@/lib/utils';
import { computed } from 'vue';

const props = withDefaults(defineProps<{
  name: string
  label: string
  placeholder?: string
  isUppercase?: boolean
}>(), {
  type: 'text',
  isUppercase: false
})


const { value: fieldValue, errorMessage } = useField<string>(() => props.name)

const uppercaseValue = computed({
  get: () => fieldValue.value,
  set: (val) => {
    fieldValue.value = props.isUppercase ? val?.toString().toUpperCase() || '' : val
  }
})
</script>

<template>
  <div class="flex flex-col gap-2">
    <label class="text-1 text-sm font-medium" :for="name">{{ label }}</label>
    <textarea
      :id="name"
      v-model="uppercaseValue"
      :placeholder="placeholder"      
      :class="cn('bg-secondary p-3 rounded-lg font-medium h-24 min-h-24 max-h-28', { 'border-red-500': errorMessage })"
    ></textarea>
    <span v-if="errorMessage" class="text-red-400 text-sm font-medium">
      {{ errorMessage }}
    </span>
  </div>
</template>

<style scoped>
</style>