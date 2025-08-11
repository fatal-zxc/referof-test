<script setup lang="ts">
import { cn } from '@/lib/utils'
import { useField } from 'vee-validate';

const props = defineProps<{
  modelValue: string | number
  options: {
    value: string | number
    label: string
    disabled?: boolean
  }[]
  class?: string
  label?: string
  name: string
}>()

const emit = defineEmits(['update:modelValue'])

const { errorMessage } = useField<boolean>(props.name)

const handleChange = (value: string | number) => {
  if (!props.options.find(opt => opt.value === value)?.disabled) {
    emit('update:modelValue', value)
  }
}
</script>

<template>
  <div :class="cn('space-y-2', props.class)">
    <h3 v-if="label" class="text-sm font-semibold text-1 mb-4">
      {{ label }}
    </h3>
    
    <div class="space-y-3">
      <div
        v-for="option in options"
        :key="option.value"
        :class="
          cn(
            'relative flex items-center gap-2 transition-all cursor-pointer',
            option.disabled && 'cursor-not-allowed opacity-50'
          )
        "
        @click="!option.disabled && handleChange(option.value)"
      >
        <div
          :class="
            cn(
              'h-5 w-5 rounded-full border-2 flex items-center justify-center',
              modelValue === option.value ? 'border-primary bg-primary' : 'border-secondary',
              option.disabled && 'border-muted-foreground/50'
            )
          "
        >
          <span
            v-if="modelValue === option.value"
            class="h-[10px] w-[10px] rounded-full bg-white"
          ></span>
        </div>
        <span
          :class="cn('text-sm font-medium text-1', option.disabled && 'opacity-50')"
        >
          {{ option.label }}
        </span>
        
        <input
          type="radio"
          :name="name || 'radio-group'"
          :value="option.value"
          :checked="modelValue === option.value"
          :disabled="option.disabled"
          class="absolute opacity-0 -z-10"
          @change="handleChange(option.value)"
        >
      </div>
    </div>
    <span v-if="errorMessage" class="text-red-400 text-sm font-medium">
      {{ errorMessage }}
    </span>
  </div>
</template>