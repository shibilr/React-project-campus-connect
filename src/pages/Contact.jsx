import React, { useState } from 'react'
import Header from '../components/Header'
import Footer from '../components/Footer'
import { FaEnvelope, FaPhone, FaMapMarkerAlt } from 'react-icons/fa'
import API from '../services/api'

function Contact() {

    const [formData, setFormData] = useState({
        name: '',
        email: '',
        subject: '',
        message: ''
    })

    const [loading, setLoading] = useState(false)
    const [success, setSuccess] = useState('')
    const [error, setError] = useState('')

    const handleChange = (event) => {
        const { name, value } = event.target

        setFormData({
            ...formData,
            [name]: value
        })
    }

    const handleSubmit = async (event) => {
        event.preventDefault()

        setSuccess('')
        setError('')

        if (
            !formData.name.trim() ||
            !formData.email.trim() ||
            !formData.subject.trim() ||
            !formData.message.trim()
        ) {
            setError('Please fill in all fields.')
            return
        }

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

        if (!emailPattern.test(formData.email)) {
            setError('Please enter a valid email address.')
            return
        }

        try {
            setLoading(true)
            const newMessage = {
                ...formData,
                createdAt: new Date().toISOString()
            }
            await API.post('/messages', newMessage)
            setSuccess('Your message has been submitted successfully!')
            setFormData({
                name: '',
                email: '',
                subject: '',
                message: ''
            })
        } catch (error) {
            console.error('Contact form error:', error)
            setError('Unable to submit your message. Please try again.')
        } finally {
            setLoading(false)
        }
    }

    return (
        <>
            <Header />
            <section className="bg-slate-50 px-5 py-14 md:px-10">
                <div className="mx-auto max-w-6xl">
                    <div className="mb-10 text-center">
                        <h1 className="mb-3 text-4xl font-bold text-slate-800">Contact Us</h1>
                        <p className="text-slate-600">Have questions or suggestions? We would love to hear from you.</p>
                    </div>

                    <div className="grid gap-8 md:grid-cols-2">
                        {/* Contact Information */}
                        <div className="rounded-2xl bg-blue-700 p-8 text-white">
                            <h2 className="mb-4 text-2xl font-bold">Get in Touch</h2>
                            <p className="mb-8 leading-7 text-blue-100">Contact our team for assistance, feedback,or any questions about Campus Connect.</p>
                            <div className="space-y-7">
                                <div className="flex items-center gap-4">
                                    <FaEnvelope className="text-2xl" />
                                    <div>
                                        <h3 className="font-semibold">Email</h3>
                                        <p className="text-blue-100">campusconnect@gmail.com</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-4">
                                    <FaPhone className="text-2xl" />
                                    <div>
                                        <h3 className="font-semibold">Phone</h3>
                                        <p className="text-blue-100">+91 987654321</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-4">
                                    <FaMapMarkerAlt className="text-2xl" />
                                    <div>
                                        <h3 className="font-semibold">Location</h3>
                                        <p className="text-blue-100">Campus Connect, Palakkad, Kerala, India</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Contact Form */}
                        <div className="rounded-2xl bg-white p-8 shadow-md">
                            <h2 className="mb-6 text-2xl font-bold text-slate-800">Send Us a Message</h2>
                            {success && (
                                <div className="mb-5 rounded-lg bg-green-100 p-3 text-green-700">
                                    {success}
                                </div>
                            )}

                            {error && (
                                <div className="mb-5 rounded-lg bg-red-100 p-3 text-red-700">
                                    {error}
                                </div>
                            )}

                            <form onSubmit={handleSubmit}>
                                <div className="mb-4">
                                    <label className="mb-2 block font-medium text-slate-700">Your Name</label>
                                    <input type="text" name="name" value={formData.name} onChange={handleChange} placeholder="Enter your name" className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-600" />
                                </div>

                                <div className="mb-4">
                                    <label className="mb-2 block font-medium text-slate-700"> Email Address</label>
                                    <input type="email" name="email" value={formData.email} onChange={handleChange} placeholder="Enter your email" className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-600" />
                                </div>

                                <div className="mb-4">
                                    <label className="mb-2 block font-medium text-slate-700">Subject</label>

                                    <input type="text" name="subject" value={formData.subject} onChange={handleChange} placeholder="Enter subject" className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-600" />
                                </div>

                                <div className="mb-5">
                                    <label className="mb-2 block font-medium text-slate-700"> Message</label>
                                    <textarea name="message" value={formData.message} onChange={handleChange} placeholder="Write your message..." rows="5" className="w-full resize-none rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-600" />
                                </div>
                                <button type="submit" disabled={loading} className="w-full rounded-lg bg-blue-700 py-3 font-semibold text-white transition hover:bg-blue-800 disabled:cursor-not-allowed disabled:opacity-60">
                                    {loading ? 'Submitting...' : 'Submit Message'}
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            </section>
            <Footer />
        </>
    )
}

export default Contact