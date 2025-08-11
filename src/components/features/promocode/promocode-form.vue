<script setup lang="ts">
import { UiButton, UiTabs, UiTab } from '@/components/ui'
// import { cn } from '@/lib/utils';
import { CircleX } from 'lucide-vue-next';
import CoreForm from './core/core-form.vue';
import SettingsForm from './settings/settings-form.vue';
import { useFormStore } from '@/stores/promocode-form';

defineProps<{
  isOpen: boolean
}>()

const formStore = useFormStore()

const emit = defineEmits(['close'])
</script>

<template>
  <div v-if="isOpen" class="bg-white w-lg max-h-[750px] p-6 rounded-xl flex flex-col gap-5 z-10 relative">
    <UiButton class="absolute top-3 right-3" size="icon" @click="emit('close')">
      <CircleX class="size-6 text-slate-400 bg-white" />
    </UiButton>
    <h1 class="font-semibold text-xl text-1">Создание промокода</h1>
    <UiTabs class="grid grid-cols-2">
      <UiTab :is-selected="formStore.currentStep === 1">
        <p class="py-2">Шаг 1: Основное</p>
      </UiTab>
      <UiTab :is-selected="formStore.currentStep === 2">
        <p>Шаг 2: Настройки промокода</p>
      </UiTab>
    </UiTabs>
    <CoreForm v-if="formStore.currentStep === 1" @close="emit('close')" />
    <SettingsForm v-if="formStore.currentStep === 2" />
  </div>
</template>

<style scoped>
</style>