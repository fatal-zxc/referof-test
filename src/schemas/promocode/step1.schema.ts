import { yup } from "@/plugins/validation";

export const step1Schema = yup.object({
  title: yup.string().required().max(30),
  heading: yup.string().required().max(120),
  description: yup.string().optional().max(250),
  count: yup.number().typeError('Поле должно содержать корректное значение').required().positive(),
})
