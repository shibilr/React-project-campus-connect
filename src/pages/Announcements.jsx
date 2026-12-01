import React, { useEffect, useState } from 'react'
import { FaBullhorn, FaSearch, FaCalendarAlt, FaTag } from 'react-icons/fa'
import API from '../services/api'

function Announcements() {

    const [announcements, setAnnouncements] = useState([])
    const [search, setSearch] = useState('')
    const [category, setCategory] = useState('All')
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')

    // Fetch Announcements
    useEffect(() => {
        const fetchAnnouncements = async () => {
            try {
                const response = await API.get('/announcements')
                setAnnouncements(response.data)
            } catch (error) {
                console.log(error)
                setError('Unable to load announcements.')
            } finally {
                setLoading(false)
            }
        }
        fetchAnnouncements()
    }, [])

    // Get Available Categories
    const categories = [
        'All',
        ...new Set(
            announcements.map((item) => item.category).filter(Boolean))
    ]

    // Search and Filter
    const filteredAnnouncements = announcements.filter((item) => {
        const title = item.title || ''
        const description = item.description || ''
        const matchesSearch = title.toLowerCase().includes(search.toLowerCase()) || description.toLowerCase().includes(search.toLowerCase())
        const matchesCategory = category === 'All' || item.category === category
        return matchesSearch && matchesCategory
    })

    // Format Date
    const formatDate = (dateString) => {
        if (!dateString) return 'Date not available'
        const date = new Date(`${dateString}T00:00:00`)
        if (Number.isNaN(date.getTime())) {
            return 'Invalid date'
        }
        return date.toLocaleDateString('en-IN', {
            day: '2-digit',
            month: 'long',
            year: 'numeric'
        })
    }

    if (loading) {
        return (
            <p className="text-blue-600">Loading announcements...</p>
        )
    }

    return (

        <div className="space-y-6">
            {/* Page Heading */}
            <div>
                <h1 className="text-2xl font-bold text-slate-800">College Announcements</h1>
                <p className="mt-2 text-sm text-slate-500">Stay updated with the latest college notifications.</p>
            </div>

            {/* Search Bar */}
            <div className="relative max-w-md"><FaSearch className="absolute left-4 top-4 text-slate-400" />
                <input type="text" placeholder="Search announcements..." value={search} onChange={(event) => setSearch(event.target.value)} className="w-full rounded-xl border border-slate-200 bg-white py-3 pl-11 pr-4 outline-none focus:border-blue-500" />
            </div>

            {/* Category Filters */}
            <div className="flex flex-wrap items-center gap-3">
                <span className="text-sm font-semibold text-slate-600">Category:</span>
                {categories.map((item) => (
                    <button key={item} onClick={() => setCategory(item)} className={`rounded-full px-4 py-2 text-xs font-medium transition ${category === item ? 'bg-blue-600 text-white' : 'bg-white text-slate-600 hover:bg-blue-50'}`}>{item}</button>
                ))}
            </div>

            {/* Error Message */}
            {error && (
                <p className="rounded-lg bg-red-50 p-4 text-red-600">{error}</p>
            )}

            {/* Announcement Count */}
            <div>
                <p className="text-sm text-slate-500">Showing {filteredAnnouncements.length} announcement(s)</p>
            </div>

            {/* Announcement Cards */}
            <div className="space-y-4">
                {filteredAnnouncements.length > 0 ? (
                    filteredAnnouncements.map((item) => (
                        <div key={item.id} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:shadow-md">
                            <div className="flex items-start gap-4">

                                {/* Icon */}
                                <div className="shrink-0 rounded-xl bg-blue-100 p-4 text-blue-600">
                                    <FaBullhorn size={23} />
                                </div>

                                {/* Content */}
                                <div className="min-w-0 flex-1">
                                    <div className="flex flex-wrap items-center justify-between gap-3">
                                        <h2 className="text-lg font-bold text-slate-800">{item.title}</h2>
                                        <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-600">{item.category || 'General'}</span>
                                    </div>
                                    <p className="mt-3 text-sm leading-7 text-slate-600">{item.description}</p>
                                    <div className="mt-5 flex flex-wrap gap-5 border-t border-slate-100 pt-4">
                                        <p className="flex items-center gap-2 text-xs text-slate-500"><FaTag className="text-blue-500" />{item.category || 'General'}</p>
                                        <p className="flex items-center gap-2 text-xs text-slate-500"><FaCalendarAlt className="text-blue-500" />{formatDate(item.date)}</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))
                ) : (<div className="rounded-xl bg-white p-10 text-center">
                    <FaBullhorn className="mx-auto mb-4 text-3xl text-slate-300" />
                    <h3 className="font-semibold text-slate-700">No announcements found.</h3>
                    <p className="mt-2 text-sm text-slate-500">Try changing your search or category filter.</p>
                </div>
                )}
            </div>
        </div>
    )
}

export default Announcements