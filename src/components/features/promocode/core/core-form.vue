<script setup lang="ts">
import { UiButton, UiInput, UiTextarea } from '@/components/ui'
import { step1Schema } from '@/schemas/promocode/step1.schema'
import { useFormStore } from '@/stores/promocode-form'
import { useToast } from 'vue-toastification'
import { useField, useForm } from 'vee-validate'

const formStore = useFormStore()
const toast = useToast()

const { validate } = useForm({
  validationSchema: step1Schema,
  initialValues: formStore.step1
})

const { value: title } = useField<string>('title')
const { value: heading } = useField<string>('heading')
const { value: description } = useField<string>('description')
const { value: count } = useField<number>('count')

const next = async () => {
  const { valid } = await validate()
  if (!valid) {
    toast.error('Неверно заполнены поля')
    return
  }

  formStore.setStep1Data({
    title: title.value,
    heading: heading.value,
    description: description.value,
    count: count.value
  })
  formStore.currentStep = 2
}

const emit = defineEmits(['close'])
</script>

<template>
  <form class="flex flex-col gap-4">
    <UiInput v-model="title" label="Название промокода" placeholder="Введи название" name="title" type="text" :is-uppercase="true" :is-required="true" />
    <UiInput v-model="heading" label="Заголовок" placeholder="Введи заголовок" name="heading" type="text" :is-required="true" />
    <UiTextarea v-model="description" label="Сопроводительный текст" placeholder="Например: «Ты попал в число счастливчиков! Дарим 300 баллов»" name="description" />
    <UiInput v-model="count" label="Укажи количество баллов" placeholder="100" name="count" type="number" :is-required="true" :is-premium-points="true" />
  </form>
  <div class="flex gap-3">
    <UiButton @click="emit('close')" class="text-sm">Отмена</UiButton>
    <UiButton @click="next()" class="text-sm" variant="secondary">Далее</UiButton>
  </div>
</template>

<style scoped>
</style>