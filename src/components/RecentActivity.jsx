import React from 'react'
import { FaBullhorn, FaClipboardList } from 'react-icons/fa'

function RecentActivity({ assignments = [], announcements = [] }) {
    const activities = [
        ...announcements.map((item) => ({
            id: `announcement-${item.id}`,
            title: item.title,
            description: item.category || 'Campus Announcement',
            type: 'Announcement'
        })),
        ...assignments.map((item) => ({
            id: `assignment-${item.id}`,
            title: item.title,
            description: `${item.subject || 'Course'} - ${item.status || 'Pending'}`,
            type: 'Assignment'
        }))
    ].slice(0, 5)
    return (
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="mb-5 text-lg font-bold text-slate-800">Recent Activity</h2>
            {activities.length === 0 ? (
                <p className="py-6 text-center text-sm text-slate-500">No recent activities available.</p>
            ) : (
                <div className="space-y-5">
                    {activities.map((activity) => (
                        <div key={activity.id} className="flex items-start gap-4">
                            <div className={`rounded-xl p-3 ${activity.type === 'Announcement' ? 'bg-orange-100 text-orange-600' : 'bg-blue-100 text-blue-600'}`}>{activity.type === 'Announcement' ? <FaBullhorn size={18} /> : <FaClipboardList size={18} />}
                            </div>

                            <div className="min-w-0">
                                <h3 className="text-sm font-semibold text-slate-800">{activity.title}</h3>
                                <p className="mt-1 text-xs text-slate-500">{activity.type} · {activity.description}</p>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    )
}

export default RecentActivity
