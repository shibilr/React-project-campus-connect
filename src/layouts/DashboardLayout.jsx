import React, { useState } from 'react'
import { Outlet, Navigate } from 'react-router-dom'
import Sidebar from '../components/Sidebar'
import Navbar from '../components/Navbar'

function DashboardLayout() {
    // Get logged-in student information
    const [student, setStudent] = useState(() => {
        try {
            const savedStudent = localStorage.getItem('currentStudent')
            return savedStudent ? JSON.parse(savedStudent) : null
        } catch (error) {
            console.error('Unable to read student data:', error)
            return null
        }
    })

    // Mobile sidebar state
    const [isSidebarOpen, setIsSidebarOpen] = useState(false)

    // Update student information
    const handleStudentUpdate = (updatedStudent) => {

        setStudent(updatedStudent)

        localStorage.setItem(
            'currentStudent',
            JSON.stringify(updatedStudent)
        )
    }

    // Redirect if student is not logged in
    if (!student) {
        return <Navigate to="/login" replace />
    }

    return (

        <div className="flex min-h-screen bg-slate-50">
            {/* Sidebar */}
            <Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />
            {/* Main Dashboard Area */}
            <div className="flex min-w-0 flex-1 flex-col">
                {/* Navbar */}
                <Navbar student={student} onMenuClick={() => setIsSidebarOpen(true)} />
                {/* Dashboard Content */}
                <main className="min-w-0 flex-1 p-3 sm:p-5 md:p-8">
                    <Outlet
                        context={{
                            student,
                            setStudent: handleStudentUpdate
                        }}/>
                </main>
            </div>
        </div>
    )
}

export default DashboardLayout