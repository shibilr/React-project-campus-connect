import React from 'react'
import {FaUserCircle,FaSignOutAlt,FaBars} from 'react-icons/fa'
import { Link, useNavigate } from 'react-router-dom'
function Navbar({ student, onMenuClick }) {
    const navigate = useNavigate()
    // Logout
    const handleLogout = () => {
        localStorage.removeItem('currentStudent')
        navigate('/login')
    }
    return (

        <nav className="sticky top-0 z-30 flex w-full items-center justify-between gap-3 border-b border-slate-200 bg-white px-3 py-3 shadow-sm sm:px-5 md:px-6 md:py-4">
            {/* Left Section */}
            <div className="flex min-w-0 items-center gap-3">

                {/* Mobile Menu Button */}
                <button onClick={onMenuClick} className="shrink-0 rounded-lg bg-blue-50 p-3 text-blue-700 transition hover:bg-blue-100 md:hidden" aria-label="Open sidebar">
                    <FaBars size={20} />
                </button>

                {/* Dashboard Heading */}
                <div className="min-w-0">
                    <h2 className="truncate text-base font-bold text-slate-800 sm:text-lg md:text-xl">Student Dashboard</h2>
                    <p className="text-sm text-slate-500 sm:block">Welcome to Campus Connect</p>
                </div>
            </div>

            {/* Right Section */}
            <div className="flex shrink-0 items-center gap-2 sm:gap-4">

                {/* Student Information */}
                <div className="text-right sm:block">
                    <h3 className="text-sm font-semibold text-slate-800">{student?.studentName || 'Student'}</h3>
                    <p className="max-w-40 truncate text-xs text-slate-500">{student?.email || ''}</p>
                </div>

                {/* Profile Picture */}
                <div className="h-10 w-10 shrink-0 overflow-hidden rounded-full border-2 border-blue-100 sm:h-11 sm:w-11">
                    {student?.profileImage ? (
                    <Link to={'profile'}><img src={student.profileImage} alt="Student Profile" className="h-full w-full object-cover"/></Link>
                    ) : (
                        <div className="flex h-full w-full items-center justify-center bg-slate-100 text-slate-500">
                            <Link to={'profile'}><FaUserCircle size={32} /></Link>
                        </div>
                    )}
                </div>

                {/* Logout Button */}
                <button onClick={handleLogout} className="flex shrink-0 items-center gap-2 rounded-lg bg-red-50 px-2 py-2 text-sm font-semibold text-red-600 transition hover:bg-red-100 sm:px-4" title="Logout">
                    <FaSignOutAlt /><span className="hidden sm:inline">Logout</span>
                </button>
            </div>
        </nav>
    )
}

export default Navbar