import React from 'react';

const userProfile = {
  name: 'Jane Doe',
  course: 'Computer Science / Sem 4',
  skills: ['React', 'Node.js', 'MongoDB', 'Tailwind CSS', 'Figma'],
  profileCompletion: 75,
};

const ProfileSummaryCard = () => {
  return (
    <div className="lg:col-span-1 bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300">
      <h3 className="font-bold text-lg text-gray-800">{userProfile.name}</h3>
      <p className="text-sm text-gray-500 mb-4">{userProfile.course}</p>
      <div className="mb-4">
        <p className="text-sm font-semibold text-gray-600 mb-2">Top Skills:</p>
        <div className="flex flex-wrap gap-2">
          {userProfile.skills.slice(0, 4).map(skill => (
            <span key={skill} className="bg-blue-100 text-blue-800 text-xs font-semibold px-2.5 py-0.5 rounded-full">{skill}</span>
          ))}
        </div>
      </div>
      <p className="text-sm font-medium text-gray-600">Profile Completion: {userProfile.profileCompletion}%</p>
      <div className="w-full bg-gray-200 rounded-full h-2.5 mt-1"><div className="bg-gradient-to-r from-green-400 to-teal-500 h-2.5 rounded-full" style={{ width: `${userProfile.profileCompletion}%` }}></div></div>
    </div>
  );
};

export default ProfileSummaryCard;