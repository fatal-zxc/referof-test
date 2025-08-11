import * as yup from 'yup'
import { configure } from 'vee-validate'

yup.setLocale({
  mixed: {
    required: 'Обязательное поле'
  },
  string: {
    min: 'в этом поле должно быть не менее ${min} символов',
    max: 'в этом поле должно быть не более ${max} символов'
  },
  number: {
    positive: 'должен быть положительным'
  }
})

configure({
  validateOnBlur: true,
  validateOnChange: false,
  validateOnInput: false,
})

export { yup }