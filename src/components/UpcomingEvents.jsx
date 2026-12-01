import React from 'react'
import { FaCalendarAlt, FaMapMarkerAlt } from 'react-icons/fa'

function UpcomingEvents({ events = [] }) {
    const today = new Date()
    today.setHours(0, 0, 0, 0)

    const upcomingEvents = events.filter((event) => {
        if (!event.date) return false
        const eventDate = new Date(`${event.date}T00:00:00`)
        return (!Number.isNaN(eventDate.getTime()) && eventDate >= today)
    }).sort((a, b) => a.date.localeCompare(b.date)).slice(0, 4)

    const formatDate = (dateString) => {
        const date = new Date(`${dateString}T00:00:00`)
        return date.toLocaleDateString('en-IN', {
            day: '2-digit', month: 'short', year: 'numeric'
        })
    }
    return (
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="mb-5 flex items-center justify-between">
                <h2 className="text-lg font-bold text-slate-800">Upcoming Events</h2>
                <FaCalendarAlt className="text-blue-600" size={21} />
            </div>
            {upcomingEvents.length === 0 ? (
                <p className="py-6 text-center text-sm text-slate-500">No upcoming events available.</p>
            ) : (
                <div className="space-y-4">
                    {upcomingEvents.map((event) => (
                        <div key={event.id} className="rounded-xl border border-slate-100 p-4 transition hover:bg-slate-50">
                            <div className="flex items-start gap-3">
                                <div className="rounded-lg bg-blue-50 px-3 py-2 text-center text-xs font-semibold text-blue-700">
                                    <FaCalendarAlt className="mb-1 mx-auto" />
                                    {formatDate(event.date)}
                                </div>

                                <div className="min-w-0">
                                    <h3 className="text-sm font-semibold text-slate-800">{event.title}</h3>
                                    <p className="mt-1 text-xs text-slate-500">{event.category}</p>
                                    <p className="mt-2 flex items-center gap-2 text-xs text-slate-500"><FaMapMarkerAlt />{event.location}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    )
}

export default UpcomingEvents
