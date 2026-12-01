import React from 'react'
import Header from '../components/Header'
import Footer from '../components/Footer'
import { Link } from 'react-router-dom'
import { FaBookOpen, FaCalendarAlt, FaBullhorn, FaUsers } from 'react-icons/fa'

function Home() {
    return (
        <>
            <Header />
            {/* Hero Section */}
            <section className="bg-blue-50 py-24">
                <div className="max-w-7xl mx-auto px-6 text-center">
                    <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">Your Campus, Your Community, Your Future.</h1>
                    <p className="text-gray-600 text-lg max-w-2xl mx-auto mb-8">Connect with fellow students, explore campus activities, stay updated with announcements and manage your academic journey.</p>

                    <div className="flex justify-center gap-4">
                        <Link to="/register" className="bg-blue-600 text-white px-7 py-3 rounded-lg hover:bg-blue-700">Get Started</Link>
                        <Link to="/login" className="border border-blue-600 text-blue-600 px-7 py-3 rounded-lg hover:bg-blue-100">Student Login</Link>
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section className="py-20">
                <div className="max-w-7xl mx-auto px-6">
                    <h2 className="text-3xl font-bold text-center mb-12">Explore Campus Connect</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {/* Courses */}
                        <div className="bg-white p-8 rounded-xl shadow text-center">
                            <FaBookOpen className="text-4xl text-blue-600 mx-auto mb-4" />
                            <h3 className="text-xl font-bold mb-3">My Courses</h3>
                            <p className="text-gray-500">Access your academic courses and learning resources.</p>
                        </div>
                        {/* Events */}
                        <div className="bg-white p-8 rounded-xl shadow text-center">
                            <FaCalendarAlt className="text-4xl text-blue-600 mx-auto mb-4" />
                            <h3 className="text-xl font-bold mb-3">Campus Events</h3>
                            <p className="text-gray-500">Discover upcoming college events and activities.</p>
                        </div>

                        {/* Announcements */}
                        <div className="bg-white p-8 rounded-xl shadow text-center">
                            <FaBullhorn className="text-4xl text-blue-600 mx-auto mb-4" />
                            <h3 className="text-xl font-bold mb-3">Announcements</h3>
                            <p className="text-gray-500">Stay updated with important college notices.</p>
                        </div>

                        {/* Community */}
                        <div className="bg-white p-8 rounded-xl shadow text-center">
                            <FaUsers className="text-4xl text-blue-600 mx-auto mb-4" />
                            <h3 className="text-xl font-bold mb-3">Student Community</h3>
                            <p className="text-gray-500">Connect and communicate with fellow students.</p>
                        </div>
                    </div>
                </div>
            </section>
            <Footer />
        </>
    )
}

export default Home
