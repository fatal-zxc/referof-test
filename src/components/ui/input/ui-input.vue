<script setup lang="ts">
import { useField } from 'vee-validate'
import { cn } from '@/lib/utils';
import { computed } from 'vue';

const props = withDefaults(defineProps<{
  name: string
  label: string
  type?: 'number' | 'date' | 'text'
  placeholder?: string
  isUppercase?: boolean
  isRequired?: boolean
  isPremiumPoints?: boolean
}>(), {
  type: 'text',
  isUppercase: false,
  isRequired: false,
  isPremiumPoints: false
})


const { value: fieldValue, errorMessage } = useField(() => props.name)

const uppercaseValue = computed({
  get: () => fieldValue.value,
  set: (val) => {
    fieldValue.value = props.isUppercase ? val?.toString().toUpperCase() || '' : val
  }
})
</script>

<template>
  <div class="flex flex-col gap-2">
    <label class="text-1 text-sm font-medium flex gap-0.5" :for="name">{{ label }}
      <p v-if="isRequired" class="text-red-500">*</p>
    </label>
    <div class="relative w-full">
        <input
        :id="name"
        v-model="uppercaseValue"
        :type="type"
        :placeholder="placeholder"      
        :class="cn('bg-secondary p-3 rounded-lg font-medium w-full', { 'border-red-500': errorMessage }, { 'pl-10': isPremiumPoints })"
      />
      <img v-if="isPremiumPoints" class="absolute left-3 top-3 size-6" alt="refIcon" src="/logo.svg" />
    </div>
    <span v-if="errorMessage" class="text-red-400 text-sm font-medium">
      {{ errorMessage }}
    </span>
  </div>
</template>

<style scoped>
</style>