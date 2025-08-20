export interface Institution {
  _id?: string
  name: string
  address?: string
  ownerUserId?: string | null
  createdAt?: Date
  updatedAt?: Date
}

export default Institution
