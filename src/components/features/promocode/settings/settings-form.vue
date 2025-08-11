<script setup lang="ts">
import { DatePicker, UiButton, UiCheckbox, UiInput, RadioGroup } from '@/components/ui'
import { step2Schema } from '@/schemas/promocode/step2.schema'
import { useFormStore } from '@/stores/promocode-form'
import { useField, useForm } from 'vee-validate'
import { useToast } from 'vue-toastification'

const formStore = useFormStore()
const toast = useToast()

const { validate } = useForm({
  validationSchema: step2Schema,
  initialValues: formStore.step2
})

const { value: startDate } = useField<typeof formStore.step2.startDate>('startDate')
const { value: endDate } = useField<typeof formStore.step2.endDate>('endDate')
const { value: isEndlessly } = useField<typeof formStore.step2.isEndlessly>('isEndlessly')
const { value: limit } = useField<typeof formStore.step2.limit>('limit')
const { value: receivingType } = useField<typeof formStore.step2.receivingType>('receivingType')

const back = () => {
  formStore.currentStep = 1
}

const create = async () => {
  const { valid } = await validate()

  if (!valid) {
    toast.error('Неверно заполнены поля')
    return
  }

  formStore.setStep2Data({
    startDate: startDate.value,
    endDate: endDate.value,
    isEndlessly: isEndlessly.value,
    limit: limit.value,
    receivingType: receivingType.value
  })
  formStore.currentStep = 2
  toast.success('Промокод создан')
}
</script>

<template>
  <form class="flex flex-col gap-4">
    <h2 class="text-1 text-sm font-semibold">Срок действия промокода <b class="text-red-500">*</b></h2>
    <div class="grid grid-cols-2 gap-5">
      <DatePicker v-model="startDate" name="startDate" label="Дата начала" />
      <DatePicker v-model="endDate" name="endDate" label="Дата конца" :is-disabled="isEndlessly" />
    </div>
    <UiCheckbox v-model="isEndlessly" name="isEndlessly" label="Без даты конца" />
    <div class="shrink-0 bg-secondary h-px w-full"></div>
    <UiInput v-model="limit" label="Введите лимит активаций (шт.)" placeholder="1000" name="limit" type="number" :is-required="true" />
    <RadioGroup v-model="receivingType" label="Настроить получение промокода" name="receivingType" :options="[
      { value: 'NO_SENDING', label: 'Создать промокод без отправки' },
      { value: 'SEND_TO_ALL', label: 'Отправить промокод всем пользователям' }
    ]" />
  </form>
  <div class="flex gap-3">
    <UiButton @click="back" class="text-sm">Назад</UiButton>
    <UiButton @click="create" class="text-sm" variant="secondary">Создать</UiButton>
  </div>
</template>

<style scoped>
</style>