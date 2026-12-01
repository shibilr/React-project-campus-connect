import React, { useEffect, useState } from 'react'
import { FaUserCircle, FaSearch, FaTrash, FaPaperPlane, FaUsers } from 'react-icons/fa'
import { useOutletContext } from 'react-router-dom'
import API from '../services/api'

function Community() {
    const { student } = useOutletContext()
    const [posts, setPosts] = useState([])
    const [content, setContent] = useState('')
    const [search, setSearch] = useState('')
    const [loading, setLoading] = useState(true)
    const [posting, setPosting] = useState(false)
    const [error, setError] = useState('')

    // Fetch all community posts
    const fetchPosts = async () => {
        try {
            const response = await API.get('/posts')
            const sortedPosts = response.data.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
            setPosts(sortedPosts)
        } catch (error) {
            console.error(error)
            setError('Unable to load community posts.')
        } finally {
            setLoading(false)
        }
    }
    useEffect(() => {
        fetchPosts()
    }, [])

    // Create a new post
    const handlePost = async (event) => {
        event.preventDefault()
        if (!content.trim()) {
            alert('Please write something before posting.')
            return
        }
        setPosting(true)
        try {
            const newPost = {
                studentId: String(student.id),
                studentName: student.studentName,
                profileImage: student.profileImage || null,
                content: content.trim(),
                createdAt: new Date().toISOString()
            }

            const response = await API.post('/posts', newPost)
            setPosts((previousPosts) => [
                response.data,
                ...previousPosts
            ])
            setContent('')
            setError('')
        } catch (error) {
            console.error(error)
            setError('Unable to publish your post.')
        } finally {
            setPosting(false)
        }
    }

    // Delete your own post
    const handleDelete = async (postId) => {
        const confirmed = window.confirm('Are you sure you want to delete this post?')
        if (!confirmed) return
        try {
            await API.delete(`/posts/${postId}`)
            setPosts((previousPosts) =>
                previousPosts.filter(
                    (post) => post.id !== postId
                )
            )
        } catch (error) {
            console.error(error)
            setError('Unable to delete the post.')
        }
    }

    // Search posts
    const filteredPosts = posts.filter((post) => {
        const postContent = post.content || ''
        const authorName = post.studentName || ''
        return (
            postContent.toLowerCase().includes(
                search.toLowerCase()
            ) || authorName.toLowerCase().includes(search.toLowerCase())
        )
    })

    // Format date
    const formatDate = (date) => {
        if (!date) return ''
        return new Date(date).toLocaleString('en-IN', {
            dateStyle: 'medium',
            timeStyle: 'short'
        })
    }

    if (!student) {
        return <p>Please log in to access the community.</p>
    }

    return (
        <div className="mx-auto max-w-4xl space-y-6">
            {/* Heading */}
            <div>
                <h1 className="text-2xl font-bold text-slate-800">Student Community</h1>
                <p className="mt-2 text-sm text-slate-500">Connect, communicate and share your thoughts with other students.</p>
            </div>

            {/* Create Post */}
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <div className="mb-5 flex items-center gap-3">
                    <div className="h-12 w-12 overflow-hidden rounded-full">
                        {student.profileImage ? (
                            <img src={student.profileImage} alt="Profile" className="h-full w-full object-cover" />
                        ) : (
                            <FaUserCircle size={48} className="text-slate-300" />
                        )}
                    </div>
                    <div>
                        <h3 className="font-semibold text-slate-800"> {student.studentName}</h3>
                        <p className="text-xs text-slate-500"> Share something with your campus</p>
                    </div>
                </div>

                <form onSubmit={handlePost}>
                    <textarea value={content} onChange={(event) => setContent(event.target.value)} placeholder="What's happening on campus?" rows="4" maxLength="1000" className="w-full resize-none rounded-xl border border-slate-200 p-4 text-sm outline-none focus:border-blue-500" />
                    <div className="mt-4 flex items-center justify-between">
                        <p className="text-xs text-slate-400"> {content.length}/1000 characters</p>
                        <button type="submit" disabled={posting || !content.trim()} className="flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"><FaPaperPlane />{posting ? 'Publishing...' : 'Publish Post'}</button>
                    </div>
                </form>
            </div>

            {/* Search Posts */}
            <div className="relative">
                <FaSearch className="absolute left-4 top-4 text-slate-400" />
                <input type="text" value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search posts or students..." className="w-full rounded-xl border border-slate-200 bg-white py-3 pl-11 pr-4 outline-none focus:border-blue-500" />
            </div>

            {/* Error Message */}
            {error && (
                <p className="rounded-lg bg-red-50 p-4 text-sm text-red-600">{error}</p>
            )}

            {/* Posts Heading */}
            <div className="flex items-center justify-between">
                <h2 className="text-lg font-bold text-slate-800"> Community Posts</h2>
                <span className="text-sm text-slate-500">{filteredPosts.length} Posts</span>
            </div>

            {/* Loading */}
            {loading ? (
                <p className="py-10 text-center text-blue-600">Loading community posts...</p>
            ) : filteredPosts.length > 0 ? (
                <div className="space-y-5">
                    {filteredPosts.map((post) => (
                        <div key={post.id} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                            {/* Post Header */}
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-3">
                                    <div className="h-12 w-12 overflow-hidden rounded-full">
                                        {post.profileImage ? (
                                            <img src={post.profileImage} alt={post.studentName} className="h-full w-full object-cover" />
                                        ) : (
                                            <FaUserCircle size={48} className="text-slate-300" />
                                        )}
                                    </div>
                                    <div>
                                        <h3 className="font-semibold text-slate-800"> {post.studentName}</h3>
                                        <p className="text-xs text-slate-400"> {formatDate(post.createdAt)}</p>
                                    </div>
                                </div>

                                {/* Delete Button - Own Posts Only */}
                                {String(post.studentId) === String(student.id) && (
                                    <button onClick={() => handleDelete(post.id)} className="rounded-lg p-3 text-red-500 hover:bg-red-50" title="Delete post"> <FaTrash /></button>
                                )}
                            </div>

                            {/* Post Content */}
                            <div className="mt-5 border-t border-slate-100 pt-5">
                                <p className="whitespace-pre-wrap text-sm leading-7 text-slate-700">{post.content}</p>
                            </div>
                        </div>
                    ))}
                </div>
            ) : (
                <div className="rounded-2xl bg-white p-12 text-center">
                    <FaUsers className="mx-auto mb-4 text-4xl text-slate-300" />
                    <h3 className="font-semibold text-slate-700">No posts found</h3>
                    <p className="mt-2 text-sm text-slate-500">Be the first to share something with your campus!</p>
                </div>
            )}
        </div>
    )
}

export default Community