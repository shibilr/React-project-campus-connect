import React from 'react'
import { Link, NavLink } from 'react-router-dom'
import {FaGraduationCap,FaThLarge,FaBookOpen,FaClipboardList,FaCalendarAlt,FaBullhorn,FaUsers,FaUserCircle,FaBell,FaPhone,FaTimes} from 'react-icons/fa'

function Sidebar({ isOpen, onClose }) {

    const menuItems = [
        {name: 'Dashboard',path: '/dashboard',icon: <FaThLarge />,end: true},
        {name: 'My Courses',path: '/dashboard/courses',icon: <FaBookOpen />},
        {name: 'Assignments',path: '/dashboard/assignments',icon: <FaClipboardList />},
        {name: 'Events',path: '/dashboard/events',icon: <FaCalendarAlt />},
        {name: 'Announcements',path: '/dashboard/announcements',icon: <FaBullhorn />},
        {name: 'My Profile',path: '/dashboard/profile',icon: <FaUserCircle />},
        {name: 'Community',path: '/dashboard/community',icon: <FaUsers />},
        {name: 'Notifications',path: '/dashboard/notifications',icon: <FaBell />},
        {name: 'Contact',path: '/contact',icon: <FaPhone />}
    ]

    return (
        <>
            {/* Mobile Overlay */}
            {isOpen && (
                <div onClick={onClose} className="fixed inset-0 z-40 bg-black/50 md:hidden"/>
            )}

            {/* Sidebar Container */}
            <aside className={`fixed inset-y-0 left-0 z-50 flex h-screen w-72 shrink-0 flex-col overflow-y-auto bg-slate-900 px-5 py-6 text-white shadow-xl transform transition-transform duration-300 ease-in-out
                    ${isOpen ? 'translate-x-0' : '-translate-x-full'}
                    md:sticky md:top-0 md:z-30
                    md:h-screen md:w-64
                    md:translate-x-0 md:shadow-none`}>

                {/* Logo and Close Button */}
                <div className="mb-8 flex items-center justify-between">
                    <Link to="/" onClick={onClose} className="flex items-center gap-3">
                        <div className="rounded-xl bg-blue-600 p-3">
                            <FaGraduationCap size={25} />
                        </div>
                        <div>
                            <h2 className="text-xl font-bold">Campus Connect</h2>
                            <p className="text-xs text-slate-400">Student Portal</p>
                        </div>
                    </Link>

                    {/* Mobile Close Button */}
                    <button onClick={onClose} className="rounded-lg p-2 text-white hover:bg-slate-700 md:hidden" aria-label="Close sidebar">
                        <FaTimes size={22} />
                    </button>
                </div>

                {/* Navigation */}
                <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-400">Main Menu</p>
                <nav className="flex flex-1 flex-col gap-2">
                    {menuItems.map((item) => (
                        <NavLink key={item.name} to={item.path} end={item.end} onClick={onClose} className={({ isActive }) =>
                                `flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium transition duration-200
                                ${
                                    isActive
                                        ? 'bg-blue-600 text-white'
                                        : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                                }`}>
                            <span className="text-lg">{item.icon}</span>
                            <span>{item.name}</span>
                        </NavLink>
                    ))}
                </nav>

                {/* Footer */}
                <div className="mt-8 border-t border-slate-700 pt-5">
                    <p className="text-center text-xs text-slate-400">© 2026 Campus Connect</p>
                </div>
            </aside>
        </>
    )
}

export default Sidebar