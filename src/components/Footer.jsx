import React from 'react'
import { Link } from 'react-router-dom'

function Footer() {
    return (
        <footer className="bg-gray-900 text-white py-8 mt-10">
            <div className=" mx-auto px-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {/* About */}
                    <div>
                        <h2 className="text-xl font-bold mb-3">Campus Connect</h2>
                        <p className="text-gray-400">Connecting students, sharing knowledge and building a better campus community.</p>
                    </div>
                    {/* Quick Links */}
                    <div>
                        <h2 className="text-xl font-bold mb-3">Quick Links</h2>
                        <div className="flex flex-col gap-2">
                            <Link to="/" className="text-gray-400 hover:text-white">Home</Link>
                            <Link to="/contact" className="text-gray-400 hover:text-white">Contact</Link>
                            <Link to="/dashboard" className="text-gray-400 hover:text-white">Dashboard</Link>
                        </div>
                    </div>
                    {/* Contact */}
                    <div>
                        <h2 className="text-xl font-bold mb-3">Contact Us</h2>
                        <p className="text-gray-400">Email: campusconnect@gmail.com</p>
                        <p className="text-gray-400">Phone: +91 9876543210</p>
                    </div>
                </div>
                <hr className="border-gray-700 my-6" />
                <p className="text-center text-gray-400">© 2026 Campus Connect. All Rights Reserved.</p>
            </div>
        </footer>
    )
}

export default Footer