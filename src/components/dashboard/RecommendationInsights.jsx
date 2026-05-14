import React from 'react';

const RecommendationInsights = () => {
  return (
    <div className="bg-white p-6 rounded-xl shadow-lg">
      <h3 className="font-bold text-xl mb-4 text-gray-800">Recommendation Insights</h3>
      <p className="text-sm text-gray-600 mb-4">Internships are recommended based on a weighted score of your profile.</p>
      <ul className="space-y-2 text-sm">
        <li className="flex justify-between"><span>Skills Match</span><span className="font-bold text-indigo-600">60%</span></li>
        <li className="flex justify-between"><span>Interest Match</span><span className="font-bold text-indigo-600">20%</span></li>
        <li className="flex justify-between"><span>Academic Match</span><span className="font-bold text-indigo-600">20%</span></li>
      </ul>
      <p className="text-xs text-gray-500 mt-4">Tip: Improve your skills section to get better recommendations.</p>
    </div>
  );
};

export default RecommendationInsights;