import { Link } from 'react-router-dom'
import { ArrowRight, Briefcase, Users, TrendingUp, MapPin, Search, Clock } from 'lucide-react'
import { useAuth } from '../context/AuthContext'

export default function Home() {
    const { user } = useAuth()

    return (
        <div className="min-h-screen bg-white">
            {/* Hero Section */}
            <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-20 px-4">
                <div className="max-w-7xl mx-auto text-center">
                    <h1 className="text-5xl md:text-6xl font-bold mb-6">
                        Find Your Dream Job or Perfect Hire
                    </h1>
                    <p className="text-xl md:text-2xl text-blue-100 mb-8 max-w-2xl mx-auto">
                        Connect job seekers with employers. Browse thousands of opportunities or post your next role today.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        {user ? (
                            <>
                                {user.role === 'seeker' ? (
                                    <>
                                        <Link
                                            to="/jobs"
                                            className="btn-primary btn-lg inline-flex items-center justify-center gap-2 bg-white text-blue-600 hover:bg-blue-50"
                                        >
                                            Browse Jobs <ArrowRight size={20} />
                                        </Link>
                                        <Link
                                            to="/dashboard"
                                            className="btn btn-lg bg-blue-700 text-white hover:bg-blue-800 inline-flex items-center justify-center gap-2"
                                        >
                                            My Applications <Users size={20} />
                                        </Link>
                                    </>
                                ) : (
                                    <>
                                        <Link
                                            to="/jobs/post-job"
                                            className="btn-primary btn-lg inline-flex items-center justify-center gap-2 bg-white text-blue-600 hover:bg-blue-50"
                                        >
                                            Post a Job <ArrowRight size={20} />
                                        </Link>
                                        <Link
                                            to="/dashboard"
                                            className="btn btn-lg bg-blue-700 text-white hover:bg-blue-800 inline-flex items-center justify-center gap-2"
                                        >
                                            My Listings <Briefcase size={20} />
                                        </Link>
                                    </>
                                )}
                            </>
                        ) : (
                            <>
                                <Link
                                    to="/register"
                                    className="btn-primary btn-lg inline-flex items-center justify-center gap-2 bg-white text-blue-600 hover:bg-blue-50"
                                >
                                    Get Started <ArrowRight size={20} />
                                </Link>
                                <Link
                                    to="/jobs"
                                    className="btn btn-lg bg-blue-700 text-white hover:bg-blue-800 inline-flex items-center justify-center gap-2"
                                >
                                    Browse Jobs <Search size={20} />
                                </Link>
                            </>
                        )}
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section className="py-20 px-4 bg-gray-50">
                <div className="max-w-7xl mx-auto">
                    <h2 className="text-4xl font-bold text-center mb-16">Why Choose JobBoard?</h2>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {/* Feature 1 */}
                        <div className="card border border-gray-200 p-8 text-center hover:shadow-lg transition">
                            <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                                <Search size={32} className="text-blue-600" />
                            </div>
                            <h3 className="text-xl font-bold mb-3">Easy Search</h3>
                            <p className="text-gray-600">
                                Filter jobs by location, type, and keywords. Find the perfect opportunity in seconds.
                            </p>
                        </div>

                        {/* Feature 2 */}
                        <div className="card border border-gray-200 p-8 text-center hover:shadow-lg transition">
                            <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                                <Users size={32} className="text-green-600" />
                            </div>
                            <h3 className="text-xl font-bold mb-3">Quality Candidates</h3>
                            <p className="text-gray-600">
                                Connect with qualified professionals who are actively looking for opportunities.
                            </p>
                        </div>

                        {/* Feature 3 */}
                        <div className="card border border-gray-200 p-8 text-center hover:shadow-lg transition">
                            <div className="bg-purple-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                                <TrendingUp size={32} className="text-purple-600" />
                            </div>
                            <h3 className="text-xl font-bold mb-3">Track Progress</h3>
                            <p className="text-gray-600">
                                Monitor applications, manage listings, and get real-time updates on opportunities.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Statistics Section */}
            <section className="py-20 px-4 bg-white">
                <div className="max-w-7xl mx-auto">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {/* Stat 1 */}
                        <div className="text-center">
                            <p className="text-5xl font-bold text-blue-600 mb-2">10K+</p>
                            <p className="text-xl text-gray-600">Active Job Listings</p>
                        </div>

                        {/* Stat 2 */}
                        <div className="text-center">
                            <p className="text-5xl font-bold text-green-600 mb-2">50K+</p>
                            <p className="text-xl text-gray-600">Job Seekers</p>
                        </div>

                        {/* Stat 3 */}
                        <div className="text-center">
                            <p className="text-5xl font-bold text-purple-600 mb-2">5K+</p>
                            <p className="text-xl text-gray-600">Successful Hires</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-20 px-4">
                <div className="max-w-4xl mx-auto text-center">
                    <h2 className="text-4xl font-bold mb-6">Ready to Get Started?</h2>
                    <p className="text-lg text-blue-100 mb-8">
                        Join thousands of job seekers and employers on JobBoard. It only takes a minute.
                    </p>

                    {!user && (
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <Link
                                to="/register?role=seeker"
                                className="btn bg-white text-blue-600 hover:bg-blue-50 btn-lg font-bold"
                            >
                                I'm Looking for a Job
                            </Link>
                            <Link
                                to="/register?role=employer"
                                className="btn bg-blue-700 text-white hover:bg-blue-800 btn-lg font-bold"
                            >
                                I'm Hiring
                            </Link>
                        </div>
                    )}
                </div>
            </section>

            {/* Footer */}
            <footer className="bg-gray-900 text-gray-400 py-12 px-4">
                <div className="max-w-7xl mx-auto">
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
                        <div>
                            <h4 className="text-white font-bold mb-4">JobBoard</h4>
                            <p className="text-sm">The platform connecting talented professionals with great opportunities.</p>
                        </div>
                        <div>
                            <h4 className="text-white font-bold mb-4">For Job Seekers</h4>
                            <ul className="space-y-2 text-sm">
                                <li><Link to="/jobs" className="hover:text-white transition">Browse Jobs</Link></li>
                                <li><Link to="/register?role=seeker" className="hover:text-white transition">Create Account</Link></li>
                                <li><a href="#" className="hover:text-white transition">How It Works</a></li>
                            </ul>
                        </div>
                        <div>
                            <h4 className="text-white font-bold mb-4">For Employers</h4>
                            <ul className="space-y-2 text-sm">
                                <li><Link to="/register?role=employer" className="hover:text-white transition">Post a Job</Link></li>
                                <li><a href="#" className="hover:text-white transition">Pricing</a></li>
                                <li><a href="#" className="hover:text-white transition">Recruiting Solutions</a></li>
                            </ul>
                        </div>
                        <div>
                            <h4 className="text-white font-bold mb-4">Company</h4>
                            <ul className="space-y-2 text-sm">
                                <li><a href="#" className="hover:text-white transition">About Us</a></li>
                                <li><a href="#" className="hover:text-white transition">Privacy Policy</a></li>
                                <li><a href="#" className="hover:text-white transition">Terms & Conditions</a></li>
                            </ul>
                        </div>
                    </div>

                    <div className="border-t border-gray-800 pt-8">
                        <p className="text-center text-sm">&copy; 2024 JobBoard. All rights reserved.</p>
                    </div>
                </div>
            </footer>
        </div>
    )
}
