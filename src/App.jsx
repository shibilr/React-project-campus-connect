import React from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import Login from './pages/Login'
import Register from './pages/Register'
import DashboardLayout from './layouts/DashboardLayout'
import Dashboard from './pages/Dashboard'
import Courses from './pages/Courses'
import Assignments from './pages/Assignments'
import Events from './pages/Events'
import Announcements from './pages/Announcements'
import Profile from './pages/Profile'
import Community from './pages/Community'
import Contact from './pages/Contact'
import Notifications from './pages/Notifications'


function App() {
  

  return (
    <>
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/login' element={<Login/>}/>
        <Route path='/register' element={<Register/>}/>
        <Route path='/contact' element={<Contact/>}/>
        <Route path="/dashboard" element={<DashboardLayout />}>
                {/* Dashboard Child Route */}
                <Route index element={<Dashboard />}/>
                <Route path="courses" element={<Courses />} />
                <Route path="assignments" element={<Assignments />} />
                <Route path="events" element={<Events />} />
                <Route path="announcements" element={<Announcements />} />
                <Route path="profile" element={<Profile />} />
                <Route path="community" element={<Community />} />
                <Route path="notifications" element={<Notifications />} />
        </Route>
        <Route path='*' element={<Navigate to='/' replace/>}/>
      </Routes>
    </>
  )
}

export default App
