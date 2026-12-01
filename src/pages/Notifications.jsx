import React, { useEffect, useState } from 'react'
import { useOutletContext } from 'react-router-dom'
import { FaBell, FaCheckCircle, FaBook, FaCalendarAlt, FaExclamationCircle } from 'react-icons/fa'
import API from '../services/api'

function Notifications() {
    const { student } = useOutletContext()
    const [notifications, setNotifications] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')
    const studentId = String(student.id)

    // Fetch notifications
    const fetchNotifications = async () => {
        try {
            setLoading(true)
            setError('')
            const response = await API.get('/notifications')
            const studentNotifications = response.data.filter(
                notification =>
                    notification.studentId === 'all' ||
                    String(notification.studentId) === studentId
            )
            studentNotifications.sort(
                (a, b) =>
                    new Date(b.createdAt) - new Date(a.createdAt)
            )
            setNotifications(studentNotifications)
        } catch (error) {
            console.error(error)
            setError('Unable to load notifications.')
        } finally {
            setLoading(false)
        }
    }
    useEffect(() => {
        fetchNotifications()
    }, [studentId])

    // Check whether notification is read
    const isRead = (notification) => {
        return (notification.readBy || []).some(
            id => String(id) === studentId
        )
    }

    // Count unread notifications
    const unreadCount = notifications.filter(
        notification => !isRead(notification)
    ).length
    const readCount = notifications.length - unreadCount

    // Mark individual notification as read
    const handleMarkRead = async (notification) => {
        if (isRead(notification)) return
        try {
            const updatedReadBy = [
                ...(notification.readBy || []),
                studentId
            ]

            const response = await API.patch(
                `/notifications/${notification.id}`,
                {
                    readBy: updatedReadBy
                }
            )

            setNotifications(previous =>
                previous.map(item =>
                    String(item.id) === String(notification.id)
                        ? response.data
                        : item
                )
            )

        } catch (error) {
            console.error(error)
            alert('Unable to update notification.')
        }
    }

    // Mark all notifications as read
    const handleMarkAllRead = async () => {
        try {
            const unreadNotifications = notifications.filter(
                notification => !isRead(notification)
            )
            const updatedNotifications = await Promise.all(
                unreadNotifications.map(notification =>
                    API.patch(
                        `/notifications/${notification.id}`,
                        {
                            readBy: [
                                ...(notification.readBy || []),
                                studentId
                            ]
                        }
                    )
                )
            )

            const updatedMap = new Map(
                updatedNotifications.map(response => [
                    String(response.data.id),
                    response.data
                ])
            )

            setNotifications(previous =>
                previous.map(notification =>
                    updatedMap.get(String(notification.id)) ||
                    notification
                )
            )

        } catch (error) {
            console.error(error)
            alert('Unable to mark all notifications as read.')
            fetchNotifications()
        }
    }

    // Format date
    const formatDate = (date) => {
        return new Date(date).toLocaleString('en-IN', {
            dateStyle: 'medium',
            timeStyle: 'short'
        })
    }

    // Notification icon
    const getIcon = (type) => {
        switch (type) {
            case 'Academic':
                return <FaBook />
            case 'Event':
                return <FaCalendarAlt />
            case 'Important':
                return <FaExclamationCircle />
            default:
                return <FaBell />
        }
    }

    return (
        <div className="mx-auto max-w-5xl">
            {/* Heading */}
            <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-slate-800">Notifications</h1>
                    <p className="mt-2 text-slate-500">Stay updated with your campus activities.</p>
                </div>
                <button onClick={handleMarkAllRead} disabled={unreadCount === 0} className="rounded-lg bg-blue-600 px-5 py-3 font-medium text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50">Mark All as Read</button>
            </div>
            {/* Statistics */}
            <div className="mb-8 grid grid-cols-1 gap-5 sm:grid-cols-3">
                <div className="rounded-xl bg-white p-5 shadow-sm">
                    <p className="text-sm text-slate-500">Total Notifications</p>
                    <h2 className="mt-2 text-3xl font-bold text-slate-800">{notifications.length}</h2>
                </div>
                <div className="rounded-xl bg-white p-5 shadow-sm">
                    <p className="text-sm text-slate-500">Unread</p>
                    <h2 className="mt-2 text-3xl font-bold text-blue-600">{unreadCount}</h2>
                </div>
                <div className="rounded-xl bg-white p-5 shadow-sm">
                    <p className="text-sm text-slate-500">Read</p>
                    <h2 className="mt-2 text-3xl font-bold text-green-600">{readCount}</h2>
                </div>
            </div>

            {/* Notification List */}
            <div className="rounded-xl bg-white p-5 shadow-sm">
                <h2 className="mb-5 text-xl font-bold text-slate-800"> Recent Notifications</h2>
                {loading && (
                    <p className="py-8 text-center text-slate-500">Loading notifications...</p>
                )}
                {error && (
                    <p className="py-8 text-center text-red-600">{error}</p>
                )}
                {!loading && !error && notifications.length === 0 && (
                    <div className="py-12 text-center">
                        <FaBell className="mx-auto mb-4 text-4xl text-slate-300" />
                        <p className="text-slate-500"> No notifications available.</p>
                    </div>
                )}
                {!loading && !error && notifications.map(notification => (
                    <div key={notification.id} className={`mb-4 flex flex-col gap-4 rounded-xl border p-5 sm:flex-row sm:items-start sm:justify-between ${isRead(notification)
                        ? 'border-slate-200 bg-white'
                        : 'border-blue-200 bg-blue-50'
                        }`}>
                        <div className="flex gap-4">
                            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-blue-100 text-xl text-blue-700">
                                {getIcon(notification.type)}
                            </div>
                            <div>
                                <div className="mb-2 flex flex-wrap items-center gap-2">
                                    <h3 className="font-semibold text-slate-800">{notification.title}</h3>
                                    {!isRead(notification) && (
                                        <span className="rounded-full bg-blue-600 px-2 py-1 text-xs text-white">New</span>
                                    )}
                                </div>
                                <p className="mb-2 text-sm leading-6 text-slate-600">{notification.message}</p>
                                <div className="flex flex-wrap gap-3 text-xs text-slate-500">
                                    <span>{notification.type}</span>
                                    <span> {formatDate(notification.createdAt)}</span>
                                </div>
                            </div>
                        </div>
                        {!isRead(notification) && (
                            <button onClick={() => handleMarkRead(notification)} className="flex shrink-0 items-center gap-2 self-start rounded-lg border border-blue-600 px-3 py-2 text-sm text-blue-600 hover:bg-blue-600 hover:text-white">
                                <FaCheckCircle />Mark as Read</button>
                        )}
                    </div>
                ))}
            </div>
        </div>
    )
}

export default Notifications