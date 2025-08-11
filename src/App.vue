<script setup lang="ts">
import { ref } from 'vue'
import { UiButton } from './components/ui'
import PromocodeForm from './components/features/promocode/promocode-form.vue'
import { cn } from './lib/utils'
// import { Toaster } from 'vue-sonner'

const isFormOpen = ref(false)

const openForm = () => {
  isFormOpen.value = true
}

const closeForm = () => {
  isFormOpen.value = false
}
</script>

<template>
  <main :class="cn('w-full h-full min-h-screen min-w-screen flex justify-center items-center', {'bg-muted-background': isFormOpen === true})">
    <UiButton v-if="!isFormOpen" @click="openForm()" variant="primary">Создать промокод</UiButton>
    <PromocodeForm :is-open="isFormOpen" @close="closeForm()" />
  </main>
</template>

<style scoped>
</style>
