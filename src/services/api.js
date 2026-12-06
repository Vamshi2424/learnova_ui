import axios from 'axios'

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || '/api',
  headers: { 'Content-Type': 'application/json' }
})

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('lms_token')
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('lms_token')
      localStorage.removeItem('lms_user')
      if (window.location.pathname !== '/login') window.location.href = '/login'
    }
    return Promise.reject(error)
  }
)

export const authApi = {
  login: (payload) => api.post('/auth/login', payload),
  register: (payload) => api.post('/auth/register', payload),
  logout: () => api.post('/auth/logout'),
  me: () => api.get('/auth/me')
}

export const courseApi = {
  list: (params) => api.get('/courses', { params }),
  get: (id) => api.get(`/courses/${id}`),
  enrolled: () => api.get('/student/courses'),
  enroll: (id) => api.post(`/courses/${id}/enroll`),
  create: (payload) => api.post('/courses', payload),
  update: (id, payload) => api.put(`/courses/${id}`, payload),
  archive: (id) => api.delete(`/courses/${id}`),
  addLesson: (payload) => api.post('/lessons', payload),
  completeLesson: (id) => api.post(`/lessons/${id}/complete`),
  addMaterial: (payload) => api.post('/materials', payload)
}

export const dashboardApi = {
  student: () => api.get('/student/dashboard'),
  teacher: () => api.get('/teacher/dashboard'),
  admin: () => api.get('/admin/dashboard'),
  progress: () => api.get('/student/progress'),
  attendance: () => api.get('/student/attendance'),
  performance: () => api.get('/teacher/performance')
}

export const assessmentApi = {
  getQuiz: (id) => api.get(`/quizzes/${id}`),
  submitQuiz: (id, payload) => api.post(`/quizzes/${id}/submit`, payload),
  createQuiz: (payload) => api.post('/quizzes', payload),
  addQuestion: (id, payload) => api.post(`/quizzes/${id}/questions`, payload),
  listAssignments: () => api.get('/assignments'),
  createAssignment: (payload) => api.post('/assignments', payload),
  submitAssignment: (id, payload) => api.post(`/assignments/${id}/submit`, payload),
  results: () => api.get('/student/results'),
  submissions: () => api.get('/teacher/submissions'),
  gradeSubmission: (id, payload) => api.patch(`/submissions/${id}/grade`, payload)
}

export const notificationApi = {
  list: () => api.get('/notifications'),
  markRead: (id) => api.patch(`/notifications/${id}/read`),
  announcements: () => api.get('/announcements')
}

export const adminApi = {
  users: () => api.get('/users'),
  updateUserStatus: (id, payload) => api.patch(`/users/${id}/status`, payload),
  courses: () => api.get('/admin/courses'),
  updateCourseStatus: (id, payload) => api.patch(`/admin/courses/${id}/status`, payload),
  enrollments: () => api.get('/admin/enrollments'),
  createAnnouncement: (payload) => api.post('/admin/announcements', payload)
}

export const aiApi = {
  status: () => api.get('/ai/status'),
  ask: (payload) => api.post('/ai/ask', payload),
  practice: (payload) => api.post('/ai/practice', payload)
}

export default api
