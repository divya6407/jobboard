import { useEffect } from 'react'
import API from '../api/axios.js'
import { useState } from 'react'
import { Link } from 'react-router-dom';
import { Search, ChevronLeft, ChevronRight, Loader } from 'lucide-react';
import JobCard from '../components/JobCard';
import FilterSidebar from '../components/FilterSidebar';

export default function Jobs() {
    const [jobs, setjobs] = useState([]);
    const [total, setotal] = useState(0);
    const [loading, setloading] = useState(false);
    const [filter, setfilter] = useState({ keyword: '', type: '', location: '' });
    const [page, setpage] = useState(1);

    const limit = 10;
    const totalpages = Math.ceil(total / limit);

    useEffect(() => { fetchjobs() }, [filter, page]);

    const fetchjobs = async () => {
        setloading(true);
        try {
            const params = new URLSearchParams();
            if (filter.keyword) params.set('keyword', filter.keyword);
            if (filter.type) params.set('type', filter.type);
            if (filter.location) params.set('location', filter.location);
            params.set('page', page);
            params.set('limit', limit);
            const data = await API.get(`/jobs?${params.toString()}`);
            setjobs(data.data.data);
            setotal(data.data.total);
        }
        catch (err) {
            console.log('failed to load jobs:', err);
        }
        finally {
            setloading(false);
        }
    };

    const handlefilter = (name, value) => {
        setpage(1);
        setfilter({ ...filter, [name]: value });
    };

    const handleClearFilters = () => {
        setpage(1);
        setfilter({ keyword: '', type: '', location: '' });
    };

    return (
        <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white py-8">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header Section */}
                <div className="mb-8">
                    <h1 className="text-4xl font-bold text-gray-900">Find Your Next Opportunity</h1>
                    <p className="text-gray-600 mt-2">{total} jobs found matching your criteria</p>
                </div>

                {/* Main Layout */}
                <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
                    {/* Sidebar - Filters */}
                    <div className="lg:col-span-1">
                        <div className="sticky top-24">
                            <FilterSidebar
                                filters={filter}
                                onFilterChange={handlefilter}
                                onClear={handleClearFilters}
                            />
                        </div>
                    </div>

                    {/* Main Content - Job Listings */}
                    <div className="lg:col-span-3">
                        {loading && (
                            <div className="flex flex-col items-center justify-center py-12">
                                <Loader size={40} className="text-blue-600 animate-spin mb-4" />
                                <p className="text-gray-600 font-medium">Loading jobs...</p>
                            </div>
                        )}

                        {!loading && jobs.length === 0 && (
                            <div className="card border border-gray-200 p-12 text-center">
                                <Search size={48} className="mx-auto text-gray-400 mb-4" />
                                <h3 className="text-xl font-semibold text-gray-900 mb-2">No jobs found</h3>
                                <p className="text-gray-600">Try adjusting your filters or search keywords</p>
                            </div>
                        )}

                        {!loading && jobs.length > 0 && (
                            <>
                                {/* Job Cards */}
                                <div className="space-y-4 mb-8">
                                    {jobs.map((job) => (
                                        <JobCard key={job._id} job={job} />
                                    ))}
                                </div>

                                {/* Pagination */}
                                {totalpages > 1 && (
                                    <div className="flex justify-between items-center p-6 bg-white border border-gray-200 rounded-lg">
                                        <button
                                            onClick={() => setpage(p => p - 1)}
                                            disabled={page === 1}
                                            className="flex items-center gap-2 px-4 py-2 rounded-lg border border-gray-300 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition font-medium"
                                        >
                                            <ChevronLeft size={18} />
                                            Previous
                                        </button>

                                        <div className="flex items-center gap-2">
                                            <span className="text-sm text-gray-600">
                                                Page <span className="font-semibold">{page}</span> of <span className="font-semibold">{totalpages}</span>
                                            </span>
                                        </div>

                                        <button
                                            onClick={() => setpage(p => p + 1)}
                                            disabled={page === totalpages}
                                            className="flex items-center gap-2 px-4 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition font-medium"
                                        >
                                            Next
                                            <ChevronRight size={18} />
                                        </button>
                                    </div>
                                )}
                            </>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}