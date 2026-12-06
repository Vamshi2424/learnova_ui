import { Navigate, Route, Routes } from 'react-router-dom'
import AppLayout from './components/AppLayout'
import ProtectedRoute from './components/ProtectedRoute'
import { useAuth } from './context/AuthContext'
import Landing from './pages/Landing'
import Login from './pages/Login'
import Register from './pages/Register'
import StudentDashboard from './pages/StudentDashboard'
import Courses from './pages/Courses'
import CourseDetails from './pages/CourseDetails'
import Quiz from './pages/Quiz'
import Assignments from './pages/Assignments'
import Assignment from './pages/Assignment'
import Results from './pages/Results'
import Profile from './pages/Profile'
import Notifications from './pages/Notifications'
import AiAssistantPage from './pages/AiAssistantPage'
import TeacherDashboard from './pages/TeacherDashboard'
import TeacherCourseEditor from './pages/TeacherCourseEditor'
import TeacherSubmissions from './pages/TeacherSubmissions'
import TeacherPerformance from './pages/TeacherPerformance'
import AdminDashboard from './pages/AdminDashboard'
import AdminCourses from './pages/AdminCourses'
import AdminUsers from './pages/AdminUsers'
import AdminEnrollments from './pages/AdminEnrollments'
import AdminAnnouncements from './pages/AdminAnnouncements'

function HomeRedirect() {
  const { user, loading } = useAuth()
  if (loading) return <div className="page-loader"><span className="spinner" /> Loading Learnova…</div>
  return <Navigate to={user ? (user.role === 'admin' ? '/admin/dashboard' : `/${user.role}/dashboard`) : '/login'} replace />
}

export default function App() {
  return <Routes>
    <Route path="/" element={<Landing />} />
    <Route path="/welcome" element={<Landing />} />
    <Route path="/login" element={<Login />} />
    <Route path="/register" element={<Register />} />
    <Route element={<ProtectedRoute />}>
      <Route element={<AppLayout />}>
        <Route path="/dashboard" element={<HomeRedirect />} />
        <Route path="/courses" element={<Courses />} />
        <Route path="/courses/:courseId" element={<CourseDetails />} />
        <Route path="/quiz/:quizId" element={<Quiz />} />
        <Route path="/assignment/:assignmentId" element={<Assignment />} />
        <Route path="/assistant" element={<AiAssistantPage />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/notifications" element={<Notifications />} />
      </Route>
    </Route>
    <Route element={<ProtectedRoute roles={['student']} />}>
      <Route element={<AppLayout />}>
        <Route path="/student/dashboard" element={<StudentDashboard />} />
        <Route path="/student/assignments" element={<Assignments />} />
        <Route path="/student/results" element={<Results />} />
        <Route path="/student/assistant" element={<AiAssistantPage />} />
      </Route>
    </Route>
    <Route element={<ProtectedRoute roles={['teacher']} />}>
      <Route element={<AppLayout />}>
        <Route path="/teacher/dashboard" element={<TeacherDashboard />} />
        <Route path="/teacher/courses/:courseId/edit" element={<TeacherCourseEditor />} />
        <Route path="/teacher/submissions" element={<TeacherSubmissions />} />
        <Route path="/teacher/performance" element={<TeacherPerformance />} />
      </Route>
    </Route>
    <Route element={<ProtectedRoute roles={['admin']} />}>
      <Route element={<AppLayout />}>
        <Route path="/admin/dashboard" element={<AdminDashboard />} />
        <Route path="/admin/courses" element={<AdminCourses />} />
        <Route path="/admin/users" element={<AdminUsers />} />
        <Route path="/admin/enrollments" element={<AdminEnrollments />} />
        <Route path="/admin/announcements" element={<AdminAnnouncements />} />
      </Route>
    </Route>
    <Route path="*" element={<HomeRedirect />} />
  </Routes>
}
