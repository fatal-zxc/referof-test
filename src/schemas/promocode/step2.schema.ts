import { yup } from "@/plugins/validation";

export const step2Schema = yup.object({
  startDate: yup.date().required(),
  endDate: yup.date().nullable().when('isEndlessly', {
    is: false,
    then: (schema) => schema.required().min(yup.ref('startDate'), 'Дата окончания не может быть раньше даты начала')
  }),
  isEndlessly: yup.boolean().required(),
  limit: yup.number().typeError('Поле должно содержать корректное значение').required().positive(),
  receivingType: yup.string().required().oneOf<'NO_SENDING' | 'SEND_TO_ALL'>(['NO_SENDING', 'SEND_TO_ALL'])
})
