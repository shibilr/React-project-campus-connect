import React, { useEffect, useState } from 'react'
import { FaBookOpen, FaChalkboardTeacher, FaSearch } from 'react-icons/fa'
import API from '../services/api'

function Courses() {
    const [courses, setCourses] = useState([])
    const [search, setSearch] = useState('')
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')

    // Fetch Courses
    useEffect(() => {
        const fetchCourses = async () => {
            try {
                const response = await API.get('/courses')
                setCourses(response.data)
            } catch (error) {
                console.log(error)
                setError('Unable to load courses.')
            } finally {
                setLoading(false)
            }
        }
        fetchCourses()
    }, [])

    // Search Courses
    const filteredCourses = courses.filter((course) => {
        return (
            course.name.toLowerCase().includes(search.toLowerCase()) ||
            course.code.toLowerCase().includes(search.toLowerCase())
        )
    })
    if (loading) {
        return <p className="text-blue-600">Loading courses...</p>
    }
    return (
        <div className="space-y-6">
            {/* Page Heading */}
            <div>
                <h1 className="text-2xl font-bold text-slate-800"> My Courses</h1>
                <p className="mt-2 text-sm text-slate-500">Explore your available courses.</p>
            </div>

            {/* Search */}
            <div className="relative max-w-md">
                <FaSearch className="absolute left-4 top-4 text-slate-400" />
                <input type="text" placeholder="Search by course name or code..." value={search} onChange={(event) => setSearch(event.target.value)} className="w-full rounded-xl border border-slate-200 bg-white py-3 pl-11 pr-4 outline-none focus:border-blue-500" />
            </div>

            {/* Error */}
            {error && (
                <p className="rounded-lg bg-red-50 p-4 text-red-600">{error}</p>
            )}

            {/* Course Cards */}
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
                {filteredCourses.length > 0 ? (
                    filteredCourses.map((course) => (
                        <div key={course.id} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
                            <div className="mb-5 flex items-center justify-between">
                                <div className="rounded-xl bg-blue-100 p-4 text-blue-600">
                                    <FaBookOpen size={25} />
                                </div>
                                <span className="rounded-lg bg-blue-50 px-3 py-2 text-xs font-semibold text-blue-600">{course.code}</span>
                            </div>
                            <h2 className="text-lg font-bold text-slate-800">{course.name}</h2>
                            <p className="mt-3 flex items-center gap-2 text-sm text-slate-500"><FaChalkboardTeacher />{course.instructor}</p>
                            <div className="mt-5 border-t border-slate-100 pt-4">
                                <p className="text-sm text-slate-500">Semester: <span className="font-semibold text-slate-800">{course.semester}</span></p>
                            </div>
                        </div>
                    ))
                ) : (
                    <p className="col-span-full rounded-xl bg-white p-8 text-center text-slate-500">No courses found.</p>
                )}
            </div>
        </div>
    )
}

export default Courses
