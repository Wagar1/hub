import type { MockUser } from './types'

// Only Vugar Eyvazov is a moderator (can create Sessions); the rest are employees
// who can view sessions and subscribe as participants. See ralph/session-hub/session_participation/PRD.md.
export const MOCK_USERS: MockUser[] = [
  {
    id: 'u1',
    displayName: 'Vugar Eyvazov',
    department: 'Digital Product Development',
    jobTitle: 'Backend Engineer',
    email: 'vugar.eyvazov@socar.example',
    role: 'moderator',
  },
  {
    id: 'u2',
    displayName: 'Firuz Musayev',
    department: 'Digital Product Development',
    jobTitle: 'Business Analyst',
    email: 'firuz.musayev@socar.example',
    role: 'employee',
  },
  {
    id: 'u3',
    displayName: 'Nariman Nehmedov',
    department: 'Digital Product Development',
    jobTitle: 'Senior Backend Engineer',
    email: 'nariman.nehmedov@socar.example',
    role: 'employee',
  },
  {
    id: 'u4',
    displayName: 'Farman Farmanov',
    department: 'Digital Product Development',
    jobTitle: 'Department Head',
    email: 'farman.farmanov@socar.example',
    role: 'employee',
  },
]

export function findMockUserById(id: string): MockUser | undefined {
  return MOCK_USERS.find((user) => user.id === id)
}
