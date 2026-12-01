import React, { useEffect, useState } from 'react'
import { FaClipboardList, FaCalendarAlt } from 'react-icons/fa'
import API from '../services/api'

function Assignments() {
    const [assignments, setAssignments] = useState([])
    const [filter, setFilter] = useState('All')
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')

    // Fetch Assignments
    useEffect(() => {
        const fetchAssignments = async () => {
            try {
                const response = await API.get('/assignments')
                setAssignments(response.data)
            } catch (error) {
                console.log(error)
                setError('Unable to load assignments.')
            } finally {
                setLoading(false)
            }
        }
        fetchAssignments()
    }, [])

    // Update Assignment Status
    const updateStatus = async (id, newStatus) => {
        try {
            await API.patch(`/assignments/${id}`, {
                status: newStatus
            })
            setAssignments((previousAssignments) =>
                previousAssignments.map((assignment) =>
                    assignment.id === id
                        ? {
                            ...assignment,
                            status: newStatus
                        }
                        : assignment
                )
            )

        } catch (error) {
            console.log(error)
            alert('Unable to update assignment status.')
        }
    }

    // Filter Assignments
    const filteredAssignments = assignments.filter((assignment) => {
        if (filter === 'All') {
            return true
        }
        return assignment.status === filter
    })

    // Format Date
    const formatDate = (dateString) => {
        if (!dateString) return 'Not specified'
        const date = new Date(`${dateString}T00:00:00`)
        if (Number.isNaN(date.getTime())) return 'Invalid date'
        return date.toLocaleDateString('en-IN', {
            day: '2-digit',
            month: 'short',
            year: 'numeric'
        })
    }

    if (loading) {
        return <p className="text-blue-600">Loading assignments...</p>
    }

    return (
        <div className="space-y-6">

            {/* Heading */}
            <div>
                <h1 className="text-2xl font-bold text-slate-800"> My Assignments</h1>
                <p className="mt-2 text-sm text-slate-500">Manage your academic assignments.</p>
            </div>

            {/* Filter Buttons */}
            <div className="flex flex-wrap gap-3">
                {['All', 'Pending', 'In Progress', 'Completed'].map((status) => (
                    <button key={status} onClick={() => setFilter(status)} className={`rounded-lg px-4 py-2 text-sm font-medium transition ${filter === status ? 'bg-blue-600 text-white' : 'bg-white text-slate-600 hover:bg-blue-50'}`}>{status}</button>
                ))}
            </div>

            {/* Error Message */}
            {error && (
                <p className="rounded-lg bg-red-50 p-4 text-red-600">{error}</p>
            )}

            {/* Assignment List */}
            <div className="space-y-4">
                {filteredAssignments.length > 0 ? (
                    filteredAssignments.map((assignment) => (
                        <div key={assignment.id} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                            <div className="flex flex-col justify-between gap-5 md:flex-row md:items-center">

                                {/* Assignment Details */}
                                <div className="flex items-start gap-4">
                                    <div className="rounded-xl bg-blue-100 p-4 text-blue-600">
                                        <FaClipboardList size={23} />
                                    </div>
                                    <div>
                                        <h2 className="text-lg font-bold text-slate-800">{assignment.title}</h2>
                                        <p className="mt-1 text-sm text-slate-500">{assignment.subject}</p>
                                        <p className="mt-3 flex items-center gap-2 text-xs text-slate-500"><FaCalendarAlt />Due: {formatDate(assignment.dueDate)}</p>
                                    </div>
                                </div>

                                {/* Status */}
                                <div className="flex flex-col gap-2">
                                    <label className="text-xs font-semibold text-slate-500">Assignment Status</label>
                                    <select value={assignment.status || 'Pending'} onChange={(event) => updateStatus(assignment.id, event.target.value)} className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm outline-none focus:border-blue-500">
                                        <option value="Pending">Pending</option>
                                        <option value="In Progress">In Progress</option>
                                        <option value="Completed">Completed</option>
                                    </select>
                                </div>
                            </div>
                        </div>
                    ))
                ) : (
                    <div className="rounded-xl bg-white p-8 text-center text-slate-500">
                        No assignments found.
                    </div>
                )}
            </div>
        </div>
    )
}

export default Assignments