<script setup lang="ts">
import { ref, watch } from 'vue'
import { cn } from '@/lib/utils'
import VueDatePicker from '@vuepic/vue-datepicker'
import '@vuepic/vue-datepicker/dist/main.css'
import { useField } from 'vee-validate';

const props = withDefaults(defineProps<{
  modelValue: Date | null
  name: string
  label: string
  class?: string
  placeholder?: string
  isTimePicker?: boolean
  isDisabled?: boolean
}>(), {
  isTimePicker: true,
  isDisabled: false
})

const emit = defineEmits(['update:modelValue'])

const { errorMessage } = useField<boolean>(props.name)

const date = ref<Date | null>(
  typeof props.modelValue === 'string' && props.modelValue 
    ? new Date(props.modelValue) 
    : props.modelValue
)

watch(() => props.modelValue, (newVal) => {
  date.value = newVal ? new Date(newVal) : null
})

const formatDate = (date: Date) => {
  const options: Intl.DateTimeFormatOptions = {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric'
  }
  
  if (props.isTimePicker) {
    options.hour = '2-digit'
    options.minute = '2-digit'
  }

  return date.toLocaleDateString('ru-RU', options)
    .replace(/\//g, '.')
    .replace(',', '')
}
</script>

<template>
  <div class="flex flex-col gap-2">
    <p class="text-2 text-sm font-medium">{{ label }}</p>
    <VueDatePicker
      v-model="date"
      :class="cn('w-full [&_.dp\_\_input]:cursor-pointer', props.class)"
      :placeholder="placeholder || 'Выберите дату'"
      :disabled="isDisabled"
      auto-apply
      :enable-time-picker="true"
      :format="formatDate"
      locale="ru"
      :day-names="['Вс', 'Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб']"
      @update:model-value="emit('update:modelValue', $event)"
    />
    <span v-if="errorMessage" class="text-red-400 text-sm font-medium">
      {{ errorMessage }}
    </span>
  </div>
</template>

<style scoped>
</style>