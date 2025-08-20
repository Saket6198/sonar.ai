export interface User {
  _id?: string
  email: string
  name?: string
  password?: string
  role?: 'superadmin' | 'institution_admin' | 'admin' | 'user'
  institutionId?: string | null
  createdAt?: Date
  updatedAt?: Date
}
