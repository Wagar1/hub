import type { MockUser } from './types'

export const MOCK_USERS: MockUser[] = [
  {
    id: 'u1',
    displayName: 'Vugar Eyvazov',
    department: 'Digital Product Development',
    jobTitle: 'Backend Engineer',
    email: 'vugar.eyvazov@socar.example',
  },
  {
    id: 'u2',
    displayName: 'Firuz Musayev',
    department: 'Digital Product Development',
    jobTitle: 'Business Analyst',
    email: 'firuz.musayev@socar.example',
  },
  {
    id: 'u3',
    displayName: 'Nariman Nehmedov',
    department: 'Digital Product Development',
    jobTitle: 'Senior Backend Engineer',
    email: 'nariman.nehmedov@socar.example',
  },
  {
    id: 'u4',
    displayName: 'Farman Farmanov',
    department: 'Digital Product Development',
    jobTitle: 'Department Head',
    email: 'farman.farmanov@socar.example',
  },
]

export function findMockUserById(id: string): MockUser | undefined {
  return MOCK_USERS.find((user) => user.id === id)
}

export function findMockUserByDisplayName(displayName: string): MockUser | undefined {
  return MOCK_USERS.find((user) => user.displayName === displayName)
}
