import React from 'react';
import { FaUserEdit, FaWrench, FaListAlt, FaBrain } from 'react-icons/fa';

const QuickActionButton = ({ icon, label }) => (
    <button className="flex-1 flex flex-col items-center justify-center p-4 bg-white rounded-xl shadow-lg hover:shadow-xl hover:bg-indigo-50 transition-all duration-300 text-gray-700">
        {icon}
        <span className="mt-2 text-sm font-semibold">{label}</span>
    </button>
);

const QuickActions = () => (
    <div className="mb-6 grid grid-cols-2 md:grid-cols-4 gap-4">
        <QuickActionButton icon={<FaUserEdit size={24} className="text-indigo-500" />} label="Update Profile" />
        <QuickActionButton icon={<FaWrench size={24} className="text-green-500" />} label="Update Skills" />
        <QuickActionButton icon={<FaListAlt size={24} className="text-blue-500" />} label="View All Internships" />
        <QuickActionButton icon={<FaBrain size={24} className="text-purple-500" />} label="Check Engine" />
    </div>
);

export default QuickActions;