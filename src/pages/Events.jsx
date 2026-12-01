import React, { useEffect, useState } from 'react'
import { FaCalendarAlt, FaMapMarkerAlt, FaSearch } from 'react-icons/fa'
import API from '../services/api'

function Events() {
    const [events, setEvents] = useState([])
    const [search, setSearch] = useState('')
    const [category, setCategory] = useState('All')
    const [eventType, setEventType] = useState('Upcoming')
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')

    // Fetch Events
    useEffect(() => {
        const fetchEvents = async () => {
            try {
                const response = await API.get('/events')
                setEvents(response.data)
            } catch (error) {
                console.log(error)
                setError('Unable to load events.')
            } finally {
                setLoading(false)
            }
        }
        fetchEvents()
    }, [])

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

    // Check Event Date
    const today = new Date()
    today.setHours(0, 0, 0, 0)

    // Filter Events
    const filteredEvents = events.filter((event) => {
        const eventName = event.title || ''
        const eventCategory = event.category || ''
        const eventLocation = event.location || ''
        const matchesSearch =
            eventName.toLowerCase().includes(search.toLowerCase()) ||
            eventLocation.toLowerCase().includes(search.toLowerCase())
        const matchesCategory =
            category === 'All' ||
            eventCategory === category
        const eventDate = event.date
            ? new Date(`${event.date}T00:00:00`)
            : null
        const matchesType = eventDate && (
            eventType === 'Upcoming'
                ? eventDate >= today
                : eventDate < today
        )
        return (
            matchesSearch &&
            matchesCategory &&
            matchesType
        )
    })

    // Get Available Categories
    const categories = [
        'All',
        ...new Set(events.map((event) => event.category).filter(Boolean))
    ]

    if (loading) {
        return (
            <p className="text-blue-600">Loading events...</p>
        )
    }

    return (
        <div className="space-y-6">
            {/* Heading */}
            <div>
                <h1 className="text-2xl font-bold text-slate-800"> Campus Events</h1>
                <p className="mt-2 text-sm text-slate-500"> Discover and explore upcoming campus events.</p>
            </div>

            {/* Search */}
            <div className="relative max-w-md">
                <FaSearch className="absolute left-4 top-4 text-slate-400" />
                <input type="text" placeholder="Search event name or location..." value={search} onChange={(event) => setSearch(event.target.value)} className="w-full rounded-xl border border-slate-200 bg-white py-3 pl-11 pr-4 outline-none focus:border-blue-500" />
            </div>

            {/* Event Type Filters */}
            <div className="flex flex-wrap gap-3">
                {['Upcoming', 'Past'].map((type) => (
                    <button key={type} onClick={() => setEventType(type)} className={`rounded-lg px-5 py-2 text-sm font-medium transition ${eventType === type ? 'bg-blue-600 text-white' : 'bg-white text-slate-600 hover:bg-blue-50'}`}> {type} Events </button>
                ))}
            </div>

            {/* Category Filter */}
            <div className="flex flex-wrap items-center gap-3">
                <span className="text-sm font-semibold text-slate-600">Category: </span>
                {categories.map((item) => (
                    <button key={item} onClick={() => setCategory(item)} className={`rounded-full px-4 py-2 text-xs font-medium transition ${category === item ? 'bg-blue-100 text-blue-700' : 'bg-white text-slate-600 hover:bg-slate-100'}`}>{item} </button>
                ))}
            </div>

            {/* Error Message */}
            {error && (
                <p className="rounded-lg bg-red-50 p-4 text-red-600">{error}</p>
            )}

            {/* Events */}
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
                {filteredEvents.length > 0 ? (
                    filteredEvents.map((event) => (
                        <div key={event.id} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md">

                            {/* Event Icon */}
                            <div className="mb-5 flex items-center justify-between">
                                <div className="rounded-xl bg-blue-100 p-4 text-blue-600">
                                    <FaCalendarAlt size={25} />
                                </div>
                                <span className="rounded-full bg-blue-50 px-3 py-2 text-xs font-semibold text-blue-600">{event.category || 'General'}</span>
                            </div>

                            {/* Event Details */}
                            <h2 className="text-lg font-bold text-slate-800">{event.title}</h2>
                            <p className="mt-4 flex items-center gap-3 text-sm text-slate-500"><FaCalendarAlt className="text-blue-600" />{formatDate(event.date)}</p>
                            <p className="mt-3 flex items-center gap-3 text-sm text-slate-500"><FaMapMarkerAlt className="text-blue-600" />{event.location || 'Location not specified'}</p>
                        </div>
                    ))
                ) : (
                    <div className="col-span-full rounded-xl bg-white p-10 text-center">
                        <FaCalendarAlt className="mx-auto mb-4 text-3xl text-slate-300" />
                        <p className="font-semibold text-slate-700">No events found.</p>
                        <p className="mt-2 text-sm text-slate-500">Try changing your search or filters.</p>
                    </div>
                )}
            </div>
        </div>
    )
}

export default Events