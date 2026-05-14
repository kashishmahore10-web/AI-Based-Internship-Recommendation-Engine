import React from 'react';

const recommendedInternships = [
  { id: 1, title: 'Product Manager Intern', department: 'Management', requiredSkills: ['Agile', 'JIRA', 'Figma'], match: 90, mode: 'Remote', location: 'USA' },
  { id: 2, title: 'Associate PM', department: 'IT', requiredSkills: ['React', 'SQL', 'Data Analysis'], match: 75, mode: 'Hybrid', location: 'New York' },
  { id: 3, title: 'UX/UI Design Intern', department: 'Design', requiredSkills: ['Figma', 'Adobe XD'], match: 60, mode: 'On-site', location: 'San Francisco' },
];

const RecommendedInternships = () => {
  return (
    <div className="bg-white p-6 rounded-xl shadow-lg">
      <h3 className="font-bold text-xl mb-4 text-gray-800">AI Recommended Internships</h3>
      <div className="space-y-4">
        {recommendedInternships.map(internship => (
          <div key={internship.id} className="p-4 border border-gray-200 rounded-lg hover:shadow-md hover:border-indigo-300 transition-all duration-300">
            <div className="flex justify-between items-start">
              <div>
                <h4 className="font-bold text-lg text-indigo-700">{internship.title}</h4>
                <p className="text-sm text-gray-500">{internship.department} • {internship.location} ({internship.mode})</p>
                <div className="mt-2 flex flex-wrap gap-1">
                  {internship.requiredSkills.map(skill => <span key={skill} className="text-xs bg-gray-200 text-gray-700 px-2 py-1 rounded">{skill}</span>)}
                </div>
              </div>
              <div className="text-right"><p className="font-bold text-green-600">{internship.match}%</p><p className="text-xs text-gray-500">Match</p></div>
            </div>
            <button className="mt-4 w-full bg-gradient-to-r from-purple-600 to-indigo-600 text-white py-2 rounded-lg hover:from-purple-700 hover:to-indigo-700 transition-colors duration-300">View & Apply</button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RecommendedInternships;