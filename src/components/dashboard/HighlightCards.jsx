import React from 'react';

const highlightStats = {
  recommended: 8,
  skillsMatched: 12,
  applicationsPending: 2,
  lastUpdate: '2024-07-28',
};

const HighlightCard = ({ value, label }) => (
    <div className="bg-white p-4 rounded-xl shadow-lg text-center hover:bg-gray-50 transition-colors duration-300">
        <p className="text-3xl font-bold text-indigo-600">{value}</p>
        <p className="text-sm text-gray-600 mt-1">{label}</p>
    </div>
);

const HighlightCards = () => (
    <div className="lg:col-span-2 grid grid-cols-2 md:grid-cols-4 gap-4">
        <HighlightCard value={highlightStats.recommended} label="Recommended" />
        <HighlightCard value={highlightStats.skillsMatched} label="Skills Matched" />
        <HighlightCard value={highlightStats.applicationsPending} label="Pending Apps" />
        <HighlightCard value={highlightStats.lastUpdate} label="Last Updated" />
    </div>
);

export default HighlightCards;