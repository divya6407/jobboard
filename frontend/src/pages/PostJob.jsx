import React, { useState } from 'react'
import API from '../api/axios';
import { useNavigate } from 'react-router-dom';
import { AlertCircle, Loader, Briefcase, MapPin, DollarSign, FileText } from 'lucide-react'

const PostJob = () => {
    const [form, setform] = useState({ title: '', company: '', location: '', type: "full-time", salary: 0, description: '' });
    const [error, seterror] = useState("");
    const [loading, setloading] = useState(false);
    const navigate = useNavigate();

    const handlechange = (e) => {
        const { name, value } = e.target;
        setform({ ...form, [name]: value });
    }

    const handlesubmit = async (e) => {
        e.preventDefault();
        seterror("");

        // Validation
        if (!form.title || !form.company || !form.location || !form.description) {
            seterror('Please fill in all required fields');
            return;
        }

        setloading(true);
        try {
            await API.post('/jobs/post-job', form);
            navigate('/dashboard');
        } catch (err) {
            seterror(err.response?.data?.message || 'Failed to post job');
        } finally {
            setloading(false);
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white py-12 px-4">
            <div className="max-w-2xl mx-auto">
                {/* Header */}
                <div className="mb-8">
                    <h1 className="text-4xl font-bold text-gray-900">Post a New Job</h1>
                    <p className="text-gray-600 mt-2">Reach qualified candidates by posting your job opportunity</p>
                </div>

                {/* Card */}
                <div className="card border border-gray-200 p-8 shadow-lg">
                    {/* Error Alert */}
                    {error && (
                        <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg flex gap-3">
                            <AlertCircle size={20} className="text-red-600 flex-shrink-0 mt-0.5" />
                            <p className="text-red-700 text-sm">{error}</p>
                        </div>
                    )}

                    <form onSubmit={handlesubmit} className="space-y-6">
                        {/* Job Title */}
                        <div>
                            <label className="block text-sm font-semibold text-gray-900 mb-2">
                                Job Title <span className="text-red-600">*</span>
                            </label>
                            <div className="relative">
                                <Briefcase className="absolute left-3 top-3 text-gray-400" size={20} />
                                <input
                                    type="text"
                                    name="title"
                                    value={form.title}
                                    onChange={handlechange}
                                    placeholder="e.g., Senior React Developer"
                                    required
                                    className="input-field pl-10"
                                />
                            </div>
                        </div>

                        {/* Company */}
                        <div>
                            <label className="block text-sm font-semibold text-gray-900 mb-2">
                                Company <span className="text-red-600">*</span>
                            </label>
                            <input
                                type="text"
                                name="company"
                                value={form.company}
                                onChange={handlechange}
                                placeholder="Your company name"
                                required
                                className="input-field"
                            />
                        </div>

                        {/* Location */}
                        <div>
                            <label className="block text-sm font-semibold text-gray-900 mb-2">
                                Location <span className="text-red-600">*</span>
                            </label>
                            <div className="relative">
                                <MapPin className="absolute left-3 top-3 text-gray-400" size={20} />
                                <input
                                    type="text"
                                    name="location"
                                    value={form.location}
                                    onChange={handlechange}
                                    placeholder="e.g., New York, USA"
                                    required
                                    className="input-field pl-10"
                                />
                            </div>
                        </div>

                        {/* Job Type and Salary */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {/* Job Type */}
                            <div>
                                <label className="block text-sm font-semibold text-gray-900 mb-2">
                                    Job Type <span className="text-red-600">*</span>
                                </label>
                                <select
                                    name="type"
                                    value={form.type}
                                    onChange={handlechange}
                                    className="input-field"
                                >
                                    <option value="full-time">Full-Time</option>
                                    <option value="part-time">Part-Time</option>
                                    <option value="contract">Contract</option>
                                    <option value="internship">Internship</option>
                                </select>
                            </div>

                            {/* Salary */}
                            <div>
                                <label className="block text-sm font-semibold text-gray-900 mb-2">
                                    Annual Salary (Optional)
                                </label>
                                <div className="relative">
                                    <DollarSign className="absolute left-3 top-3 text-gray-400" size={20} />
                                    <input
                                        type="number"
                                        name="salary"
                                        min="0"
                                        value={form.salary}
                                        onChange={handlechange}
                                        placeholder="0"
                                        className="input-field pl-10"
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Description */}
                        <div>
                            <label className="block text-sm font-semibold text-gray-900 mb-2">
                                Job Description <span className="text-red-600">*</span>
                            </label>
                            <div className="relative">
                                <FileText className="absolute left-3 top-3 text-gray-400" size={20} />
                                <textarea
                                    name="description"
                                    value={form.description}
                                    onChange={handlechange}
                                    placeholder="Describe the role, responsibilities, requirements, and benefits..."
                                    required
                                    rows="6"
                                    className="input-field pl-10 resize-none"
                                />
                            </div>
                            <p className="text-xs text-gray-600 mt-2">
                                {form.description.length} characters
                            </p>
                        </div>

                        {/* Form Actions */}
                        <div className="flex gap-4 pt-4">
                            <button
                                type="submit"
                                disabled={loading}
                                className="flex-1 btn-primary btn-lg flex items-center justify-center gap-2"
                            >
                                {loading ? (
                                    <>
                                        <Loader size={20} className="animate-spin" />
                                        Publishing...
                                    </>
                                ) : (
                                    'Publish Job'
                                )}
                            </button>
                            <button
                                type="button"
                                onClick={() => navigate('/dashboard')}
                                className="flex-1 btn btn-secondary btn-lg"
                            >
                                Cancel
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    )
}

export default PostJob
