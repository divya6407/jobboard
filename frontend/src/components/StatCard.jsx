import React from 'react';
import { Card, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from 'recharts';

export default function StatCard({ title, value, icon: Icon, color = 'blue', trend = null }) {
  const colorClasses = {
    blue: 'bg-blue-50 text-blue-600 border-blue-200',
    green: 'bg-green-50 text-green-600 border-green-200',
    yellow: 'bg-yellow-50 text-yellow-600 border-yellow-200',
    red: 'bg-red-50 text-red-600 border-red-200',
  };

  return (
    <div className={`card border p-6 ${colorClasses[color]}`}>
      <div className="flex justify-between items-start">
        <div>
          <p className="text-gray-600 font-medium text-sm">{title}</p>
          <p className="text-3xl font-bold mt-2">{value}</p>
          {trend && <p className={`text-xs mt-2 ${trend > 0 ? 'text-green-600' : 'text-red-600'}`}>{trend > 0 ? '↑' : '↓'} {Math.abs(trend)}% from last month</p>}
        </div>
        <Icon size={32} className="opacity-20" />
      </div>
    </div>
  );
}
