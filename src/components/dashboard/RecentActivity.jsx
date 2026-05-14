import React from 'react';
import { FaUser, FaLightbulb, FaTasks } from 'react-icons/fa';

const recentActivities = [
  { text: 'Your profile was updated.', time: '2 hours ago', icon: <FaUser className="text-blue-500" /> },
  { text: 'New internships added in the AI category.', time: '1 day ago', icon: <FaLightbulb className="text-yellow-500" /> },
  { text: 'Your recommendation score has improved.', time: '3 days ago', icon: <FaTasks className="text-green-500" /> },
];

const RecentActivity = () => (
  <div className="bg-white p-6 rounded-xl shadow-lg">
    <h3 className="font-bold text-xl mb-4 text-gray-800">Recent Activity</h3>
    <ul className="space-y-4">
      {recentActivities.map((activity, index) => (
        <li key={index} className="flex items-center space-x-4">
          <div className="bg-gray-100 p-3 rounded-full">{activity.icon}</div>
          <div><p className="font-semibold text-gray-700">{activity.text}</p><p className="text-xs text-gray-500">{activity.time}</p></div>
        </li>
      ))}
    </ul>
  </div>
);

export default RecentActivity;