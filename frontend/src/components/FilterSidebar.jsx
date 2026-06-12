import React from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

export default function FilterSidebar({ filters, onFilterChange, onClear }) {
  return (
    <div className="card border border-gray-200 p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-lg font-bold text-gray-900">Filters</h2>
        <button
          onClick={onClear}
          className="text-sm text-blue-600 hover:text-blue-700 font-medium"
        >
          Clear All
        </button>
      </div>

      {/* Keyword Filter */}
      <div className="mb-6">
        <label className="block text-sm font-semibold text-gray-900 mb-2">
          Keyword
        </label>
        <input
          type="text"
          name="keyword"
          value={filters.keyword}
          onChange={(e) => onFilterChange(e.target.name, e.target.value)}
          placeholder="Search jobs..."
          className="input-field text-sm"
        />
      </div>

      {/* Job Type Filter */}
      <div className="mb-6">
        <label className="block text-sm font-semibold text-gray-900 mb-2">
          Job Type
        </label>
        <select
          name="type"
          value={filters.type}
          onChange={(e) => onFilterChange(e.target.name, e.target.value)}
          className="input-field text-sm"
        >
          <option value="">All Types</option>
          <option value="full-time">Full-Time</option>
          <option value="part-time">Part-Time</option>
          <option value="contract">Contract</option>
          <option value="internship">Internship</option>
        </select>
      </div>

      {/* Location Filter */}
      <div className="mb-6">
        <label className="block text-sm font-semibold text-gray-900 mb-2">
          Location
        </label>
        <input
          type="text"
          name="location"
          value={filters.location}
          onChange={(e) => onFilterChange(e.target.name, e.target.value)}
          placeholder="Enter location..."
          className="input-field text-sm"
        />
      </div>

      {/* Experience Level (Future) */}
      <div className="pt-4 border-t border-gray-200">
        <p className="text-xs text-gray-500 font-medium">More filters coming soon</p>
      </div>
    </div>
  );
}
