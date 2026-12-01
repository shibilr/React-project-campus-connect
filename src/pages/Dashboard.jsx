import React, { useEffect, useState } from 'react'
import { useOutletContext } from 'react-router-dom'
import { FaBookOpen, FaClipboardList, FaCalendarAlt, FaBullhorn } from 'react-icons/fa'
import API from '../services/api'
import StatsCard from '../components/StatsCard'
import RecentActivity from '../components/RecentActivity'
import UpcomingEvents from '../components/UpcomingEvents'

function Dashboard() {
    const { student } = useOutletContext()
    const [data, setData] = useState({
        courses: [],
        assignments: [],
        events: [],
        announcements: []
    })
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')

    // Fetch Dashboard Data
    useEffect(() => {
        const fetchDashboardData = async () => {
            try {
                const [
                    coursesResponse,
                    assignmentsResponse,
                    eventsResponse,
                    announcementsResponse
                ] = await Promise.all([
                    API.get('/courses'),
                    API.get('/assignments'),
                    API.get('/events'),
                    API.get('/announcements')
                ])

                setData({
                    courses: coursesResponse.data,
                    assignments: assignmentsResponse.data,
                    events: eventsResponse.data,
                    announcements: announcementsResponse.data
                })
            } catch (error) {
                console.error(
                    'Dashboard data error:',
                    error
                )
                setError(
                    'Unable to load dashboard information. Please check whether JSON Server is running.'
                )
            } finally {
                setLoading(false)
            }
        }
        fetchDashboardData()
    }, [])

    // Loading Screen
    if (loading) {

        return (
            <div className="flex min-h-64 items-center justify-center">
                <p className="text-lg font-semibold text-blue-600"> Loading Dashboard...</p>
            </div>
        )
    }

    // Calculate Statistics
    const pendingAssignments = data.assignments.filter((item) =>
        String(item.status).toLowerCase() === 'pending'
    )
    const today = new Date()
    today.setHours(0, 0, 0, 0)

    const upcomingEventsCount = data.events.filter((event) => {
        if (!event.date) return false
        const eventDate = new Date(
            `${event.date}T00:00:00`
        )

        return (
            !Number.isNaN(eventDate.getTime()) &&
            eventDate >= today
        )
    }).length

    return (
        <div className="space-y-8">
            {/* Welcome Section */}
            <section>
                <h1 className="text-2xl font-bold text-slate-800 md:text-3xl">Welcome, {student.studentName}!</h1>
                <p className="mt-2 text-sm text-slate-500">Here's an overview of your campus activities.</p>
            </section>

            {/* Error Message */}
            {error && (
                <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
                    {error}
                </div>
            )}

            {/* Statistics Cards */}
            <section>
                <h2 className="mb-5 text-lg font-bold text-slate-800">Dashboard Overview</h2>
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
                    <StatsCard title="Total Courses" value={data.courses.length} description="Courses available to you" icon={<FaBookOpen size={23} />} iconClass="bg-blue-100 text-blue-600" />
                    <StatsCard title="Pending Assignments" value={pendingAssignments.length} description="Assignments awaiting completion" icon={<FaClipboardList size={23} />} iconClass="bg-orange-100 text-orange-600" />
                    <StatsCard title="Upcoming Events" value={upcomingEventsCount} description="Future campus events" icon={<FaCalendarAlt size={23} />} iconClass="bg-green-100 text-green-600" />
                    <StatsCard title="Announcements" value={data.announcements.length} description="Available campus announcements" icon={<FaBullhorn size={23} />} iconClass="bg-purple-100 text-purple-600" />
                </div>
            </section>

            {/* Recent Activity and Upcoming Events */}
            <section className="grid grid-cols-1 gap-6 xl:grid-cols-2">
                <RecentActivity
                    assignments={data.assignments}
                    announcements={data.announcements} />
                <UpcomingEvents
                    events={data.events} />
            </section>
        </div>
    )
}

export default Dashboard
