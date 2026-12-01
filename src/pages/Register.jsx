import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Header from '../components/Header'
import Footer from '../components/Footer'
import { FaGraduationCap } from 'react-icons/fa'
import API from '../services/api'

function Register() {
    const navigate = useNavigate()
    // State variables
    const [studentName, setStudentName] = useState('')
    const [registerNo, setRegisterNo] = useState('')
    const [email, setEmail] = useState('')
    const [phone, setPhone] = useState('')
    const [department, setDepartment] = useState('')
    const [semester, setSemester] = useState('')
    const [password, setPassword] = useState('')
    const [confirmPassword, setConfirmPassword] = useState('')

    // Handle Registration
    const handleRegister = async (event) => {
        event.preventDefault()
        // Check passwords
        if (password !== confirmPassword) {
            alert("Passwords do not match!")
            return
        }
        try {
            // Check existing email
            const response = await API.get(
                `/students?email=${encodeURIComponent(email)}`
            )
            if (response.data.length > 0) {
                alert("Email already registered!")
                return
            }

            // Student data
            const studentData = {
                studentName,
                registerNo,
                email,
                phone,
                department,
                semester,
                password
            }

            // Send data to JSON Server
            await API.post('/students', studentData)
            alert("Registration Successful!")
            navigate('/login')
        }
        catch (error) {
            console.log(error)
            alert("Registration failed!")
        }
    }
    return (
        <>
            <Header />
            <section className="bg-blue-50 min-h-screen flex justify-center items-center px-5 py-12">
                <div className="bg-white w-full max-w-2xl p-8 rounded-2xl shadow-lg">
                    {/* Heading */}
                    <div className="text-center mb-8">
                        <FaGraduationCap className="text-5xl text-blue-600 mx-auto mb-3" />
                        <h1 className="text-3xl font-bold text-gray-800">
                            Create Your Account
                        </h1>
                        <p className="text-gray-500 mt-2">
                            Join the Campus Connect community
                        </p>
                    </div>
                    {/* Registration Form */}
                    <form onSubmit={handleRegister}>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                            {/* Student Name */}
                            <div>
                                <label className="block mb-2 font-semibold">
                                    Student Name
                                </label>
                                <input
                                    type="text"
                                    placeholder="Enter your name"
                                    value={studentName}
                                    onChange={(e) => setStudentName(e.target.value)}
                                    className="w-full border p-3 rounded-lg"
                                    required />
                            </div>
                            {/* Register Number */}
                            <div>
                                <label className="block mb-2 font-semibold">
                                    Register Number
                                </label>
                                <input
                                    type="text"
                                    placeholder="Enter register number"
                                    value={registerNo}
                                    onChange={(e) => setRegisterNo(e.target.value)}
                                    className="w-full border p-3 rounded-lg"
                                    required />
                            </div>

                            {/* Email */}
                            <div>
                                <label className="block mb-2 font-semibold">
                                    Email Address
                                </label>
                                <input
                                    type="email"
                                    placeholder="Enter email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    className="w-full border p-3 rounded-lg"
                                    required />
                            </div>

                            {/* Phone */}
                            <div>
                                <label className="block mb-2 font-semibold">
                                    Phone Number
                                </label>
                                <input
                                    type="tel"
                                    placeholder="Enter phone number"
                                    value={phone}
                                    onChange={(e) => setPhone(e.target.value)}
                                    className="w-full border p-3 rounded-lg"
                                    required />
                            </div>

                            {/* Department */}
                            <div>
                                <label className="block mb-2 font-semibold">
                                    Department
                                </label>
                                <select
                                    value={department}
                                    onChange={(e) => setDepartment(e.target.value)}
                                    className="w-full border p-3 rounded-lg"
                                    required>
                                    <option value="">Select Department</option>
                                    <option value="BCA">BCA</option>
                                    <option value="BBA">BBA</option>
                                    <option value="BCom">BCom</option>
                                    <option value="BA">BA</option>
                                    <option value="BSc">BSc</option>
                                </select>
                            </div>

                            {/* Semester */}
                            <div>
                                <label className="block mb-2 font-semibold">
                                    Semester
                                </label>
                                <select
                                    value={semester}
                                    onChange={(e) => setSemester(e.target.value)}
                                    className="w-full border p-3 rounded-lg"
                                    required>
                                    <option value="">Select Semester</option>
                                    <option value="1">Semester 1</option>
                                    <option value="2">Semester 2</option>
                                    <option value="3">Semester 3</option>
                                    <option value="4">Semester 4</option>
                                    <option value="5">Semester 5</option>
                                    <option value="6">Semester 6</option>
                                </select>
                            </div>

                            {/* Password */}
                            <div>
                                <label className="block mb-2 font-semibold">
                                    Password
                                </label>
                                <input
                                    type="password"
                                    placeholder="Enter password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    className="w-full border p-3 rounded-lg"
                                    required />
                            </div>

                            {/* Confirm Password */}
                            <div>
                                <label className="block mb-2 font-semibold">
                                    Confirm Password
                                </label>
                                <input
                                    type="password"
                                    placeholder="Confirm password"
                                    value={confirmPassword}
                                    onChange={(e) => setConfirmPassword(e.target.value)}
                                    className="w-full border p-3 rounded-lg"
                                    required
                                />
                            </div>
                        </div>

                        {/* Submit Button */}
                        <button type="submit" className="w-full bg-blue-600 text-white py-3 rounded-lg mt-7 font-semibold hover:bg-blue-700">Create Account</button>
                    </form>

                    {/* Login Link */}
                    <p className="text-center mt-6 text-gray-600">
                        Already have an account?
                        <Link to="/login" className="text-blue-600 font-semibold ml-2">Login</Link>
                    </p>
                </div>
            </section>
            <Footer />
        </>
    )
}

export default Register
