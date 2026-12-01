import React from 'react'
import { Link } from 'react-router-dom'
import { FaGraduationCap } from 'react-icons/fa'

function Header() {
    return (
        <div className="bg-white shadow-md">
            <nav className="mx-auto px-6 py-4 flex items-center justify-between">

                {/* Logo */}
                <Link to="/" className="flex items-center gap-2">
                    <FaGraduationCap className="text-3xl text-blue-600" />
                    <h1 className="text-2xl font-bold text-blue-700">Campus Connect</h1>
                </Link>

                {/* Navigation Links */}
                <div className="hidden md:flex items-center gap-8 font-bold">
                    <Link to="/" className="text-gray-700 hover:text-blue-600">Home</Link>
                    <Link to="/contact" className="text-gray-700 hover:text-blue-600">Contact</Link>
                    <Link to="/dashboard" className="text-gray-700 hover:text-blue-600">Dashboard</Link>
                </div>

                {/* Buttons */}
                <div className="flex items-center gap-3">
                    <Link to="/login" className="text-blue-600 font-semibold">Login</Link>
                    <Link to="/register" className="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700">Register</Link>
                </div>
            </nav>
        </div>
    )
}

export default Header