import { act, renderHook } from '@testing-library/react'
import { beforeEach, describe, expect, it } from 'vitest'
import type { ReactNode } from 'react'
import { AuthProvider, useAuth } from './AuthContext'
import { MOCK_USERS } from './mockUsers'

function wrapper({ children }: { children: ReactNode }) {
  return <AuthProvider>{children}</AuthProvider>
}

beforeEach(() => {
  window.localStorage.clear()
})

describe('useAuth', () => {
  it('starts signed out when nothing is stored', () => {
    const { result } = renderHook(() => useAuth(), { wrapper })
    expect(result.current.currentUser).toBeNull()
  })

  it('signs in and exposes the chosen user', () => {
    const { result } = renderHook(() => useAuth(), { wrapper })

    act(() => result.current.signIn(MOCK_USERS[0]))

    expect(result.current.currentUser).toEqual(MOCK_USERS[0])
  })

  it('persists the signed-in user to window.localStorage', () => {
    const { result } = renderHook(() => useAuth(), { wrapper })

    act(() => result.current.signIn(MOCK_USERS[1]))

    const stored = JSON.parse(window.localStorage.getItem('innovation-hub.mock-auth-user') ?? 'null')
    expect(stored).toEqual(MOCK_USERS[1])
  })

  it('restores the signed-in user from window.localStorage on mount', () => {
    window.localStorage.setItem('innovation-hub.mock-auth-user', JSON.stringify(MOCK_USERS[2]))

    const { result } = renderHook(() => useAuth(), { wrapper })

    expect(result.current.currentUser).toEqual(MOCK_USERS[2])
  })

  it('signs out and clears window.localStorage', () => {
    const { result } = renderHook(() => useAuth(), { wrapper })

    act(() => result.current.signIn(MOCK_USERS[0]))
    act(() => result.current.signOut())

    expect(result.current.currentUser).toBeNull()
    expect(window.localStorage.getItem('innovation-hub.mock-auth-user')).toBeNull()
  })
})
