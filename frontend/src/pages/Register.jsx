import { useState } from "react";
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'
import { AlertCircle, Loader, Mail, Lock, User, Briefcase, Search } from 'lucide-react'

export default function Register() {
    const [form, setform] = useState({ name: '', email: '', password: '', confirmPassword: '', role: 'seeker' });
    const [error, seterror] = useState("");
    const [loading, setloading] = useState(false);
    const { register } = useAuth();
    const navigate = useNavigate();

    const handlechange = (e) => {
        setform({ ...form, [e.target.name]: e.target.value });
    }

    const handleRoleChange = (role) => {
        setform({ ...form, role })
    }

    const handlesubmit = async (e) => {
        e.preventDefault();
        seterror("");

        if (form.password !== form.confirmPassword) {
            seterror('Passwords do not match');
            return;
        }

        if (form.password.length < 6) {
            seterror('Password must be at least 6 characters');
            return;
        }

        setloading(true);
        try {
            await register(form);
            navigate('/dashboard');
        }
        catch (err) {
            seterror(err.response?.data?.message || 'Registration failed');
        }
        finally {
            setloading(false);
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-12 px-4">
            <div className="max-w-md mx-auto">
                {/* Card */}
                <div className="card border border-gray-200 p-8 shadow-xl">
                    {/* Header */}
                    <div className="text-center mb-8">
                        <h2 className="text-3xl font-bold text-gray-900">Create Account</h2>
                        <p className="text-gray-600 mt-2">Join JobBoard today</p>
                    </div>

                    {/* Error Alert */}
                    {error && (
                        <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg flex gap-3">
                            <AlertCircle size={20} className="text-red-600 flex-shrink-0 mt-0.5" />
                            <p className="text-red-700 text-sm">{error}</p>
                        </div>
                    )}

                    {/* Form */}
                    <form onSubmit={handlesubmit} className="space-y-5">
                        {/* Name */}
                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-2">
                                Full Name
                            </label>
                            <div className="relative">
                                <User className="absolute left-3 top-3 text-gray-400" size={20} />
                                <input
                                    type='text'
                                    name='name'
                                    value={form.name}
                                    onChange={handlechange}
                                    placeholder="Enter your full name"
                                    required
                                    className="input-field pl-10"
                                />
                            </div>
                        </div>

                        {/* Email */}
                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-2">
                                Email Address
                            </label>
                            <div className="relative">
                                <Mail className="absolute left-3 top-3 text-gray-400" size={20} />
                                <input
                                    type='email'
                                    name='email'
                                    value={form.email}
                                    onChange={handlechange}
                                    placeholder="Enter your email"
                                    required
                                    className="input-field pl-10"
                                />
                            </div>
                        </div>

                        {/* Password */}
                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-2">
                                Password
                            </label>
                            <div className="relative">
                                <Lock className="absolute left-3 top-3 text-gray-400" size={20} />
                                <input
                                    type="password"
                                    name="password"
                                    value={form.password}
                                    onChange={handlechange}
                                    placeholder="Create a password"
                                    required
                                    className="input-field pl-10"
                                />
                            </div>
                            <p className="text-xs text-gray-600 mt-1">Minimum 6 characters</p>
                        </div>

                        {/* Confirm Password */}
                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-2">
                                Confirm Password
                            </label>
                            <div className="relative">
                                <Lock className="absolute left-3 top-3 text-gray-400" size={20} />
                                <input
                                    type="password"
                                    name="confirmPassword"
                                    value={form.confirmPassword}
                                    onChange={handlechange}
                                    placeholder="Confirm your password"
                                    required
                                    className="input-field pl-10"
                                />
                            </div>
                        </div>

                        {/* Role Selection */}
                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-3">
                                I am a:
                            </label>
                            <div className="grid grid-cols-2 gap-3">
                                <button
                                    type="button"
                                    onClick={() => handleRoleChange('seeker')}
                                    className={`p-4 rounded-lg border-2 transition flex flex-col items-center gap-2 ${
                                        form.role === 'seeker'
                                            ? 'border-blue-600 bg-blue-50'
                                            : 'border-gray-200 bg-white hover:border-gray-300'
                                    }`}
                                >
                                    <Search size={24} />
                                    <span className="font-semibold text-sm">Job Seeker</span>
                                </button>
                                <button
                                    type="button"
                                    onClick={() => handleRoleChange('employer')}
                                    className={`p-4 rounded-lg border-2 transition flex flex-col items-center gap-2 ${
                                        form.role === 'employer'
                                            ? 'border-blue-600 bg-blue-50'
                                            : 'border-gray-200 bg-white hover:border-gray-300'
                                    }`}
                                >
                                    <Briefcase size={24} />
                                    <span className="font-semibold text-sm">Employer</span>
                                </button>
                            </div>
                        </div>

                        {/* Submit Button */}
                        <button
                            type='submit'
                            disabled={loading}
                            className="w-full btn-primary btn-lg mt-6 flex items-center justify-center gap-2"
                        >
                            {loading ? (
                                <>
                                    <Loader size={20} className="animate-spin" />
                                    Creating account...
                                </>
                            ) : (
                                'Create Account'
                            )}
                        </button>
                    </form>

                    {/* Divider */}
                    <div className="relative my-6">
                        <div className="absolute inset-0 flex items-center">
                            <div className="w-full border-t border-gray-300"></div>
                        </div>
                        <div className="relative flex justify-center text-sm">
                            <span className="px-2 bg-white text-gray-600">Already have an account?</span>
                        </div>
                    </div>

                    {/* Login Link */}
                    <Link
                        to="/login"
                        className="w-full btn btn-secondary btn-lg text-center"
                    >
                        Sign In Instead
                    </Link>
                </div>
            </div>
        </div>
    )
}