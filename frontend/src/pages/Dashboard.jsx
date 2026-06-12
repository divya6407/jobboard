import React, { useEffect, useState } from 'react'
import { useAuth } from '../context/AuthContext.jsx'
import API from '../api/axios.js';
import { Link } from 'react-router-dom'
import { Plus, Trash2, Users, MapPin, Briefcase, Calendar, Loader } from 'lucide-react'
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts'
import StatCard from '../components/StatCard'

function Employerview() {
    const [jobs, setjobs] = useState([]);
    const [loading, setloading] = useState(false);

    useEffect(() => {
        setloading(true);
        API.get('/jobs/my-jobs')
            .then(({ data }) => setjobs(data.data))
            .catch((err) => console.error('Failed to load jobs:', err))
            .finally(() => setloading(false));
    }, []);

    const handleDelete = async (jobId) => {
        if (!window.confirm('Are you sure you want to delete this job listing?')) return;
        try {
            await API.delete(`/jobs/${jobId}`);
            setjobs((prev) => prev.filter((j) => j._id !== jobId));
        } catch (err) {
            console.error('Failed to delete job:', err);
        }
    };

    const stats = [
        { title: 'Total Listings', value: jobs.length, icon: Briefcase, color: 'blue' },
        { title: 'Active Jobs', value: jobs.filter(j => j.isOpen).length, icon: MapPin, color: 'green' },
        { title: 'Total Applications', value: jobs.reduce((sum, j) => sum + (j.applicants?.length || 0), 0), icon: Users, color: 'yellow' },
    ];

    return (
        <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white py-8">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-gray-900">My Job Listings</h1>
                    <p className="text-gray-600 mt-2">Manage and track your job postings</p>
                </div>

                {/* Statistics */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                    {stats.map((stat, idx) => (
                        <StatCard key={idx} {...stat} />
                    ))}
                </div>

                {/* Add New Job Button */}
                <div className="mb-8">
                    <Link
                        to="/jobs/post-job"
                        className="btn-primary btn-lg inline-flex items-center gap-2"
                    >
                        <Plus size={20} />
                        Post New Job
                    </Link>
                </div>

                {/* Loading State */}
                {loading && (
                    <div className="flex flex-col items-center justify-center py-12">
                        <Loader size={40} className="text-blue-600 animate-spin mb-4" />
                        <p className="text-gray-600 font-medium">Loading your listings...</p>
                    </div>
                )}

                {/* Empty State */}
                {!loading && jobs.length === 0 && (
                    <div className="card border border-gray-200 p-12 text-center">
                        <Briefcase size={48} className="mx-auto text-gray-400 mb-4" />
                        <h3 className="text-xl font-semibold text-gray-900 mb-2">No job listings yet</h3>
                        <p className="text-gray-600 mb-6">Start posting jobs to find the perfect candidates</p>
                        <Link to="/jobs/post-job" className="btn-primary btn-lg inline-flex items-center gap-2">
                            <Plus size={20} />
                            Create Your First Job
                        </Link>
                    </div>
                )}

                {/* Job Listings */}
                {!loading && jobs.length > 0 && (
                    <div className="grid grid-cols-1 gap-4">
                        {jobs.map((job) => (
                            <div key={job._id} className="card border border-gray-200 p-6 hover:shadow-lg transition">
                                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                                    <div className="flex-1">
                                        <h3 className="text-lg font-bold text-gray-900">{job.title}</h3>
                                        <div className="mt-2 flex flex-wrap gap-3 text-sm text-gray-600">
                                            <div className="flex items-center gap-1">
                                                <MapPin size={16} />
                                                {job.location}
                                            </div>
                                            <div className="flex items-center gap-1">
                                                <Briefcase size={16} />
                                                {job.type}
                                            </div>
                                            <div className="flex items-center gap-1">
                                                <Users size={16} />
                                                {job.applicants?.length || 0} applicants
                                            </div>
                                        </div>
                                        <div className="mt-3 flex gap-2">
                                            <span className={`badge ${job.isOpen ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'}`}>
                                                {job.isOpen ? '🟢 Open' : '🔴 Closed'}
                                            </span>
                                        </div>
                                    </div>

                                    <div className="flex flex-col gap-2 w-full md:w-auto">
                                        <Link
                                            to={`/applications/${job._id}`}
                                            className="btn-primary btn-sm text-center"
                                        >
                                            View Applicants
                                        </Link>
                                        <button
                                            onClick={() => handleDelete(job._id)}
                                            className="btn btn-danger btn-sm flex items-center justify-center gap-2"
                                        >
                                            <Trash2 size={16} />
                                            Delete
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}

function Seekerview() {
    const [app, setapp] = useState([]);
    const [stats, setstats] = useState([]);
    const [loading, setloading] = useState(false);

    useEffect(() => {
        setloading(true);
        API.get('/applications/my')
            .then(({ data }) => { setapp(data.data); setstats(data.stats) })
            .catch((err) => console.error('Failed to load applications:', err))
            .finally(() => setloading(false));
    }, []);

    const statsmap = stats.reduce((acc, s) => ({ ...acc, [s._id]: s.count }), {});

    // Prepare data for pie chart
    const chartData = [
        { name: 'Applied', value: statsmap['Applied'] || 0, color: '#3b82f6' },
        { name: 'Interview', value: statsmap['Interview'] || 0, color: '#fbbf24' },
        { name: 'Offer', value: statsmap['Offer'] || 0, color: '#10b981' },
        { name: 'Rejected', value: statsmap['Rejected'] || 0, color: '#ef4444' },
    ].filter(item => item.value > 0);

    const statCards = [
        { title: 'Applications Submitted', value: statsmap['Applied'] || 0, icon: Briefcase, color: 'blue' },
        { title: 'Interview Calls', value: statsmap['Interview'] || 0, icon: Calendar, color: 'warning' },
        { title: 'Offers Received', value: statsmap['Offer'] || 0, icon: Users, color: 'success' },
        { title: 'Rejected', value: statsmap['Rejected'] || 0, icon: Briefcase, color: 'red' },
    ];

    const statusColors = {
        'Applied': 'bg-blue-100 text-blue-800',
        'Interview': 'bg-yellow-100 text-yellow-800',
        'Offer': 'bg-green-100 text-green-800',
        'Rejected': 'bg-red-100 text-red-800',
    };

    return (
        <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white py-8">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-gray-900">My Applications</h1>
                    <p className="text-gray-600 mt-2">Track your job applications and opportunities</p>
                </div>

                {/* Statistics Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                    {statCards.map((stat, idx) => (
                        <StatCard key={idx} {...stat} />
                    ))}
                </div>

                {/* Charts and Applications */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Pie Chart */}
                    {chartData.length > 0 && (
                        <div className="card border border-gray-200 p-6">
                            <h3 className="text-lg font-bold text-gray-900 mb-6">Status Distribution</h3>
                            <ResponsiveContainer width="100%" height={300}>
                                <PieChart>
                                    <Pie
                                        data={chartData}
                                        cx="50%"
                                        cy="50%"
                                        labelLine={false}
                                        label={({ name, value }) => `${name}: ${value}`}
                                        outerRadius={100}
                                        fill="#8884d8"
                                        dataKey="value"
                                    >
                                        {chartData.map((entry, index) => (
                                            <Cell key={`cell-${index}`} fill={entry.color} />
                                        ))}
                                    </Pie>
                                    <Tooltip />
                                </PieChart>
                            </ResponsiveContainer>
                        </div>
                    )}

                    {/* Applications List */}
                    <div className="lg:col-span-2">
                        {loading && (
                            <div className="flex flex-col items-center justify-center py-12">
                                <Loader size={40} className="text-blue-600 animate-spin mb-4" />
                                <p className="text-gray-600 font-medium">Loading applications...</p>
                            </div>
                        )}

                        {!loading && app.length === 0 && (
                            <div className="card border border-gray-200 p-12 text-center">
                                <Briefcase size={48} className="mx-auto text-gray-400 mb-4" />
                                <h3 className="text-xl font-semibold text-gray-900 mb-2">No applications yet</h3>
                                <p className="text-gray-600 mb-6">Start applying to jobs to see them here</p>
                                <Link to="/jobs" className="btn-primary btn-lg inline-flex items-center gap-2">
                                    <Plus size={20} />
                                    Browse Jobs
                                </Link>
                            </div>
                        )}

                        {!loading && app.length > 0 && (
                            <div className="space-y-4">
                                {app.map((application) => (
                                    <div key={application._id} className="card border border-gray-200 p-5 hover:shadow-md transition">
                                        <div className="flex justify-between items-start mb-3">
                                            <div>
                                                <Link to={`/jobs/${application.job?._id}`} className="text-lg font-bold text-blue-600 hover:text-blue-700">
                                                    {application.job?.title}
                                                </Link>
                                                <p className="text-gray-600 text-sm mt-1">{application.job?.company} • {application.job?.location}</p>
                                            </div>
                                            <span className={`badge ${statusColors[application.status]}`}>
                                                {application.status}
                                            </span>
                                        </div>

                                        <div className="flex items-center gap-2 text-xs text-gray-500">
                                            <Calendar size={14} />
                                            Applied {new Date(application.createdAt).toLocaleDateString()}
                                        </div>

                                        {application.coverLetter && (
                                            <p className="text-sm text-gray-600 mt-3 line-clamp-2">{application.coverLetter}</p>
                                        )}
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}

export default function Dashboard() {
    const { user } = useAuth();
    return (
        <div>
            {user.role === 'seeker' ? <Seekerview /> : <Employerview />}
        </div>
    )
}

