import React from 'react'
import { useState, useEffect } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import API from '../api/axios';
import { ChevronLeft, MapPin, Briefcase, DollarSign, Send, Loader, AlertCircle, CheckCircle } from 'lucide-react'

const JobDetail = () => {
    const { id } = useParams();
    const { user } = useAuth();
    const navigate = useNavigate();

    const [job, setjob] = useState(null);
    const [loading, setloading] = useState(false);
    const [cover, setcover] = useState(null);
    const [applying, setapplying] = useState(false);
    const [applied, setapplied] = useState(false);
    const [msg, setmsg] = useState({ text: '', isError: false });

    useEffect(() => {
        setloading(true);
        API.get(`/jobs/${id}`)
            .then((data) => { setjob(data.data.data); })
            .catch(() => setmsg({ text: 'Job not found', isError: true }))
            .finally(() => setloading(false));
    }, [id]);

  const handleapply = async () => {
    if (!user) return navigate('/login');
    if (!cover) return setmsg({ text: 'Please upload a resume', isError: true });

    setapplying(true);
    setmsg({ text: '', isError: false });
    try {
      const formData = new FormData();
      formData.append('resume', cover);
      await API.post(`/applications/${id}`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      setapplied(true);
      setmsg({ text: 'Application submitted successfully!', isError: false });
    } catch (err) {
      setmsg({ text: err.response?.data?.message || 'Failed to apply', isError: true });
    } finally {
      setapplying(false);
    }
  };

 
    if (loading) return (
        <div className="min-h-screen flex items-center justify-center">
            <Loader size={40} className="text-blue-600 animate-spin" />
        </div>
    );

    if (!job) return (
        <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white flex items-center justify-center">
            <div className="card border border-gray-200 p-12 text-center">
                <AlertCircle size={48} className="mx-auto text-gray-400 mb-4" />
                <h3 className="text-xl font-semibold text-gray-900 mb-2">Job not found</h3>
                <Link to="/jobs" className="btn-primary btn-lg inline-block mt-4">
                    Back to Jobs
                </Link>
            </div>
        </div>
    );

    return (
        <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white py-8">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Back Button */}
                <Link to="/jobs" className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-700 font-medium mb-8">
                    <ChevronLeft size={20} />
                    Back to Jobs
                </Link>

                {/* Job Header Card */}
                <div className="card border border-gray-200 p-8 mb-8">
                    <h1 className="text-4xl font-bold text-gray-900 mb-2">{job.title}</h1>
                    <p className="text-xl text-gray-600 mb-6">{job.company}</p>

                    {/* Job Meta Information */}
                    <div className="flex flex-wrap gap-6 mb-6">
                        <div className="flex items-center gap-2 text-gray-600">
                            <MapPin size={20} className="text-blue-600" />
                            <span>{job.location}</span>
                        </div>
                        <div className="flex items-center gap-2 text-gray-600">
                            <Briefcase size={20} className="text-blue-600" />
                            <span className="capitalize">{job.type}</span>
                        </div>
                        {job.salary && (
                            <div className="flex items-center gap-2 text-gray-600">
                                <DollarSign size={20} className="text-green-600" />
                                <span>${job.salary.toLocaleString()}/year</span>
                            </div>
                        )}
                    </div>

                    {/* Status Badge */}
                    <div className="flex items-center gap-2">
                        {job.isOpen ? (
                            <span className="badge bg-green-100 text-green-800">🟢 Open to Applications</span>
                        ) : (
                            <span className="badge bg-gray-100 text-gray-800">🔴 Closed</span>
                        )}
                    </div>
                </div>

                {/* Main Content */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Job Description */}
                    <div className="lg:col-span-2">
                        <div className="card border border-gray-200 p-8">
                            <h2 className="text-2xl font-bold text-gray-900 mb-4">About this role</h2>
                            <div className="prose prose-sm max-w-none text-gray-600 whitespace-pre-wrap">
                                {job.description}
                            </div>
                        </div>
                    </div>

                    {/* Apply Section */}
                    <div className="lg:col-span-1">
                        {/* Message Alert */}
                        {msg.text && (
                            <div className={`card border p-4 mb-6 flex gap-3 ${msg.isError ? 'bg-red-50 border-red-200' : 'bg-green-50 border-green-200'}`}>
                                {msg.isError ? (
                                    <AlertCircle size={20} className="text-red-600 flex-shrink-0 mt-0.5" />
                                ) : (
                                    <CheckCircle size={20} className="text-green-600 flex-shrink-0 mt-0.5" />
                                )}
                                <p className={msg.isError ? 'text-red-700 text-sm' : 'text-green-700 text-sm'}>
                                    {msg.text}
                                </p>
                            </div>
                        )}

                        {/* Not Logged In */}
                        {!user && (
                            <div className="card border border-blue-200 bg-blue-50 p-8 sticky top-24">
                                <p className="text-gray-900 font-semibold mb-4">Sign in to apply for this job</p>
                                <Link to="/login" className="btn-primary btn-lg w-full text-center">
                                    Sign In Now
                                </Link>
                            </div>
                        )}

                        {/* Apply Form */}
              <div className="card border border-gray-200 p-8 sticky top-24">
                <h3 className="text-lg font-bold text-gray-900 mb-4">Apply for this role</h3>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Upload Resume (PDF, DOC, DOCX — max 5MB)
                </label>
                <input
                  type="file"
                  accept=".pdf,.doc,.docx"
                  onChange={(e) => setcover(e.target.files[0])}
                  className="input-field mb-4"
                />
                {cover && (
                  <p className="text-sm text-green-600 mb-4">✅ {cover.name}</p>
                )}
                <button
                  onClick={handleapply}
                  disabled={applying}
                  className="btn-primary btn-lg w-full flex items-center justify-center gap-2"
                >
                  {applying ? (
                    <><Loader size={20} className="animate-spin" />Submitting...</>
                  ) : (
                    <><Send size={20} />Submit Application</>
                  )}
                </button>
              </div>

                        {/* Already Applied */}
                        {applied && (
                            <div className="card border border-green-200 bg-green-50 p-8 sticky top-24 text-center">
                                <CheckCircle size={40} className="mx-auto text-green-600 mb-4" />
                                <h3 className="text-lg font-bold text-green-900 mb-4">Application Submitted!</h3>
                                <p className="text-green-800 text-sm mb-6">We've received your application. Check your dashboard to track its status.</p>
                                <Link to="/dashboard" className="btn-success btn-lg w-full text-center">
                                    View My Applications
                                </Link>
                            </div>
                        )}

                        {/* Job Closed */}
                        {user?.role === 'seeker' && !job.isOpen && (
                            <div className="card border border-gray-200 bg-gray-50 p-8 sticky top-24 text-center">
                                <AlertCircle size={40} className="mx-auto text-gray-600 mb-4" />
                                <p className="text-gray-900 font-semibold">This job is no longer accepting applications</p>
                            </div>
                        )}

                        {/* Posted By Info */}
                        <div className="card border border-gray-200 p-8 mt-6">
                            <h3 className="text-sm font-semibold text-gray-900 mb-2">Posted by</h3>
                            <p className="text-gray-900 font-medium">{job.postedBy?.name}</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default JobDetail
