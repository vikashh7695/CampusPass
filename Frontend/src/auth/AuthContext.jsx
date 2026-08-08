import { createContext, useContext, useState } from 'react'
import { students } from '../api/mockData'

const AuthContext = createContext(null)

const DEMO_USERS = {
  student: { role: 'student', id: 101, name: students.find(s => s.student_id === 101)?.name ?? 'Arjun Kumar' },
  warden: { role: 'warden', id: 1, name: 'Dr. Meena R' },
  manager: { role: 'manager', id: 1, name: 'Suresh Kumar' },
  security: { role: 'security', id: 1, name: 'Raja S' },
  admin: { role: 'admin', id: 1, name: 'Priya Admin' },
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)

  const loginAs = (role) => setUser(DEMO_USERS[role])
  const logout = () => setUser(null)

  return (
    <AuthContext.Provider value={{ user, loginAs, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider')
  return ctx
}
