import React, { useEffect, useState } from 'react'
import API from '../api/axios.js';
import { useParams, Link } from 'react-router-dom'
import { Mail, Loader, AlertCircle, CheckCircle } from 'lucide-react'

const Viewapplicants = () => {
    const [app, setapp] = useState([]);
    const [error, seterror] = useState("");
    const [loading, setloading] = useState(false);
    const [statusUpdateLoading, setstatusUpdateLoading] = useState({});
    const { id } = useParams();

    useEffect(() => {
        setloading(true);
        API.get(`/applications/${id}`)
            .then(({ data }) => setapp(data.data))
            .catch((err) => seterror(err.response?.data?.message || 'Failed to load applicants'))
            .finally(() => setloading(false));
    }, [id]);

    const handleStatusChange = async (applicationId, newStatus) => {
        setstatusUpdateLoading({ ...statusUpdateLoading, [applicationId]: true });
        try {
            await API.patch(`/applications/${applicationId}/status`, { status: newStatus });
            setapp(prev => prev.map(a =>
                a._id === applicationId ? { ...a, status: newStatus } : a
            ));
        } catch (err) {
            seterror(err.response?.data?.message || 'Failed to update status');
        } finally {
            setstatusUpdateLoading({ ...statusUpdateLoading, [applicationId]: false });
        }
    };

    const statusColors = {
        'Applied': 'bg-blue-100 text-blue-800',
        'Interview': 'bg-yellow-100 text-yellow-800',
        'Offer': 'bg-green-100 text-green-800',
        'Rejected': 'bg-red-100 text-red-800',
    };

    const statusOptions = ['Applied', 'Interview', 'Offer', 'Rejected'];

    return (
        <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white py-8">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <div className="flex justify-between items-center mb-8">
                    <div>
                        <h1 className="text-3xl font-bold text-gray-900">Applications</h1>
                        <p className="text-gray-600 mt-2">Manage and review job applications</p>
                    </div>
                    <Link to="/dashboard" className="btn-secondary btn-lg">
                        Back to Dashboard
                    </Link>
                </div>

                {/* Error Alert */}
                {error && (
                    <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg flex gap-3">
                        <AlertCircle size={20} className="text-red-600 flex-shrink-0 mt-0.5" />
                        <p className="text-red-700">{error}</p>
                    </div>
                )}

                {/* Loading State */}
                {loading && (
                    <div className="flex flex-col items-center justify-center py-12">
                        <Loader size={40} className="text-blue-600 animate-spin mb-4" />
                        <p className="text-gray-600 font-medium">Loading applicants...</p>
                    </div>
                )}

                {/* Empty State */}
                {!loading && app.length === 0 && (
                    <div className="card border border-gray-200 p-12 text-center">
                        <Mail size={48} className="mx-auto text-gray-400 mb-4" />
                        <h3 className="text-xl font-semibold text-gray-900 mb-2">No applications yet</h3>
                        <p className="text-gray-600">Applicants will appear here once they apply for this position</p>
                    </div>
                )}

                {/* Applicants List */}
                {!loading && app.length > 0 && (
                    <div className="grid grid-cols-1 gap-4">
                        {app.map((applicant) => (
                            <div key={applicant._id} className="card border border-gray-200 p-6 hover:shadow-lg transition">
                                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
                                    {/* Applicant Info */}
                                    <div className="flex-1">
                                        <h3 className="text-lg font-bold text-gray-900 mb-2">
                                            {applicant.applicant?.name}
                                        </h3>
                                        <div className="flex items-center gap-2 text-gray-600 mb-4">
                                            <Mail size={16} />
                                            <a href={`mailto:${applicant.applicant?.email}`} className="hover:text-blue-600">
                                                {applicant.applicant?.email}
                                            </a>
                                        </div>

                                        {/* Cover Letter */}
                                        {applicant.coverLetter && (
                                            <div className="bg-gray-50 border border-gray-200 rounded p-4 mb-4">
                                                <p className="text-xs font-semibold text-gray-600 mb-2">COVER LETTER</p>
                                                <p className="text-gray-700 text-sm">{applicant.coverLetter}</p>
                                            </div>
                                        )}

                                        {/* Applied Date */}
                                        <p className="text-sm text-gray-500">
                                            Applied on {new Date(applicant.createdAt).toLocaleDateString('en-US', {
                                                year: 'numeric',
                                                month: 'long',
                                                day: 'numeric'
                                            })}
                                        </p>
                                    </div>

                                    {/* Status Management */}
                                    <div className="flex flex-col gap-3 min-w-max">
                                        {/* Current Status Badge */}
                                        <div>
                                            <p className="text-xs font-semibold text-gray-600 mb-2">STATUS</p>
                                            <span className={`badge ${statusColors[applicant.status]}`}>
                                                {applicant.status}
                                            </span>
                                        </div>

                                        {/* Status Update Dropdown */}
                                        <select
                                            value={applicant.status}
                                            onChange={(e) => handleStatusChange(applicant._id, e.target.value)}
                                            disabled={statusUpdateLoading[applicant._id]}
                                            className="input-field text-sm"
                                        >
                                            {statusOptions.map(status => (
                                                <option key={status} value={status}>
                                                    {status}
                                                </option>
                                            ))}
                                        </select>

                                        {/* Update Button */}
                                        <button
                                            onClick={() => handleStatusChange(applicant._id, applicant.status)}
                                            disabled={statusUpdateLoading[applicant._id]}
                                            className="btn-primary btn-sm w-full flex items-center justify-center gap-2"
                                        >
                                            {statusUpdateLoading[applicant._id] ? (
                                                <>
                                                    <Loader size={16} className="animate-spin" />
                                                    Updating...
                                                </>
                                            ) : (
                                                <>
                                                    <CheckCircle size={16} />
                                                    Save Status
                                                </>
                                            )}
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    )
}

export default Viewapplicants

