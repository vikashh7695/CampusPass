import { Routes, Route } from 'react-router-dom'
import Login from '../pages/Login'
import RequireAuth from '../auth/RequireAuth'
import StudentDashboard from '../pages/student/StudentDashboard'
import WardenDashboard from '../pages/warden/WardenDashboard'
import ManagerDashboard from '../pages/manager/ManagerDashboard'
import SecurityDashboard from '../pages/security/SecurityDashboard'
import AdminDashboard from '../pages/admin/AdminDashboard'

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/student" element={<RequireAuth role="student"><StudentDashboard /></RequireAuth>} />
      <Route path="/warden" element={<RequireAuth role="warden"><WardenDashboard /></RequireAuth>} />
      <Route path="/manager" element={<RequireAuth role="manager"><ManagerDashboard /></RequireAuth>} />
      <Route path="/security" element={<RequireAuth role="security"><SecurityDashboard /></RequireAuth>} />
      <Route path="/admin" element={<RequireAuth role="admin"><AdminDashboard /></RequireAuth>} />
    </Routes>
  )
}
