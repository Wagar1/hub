export type Role = 'moderator' | 'employee'

export type MockUser = {
  id: string
  displayName: string
  department: string
  jobTitle: string
  email: string
  role: Role
}
