import { defineStore } from 'pinia'
import type { PromocodeFormValues, Step1Values, Step2Values } from '@/types/promocode-form'

export const useFormStore = defineStore('form', {
  state: () => ({
    step1: {} as Step1Values,
    step2: {
      receivingType: 'NO_SENDING'
    } as Step2Values,
    currentStep: <1 | 2>1,
    isSubmitting: false
  }),
  actions: {
    setStep1Data(data: Step1Values) {
      this.step1 = data
    },
    setStep2Data(data: Step2Values) {
      this.step2 = data
    },
    async submitAllData() {
      try {
        this.isSubmitting = true
        const combinedData = { ...this.step1, ...this.step2 }
        await submitting(combinedData)
      } finally {
        this.isSubmitting = false
      }
    }
  }
})

async function submitting(data: PromocodeFormValues) {
  setTimeout(() => console.log(data), 3000)
}