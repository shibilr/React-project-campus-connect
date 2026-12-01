import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Header from '../components/Header'
import Footer from '../components/Footer'
import { FaGraduationCap } from 'react-icons/fa'
import API from '../services/api'

function Login() {
    const navigate = useNavigate()
    // State for storing form values
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    // Handle Login
    const handleLogin = async (event) => {
        event.preventDefault()
        try {
            // Check student details
            const response = await API.get(
                `/students?email=${encodeURIComponent(email)}&password=${encodeURIComponent(password)}`
            )

            if (response.data.length > 0) {
                const student = response.data[0]
                // Store current student information
                const { password, ...safeStudent } = student
                localStorage.setItem(
                    'currentStudent',
                    JSON.stringify(safeStudent)
                )
                alert("Login Successful!")
                navigate('/dashboard')
            }
            else {
                alert("Invalid Email or Password!")
            }
        }
        catch (error) {
            console.log(error)
            alert("Something went wrong!")
        }
    }
    return (
        <>
            <Header />
            <section className="min-h-screen bg-blue-50 flex items-center justify-center px-5 py-12">
                <div className="bg-white w-full max-w-md p-8 rounded-2xl shadow-lg">
                    {/* Logo */}
                    <div className="text-center mb-6">
                        <FaGraduationCap className="text-5xl text-blue-600 mx-auto mb-3" />
                        <h1 className="text-3xl font-bold text-gray-800">Welcome Back!</h1>
                        <p className="text-gray-500 mt-2">Login to your Campus Connect account</p>
                    </div>
                    {/* Login Form */}
                    <form onSubmit={handleLogin}>
                        {/* Email */}
                        <div className="mb-5">
                            <label className="block mb-2 font-semibold">Email Address</label>
                            <input type="email" placeholder="Enter your email" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full border border-gray-300 rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500" required />
                        </div>
                        {/* Password */}
                        <div className="mb-5">
                            <label className="block mb-2 font-semibold">Password</label>
                            <input type="password" placeholder="Enter your password" value={password} onChange={(e) => setPassword(e.target.value)} className="w-full border border-gray-300 rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500" required />
                        </div>

                        {/* Login Button */}
                        <button type="submit" className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700">
                            Login
                        </button>
                    </form>

                    {/* Register Link */}
                    <p className="text-center mt-6 text-gray-600"> Don't have an account?
                        <Link to="/register" className="text-blue-600 font-semibold ml-2"> Register </Link></p>
                </div>
            </section>
            <Footer />
        </>
    )
}

export default Login
