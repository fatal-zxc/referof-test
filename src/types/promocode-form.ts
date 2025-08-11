export interface Step1Values {
  title: string
  heading: string
  description?: string
  count: number
}

export interface Step2Values {
  startDate: Date
  endDate: Date | null
  isEndlessly: boolean
  limit: number
  receivingType: 'NO_SENDING' | 'SEND_TO_ALL'
}

export interface PromocodeFormValues extends Step1Values, Step2Values {}