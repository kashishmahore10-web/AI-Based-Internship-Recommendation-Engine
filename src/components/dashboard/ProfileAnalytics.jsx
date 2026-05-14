import React from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

const profileAnalytics = {
  skillsDistribution: [
    { name: 'Frontend', value: 40 },
    { name: 'Backend', value: 30 },
    { name: 'Design', value: 20 },
    { name: 'Database', value: 10 },
  ],
  internshipsByDomain: [
    { name: 'Management', count: 4 },
    { name: 'IT', count: 8 },
    { name: 'Design', count: 2 },
  ],
};

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042'];

const ProfileAnalytics = () => {
  return (
    <div className="bg-white p-6 rounded-xl shadow-lg">
      <h3 className="font-bold text-xl mb-4 text-gray-800">Profile Analytics</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div>
          <h4 className="font-semibold text-center text-gray-600 mb-2">Skills Distribution</h4>
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie data={profileAnalytics.skillsDistribution} cx="50%" cy="50%" labelLine={false} outerRadius={80} fill="#8884d8" dataKey="value" label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}>
                {profileAnalytics.skillsDistribution.map((entry, index) => <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />)}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
        <div>
          <h4 className="font-semibold text-center text-gray-600 mb-2">Internships by Domain</h4>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={profileAnalytics.internshipsByDomain} layout="vertical">
              <XAxis type="number" />
              <YAxis type="category" dataKey="name" width={80} />
              <Tooltip />
              <Bar dataKey="count" fill="#8884d8" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default ProfileAnalytics;