import React from 'react';
import { MapPin, DollarSign, Clock, ExternalLink } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function JobCard({ job, onApply }) {
  const jobTypeColors = {
    'full-time': 'bg-blue-100 text-blue-800',
    'part-time': 'bg-purple-100 text-purple-800',
    'contract': 'bg-orange-100 text-orange-800',
    'internship': 'bg-green-100 text-green-800',
  };

  const jobTypeIcons = {
    'full-time': '💼',
    'part-time': '⏰',
    'contract': '📋',
    'internship': '🎓',
  };

  return (
    <div className="card p-6 border border-gray-200 hover:shadow-lg transition">
      <div className="flex justify-between items-start mb-4">
        <div className="flex-1">
          <h3 className="text-xl font-bold text-gray-900 hover:text-blue-600 transition">
            <Link to={`/jobs/${job._id}`}>{job.title}</Link>
          </h3>
          <p className="text-gray-600 font-medium">{job.company}</p>
        </div>
        <button className="text-gray-400 hover:text-gray-600 transition p-2">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 5a2 2 0 012-2h6a2 2 0 012 2v12a2 2 0 01-2 2H7a2 2 0 01-2-2V5z" />
          </svg>
        </button>
      </div>

      <div className="flex flex-wrap gap-3 mb-4">
        <span className={`badge ${jobTypeColors[job.type]}`}>
          <span className="mr-1">{jobTypeIcons[job.type]}</span>
          {job.type}
        </span>
        {job.isOpen && <span className="badge bg-green-100 text-green-800">🟢 Open</span>}
        {!job.isOpen && <span className="badge bg-gray-100 text-gray-800">🔴 Closed</span>}
      </div>

      <div className="flex flex-col gap-2 mb-4 text-sm text-gray-600">
        <div className="flex items-center gap-2">
          <MapPin size={16} />
          <span>{job.location}</span>
        </div>
        {job.salary && (
          <div className="flex items-center gap-2">
            <DollarSign size={16} />
            <span>${job.salary.toLocaleString()}/year</span>
          </div>
        )}
      </div>

      <p className="text-gray-600 text-sm line-clamp-2 mb-4">{job.description}</p>

      <div className="flex gap-2">
        <button
          onClick={() => onApply?.(job._id)}
          className="flex-1 btn-primary btn-sm"
        >
          Quick Apply
        </button>
        <Link
          to={`/jobs/${job._id}`}
          className="flex-1 btn btn-sm bg-gray-100 text-gray-800 hover:bg-gray-200 flex items-center justify-center gap-2"
        >
          Details <ExternalLink size={16} />
        </Link>
      </div>
    </div>
  );
}
