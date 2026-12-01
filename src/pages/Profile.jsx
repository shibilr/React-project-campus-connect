import React, { useState, useRef } from 'react'
import { useOutletContext } from 'react-router-dom'
import { FaUser, FaEnvelope, FaPhone, FaGraduationCap, FaIdCard, FaEdit } from 'react-icons/fa'
import API from '../services/api'

function Profile() {


    const { student, setStudent } = useOutletContext()

    const [isEditing, setIsEditing] = useState(false)

    const [loading, setLoading] = useState(false)

    const [message, setMessage] = useState('')

    const [formData, setFormData] = useState({
        studentName: student?.studentName || '',
        registerNo: student?.registerNo || '',
        email: student?.email || '',
        phone: student?.phone || '',
        department: student?.department || '',
        semester: student?.semester || ''
    })

    const fileInputRef = useRef(null)

    const [profileImage, setProfileImage] = useState(
        student?.profileImage || ''
    )

    // Handle Remove Image

    const handleRemoveImage = () => {
        setProfileImage('')

        // Allow selecting the same image again later
        if (fileInputRef.current) {
            fileInputRef.current.value = ''
        }
    }

    // Handle image changes
    const handleImageChange = (event) => {

        const file = event.target.files[0]

        if (!file) return

        if (!file.type.startsWith('image/')) {
            alert('Please select a valid image.')
            return
        }

        const reader = new FileReader()

        reader.onload = (e) => {

            const image = new Image()

            image.onload = () => {

                const canvas = document.createElement('canvas')

                const maxWidth = 300
                const maxHeight = 300

                let width = image.width
                let height = image.height

                // Resize image
                if (width > height) {

                    if (width > maxWidth) {
                        height = Math.round(height * maxWidth / width)
                        width = maxWidth
                    }

                } else {

                    if (height > maxHeight) {
                        width = Math.round(width * maxHeight / height)
                        height = maxHeight
                    }

                }

                canvas.width = width
                canvas.height = height

                const context = canvas.getContext('2d')

                context.drawImage(image, 0, 0, width, height)

                // Convert to compressed JPEG
                const compressedImage = canvas.toDataURL(
                    'image/jpeg',
                    0.5
                )

                setProfileImage(compressedImage)

            }

            image.src = e.target.result

        }

        reader.readAsDataURL(file)

    }

    // Handle input changes
    const handleChange = (event) => {

        const { name, value } = event.target

        setFormData({
            ...formData,
            [name]: value
        })

    }

    // Update profile
    const handleUpdate = async (event) => {

        event.preventDefault()

        setLoading(true)
        setMessage('')

        try {

            const response = await API.patch(
                `/students/${student.id}`,
                {
                    ...formData,
                    profileImage: profileImage || null
                }
            )

            // Get updated student information
            const updatedStudent = {
                ...student,
                ...response.data
            }

            // Update shared DashboardLayout state
            setStudent(updatedStudent)

            // Update localStorage
            localStorage.setItem(
                'currentStudent',
                JSON.stringify(updatedStudent)
            )

            setMessage('Profile updated successfully!')

            setIsEditing(false)

        } catch (error) {

            console.error('Profile update error:', error)

            setMessage('Unable to update profile.')

        } finally {

            setLoading(false)

        }

    }

    if (!student) {

        return <p>Student information not found. Please log in again.</p>

    }

    return (

        <div className="space-y-6">

            {/* Heading */}
            <div>

                <h1 className="text-2xl font-bold text-slate-800">
                    My Profile
                </h1>

                <p className="mt-2 text-sm text-slate-500">
                    View and manage your personal information.
                </p>

            </div>

            {/* Profile Card */}
            <div className="max-w-3xl rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">

                {/* Profile Header */}
                <div className="mb-8 flex flex-col items-center gap-4 border-b border-slate-100 pb-6 sm:flex-row">

                    <div className="flex flex-col items-center gap-2">

                        {/* Clickable Profile Picture */}

                        <button
                            type="button"
                            disabled={!isEditing}
                            onClick={() => fileInputRef.current.click()}
                            className={`relative h-24 w-24 overflow-hidden rounded-full border-4 border-blue-100 ${isEditing ? 'cursor-pointer hover:opacity-80' : 'cursor-default'
                                }`}
                        >

                            {profileImage ? (

                                <img
                                    src={profileImage}
                                    alt="Profile"
                                    className="h-full w-full object-cover"
                                />

                            ) : (

                                <div className="flex h-full w-full items-center justify-center bg-blue-100 text-blue-600">

                                    <FaUser size={35} />

                                </div>

                            )}

                            {/* Edit Image Icon */}

                            {isEditing && (

                                <div className="absolute inset-0 flex items-center justify-center bg-black/40 text-white">

                                    <FaEdit size={22} />

                                </div>

                            )}

                        </button>

                        {/* Hidden File Input */}

                        <input
                            type="file"
                            accept="image/*"
                            ref={fileInputRef}
                            onChange={handleImageChange}
                            className="hidden"
                        />


                        {isEditing && (

                            <div className="mt-3 flex items-center gap-3">

                                {/* Upload Option */}
                                <button
                                    type="button"
                                    onClick={() => fileInputRef.current.click()}
                                    className="text-xs font-semibold text-blue-600 hover:text-blue-800"
                                >
                                    Change Photo
                                </button>

                                {/* Remove Option */}
                                {profileImage && (

                                    <button
                                        type="button"
                                        onClick={handleRemoveImage}
                                        className="text-xs font-semibold text-red-600 hover:text-red-800"
                                    >
                                        Remove Photo
                                    </button>

                                )}

                            </div>

                        )}


                    </div>

                    <div className="text-center sm:text-left">

                        <h2 className="text-xl font-bold text-slate-800">
                            {student.studentName}
                        </h2>

                        <p className="mt-1 text-sm text-slate-500">
                            {student.department} Student
                        </p>

                    </div>

                    <button
                        onClick={() => {

                            if (isEditing) {

                                setProfileImage(student?.profileImage || '')

                            }

                            setFormData({
                                studentName: student.studentName || '',
                                registerNo: student.registerNo || '',
                                email: student.email || '',
                                phone: student.phone || '',
                                department: student.department || '',
                                semester: student.semester || ''
                            })
                            setIsEditing(!isEditing)
                            setMessage('')
                        }}
                        className="ml-auto flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
                    >

                        <FaEdit />

                        {isEditing ? 'Cancel' : 'Edit Profile'}

                    </button>

                </div>

                {/* Profile Form */}
                <form onSubmit={handleUpdate}>

                    <div className="grid grid-cols-1 gap-5 md:grid-cols-2">

                        {/* Student Name */}
                        <div>

                            <label className="mb-2 block text-sm font-semibold text-slate-600">
                                Student Name
                            </label>

                            <div className="relative">

                                <FaUser className="absolute left-3 top-4 text-slate-400" />

                                <input
                                    type="text"
                                    name="studentName"
                                    value={formData.studentName}
                                    onChange={handleChange}
                                    disabled={!isEditing}
                                    required
                                    className="w-full rounded-lg border border-slate-200 py-3 pl-10 pr-3 outline-none disabled:bg-slate-50 focus:border-blue-500"
                                />

                            </div>

                        </div>

                        {/* Register Number */}
                        <div>

                            <label className="mb-2 block text-sm font-semibold text-slate-600">
                                Register Number
                            </label>

                            <div className="relative">

                                <FaIdCard className="absolute left-3 top-4 text-slate-400" />

                                <input
                                    type="text"
                                    name="registerNo"
                                    value={formData.registerNo}
                                    disabled
                                    className="w-full rounded-lg border border-slate-200 bg-slate-50 py-3 pl-10 pr-3"
                                />

                            </div>

                        </div>

                        {/* Email */}
                        <div>

                            <label className="mb-2 block text-sm font-semibold text-slate-600">
                                Email Address
                            </label>

                            <div className="relative">

                                <FaEnvelope className="absolute left-3 top-4 text-slate-400" />

                                <input
                                    type="email"
                                    name="email"
                                    value={formData.email}
                                    disabled={!isEditing}
                                    onChange={handleChange}
                                    required
                                    className="w-full rounded-lg border border-slate-200 py-3 pl-10 pr-3 outline-none disabled:bg-slate-50 focus:border-blue-500"
                                />

                            </div>

                        </div>

                        {/* Phone */}
                        <div>

                            <label className="mb-2 block text-sm font-semibold text-slate-600">
                                Phone Number
                            </label>

                            <div className="relative">

                                <FaPhone className="absolute left-3 top-4 text-slate-400" />

                                <input
                                    type="tel"
                                    name="phone"
                                    value={formData.phone}
                                    onChange={handleChange}
                                    disabled={!isEditing}
                                    required
                                    className="w-full rounded-lg border border-slate-200 py-3 pl-10 pr-3 outline-none disabled:bg-slate-50 focus:border-blue-500"
                                />

                            </div>

                        </div>

                        {/* Department */}
                        <div>

                            <label className="mb-2 block text-sm font-semibold text-slate-600">
                                Department
                            </label>

                            <div className="relative">

                                <FaGraduationCap className="absolute left-3 top-4 text-slate-400" />

                                <select
                                    name="department"
                                    value={formData.department}
                                    onChange={handleChange}
                                    disabled={!isEditing}
                                    className="w-full rounded-lg border border-slate-200 bg-white py-3 pl-10 pr-3 outline-none disabled:bg-slate-50 focus:border-blue-500"
                                >

                                    <option value="BCA">BCA</option>
                                    <option value="BBA">BBA</option>
                                    <option value="BCom">BCom</option>
                                    <option value="BA">BA</option>
                                    <option value="BSc">BSc</option>

                                </select>

                            </div>

                        </div>

                        {/* Semester */}
                        <div>

                            <label className="mb-2 block text-sm font-semibold text-slate-600">
                                Semester
                            </label>

                            <select
                                name="semester"
                                value={formData.semester}
                                onChange={handleChange}
                                disabled={!isEditing}
                                className="w-full rounded-lg border border-slate-200 bg-white px-3 py-3 outline-none disabled:bg-slate-50 focus:border-blue-500"
                            >

                                {[1, 2, 3, 4, 5, 6].map((sem) => (

                                    <option key={sem} value={String(sem)}>
                                        Semester {sem}
                                    </option>

                                ))}

                            </select>

                        </div>

                    </div>

                    {/* Message */}
                    {message && (

                        <p className="mt-5 rounded-lg bg-blue-50 p-3 text-sm text-blue-700">
                            {message}
                        </p>

                    )}

                    {/* Save Button */}
                    {isEditing && (

                        <button
                            type="submit"
                            disabled={loading}
                            className="mt-6 rounded-lg bg-blue-600 px-6 py-3 text-sm font-semibold text-white hover:bg-blue-700 disabled:opacity-60"
                        >

                            {loading ? 'Saving...' : 'Save Changes'}

                        </button>

                    )}

                </form>

            </div>

        </div>

    )

}

export default Profile