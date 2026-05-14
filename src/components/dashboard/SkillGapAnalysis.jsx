import React from 'react';
import { FaCheckCircle, FaExclamationTriangle } from 'react-icons/fa';

const skillGap = {
  matched: ['React', 'Node.js', 'Figma'],
  missing: ['Python', 'Data Analysis', 'Agile'],
};

const SkillGapAnalysis = () => {
  return (
    <div className="bg-white p-6 rounded-xl shadow-lg">
      <h3 className="font-bold text-xl mb-4 text-gray-800">Skill Gap Analysis</h3>
      <div>
        <h4 className="font-semibold text-green-600 flex items-center mb-2"><FaCheckCircle className="mr-2" /> Matched Skills</h4>
        <div className="flex flex-wrap gap-2 mb-4">{skillGap.matched.map(skill => <span key={skill} className="bg-green-100 text-green-800 text-sm font-medium px-3 py-1 rounded-full">{skill}</span>)}</div>
      </div>
      <div>
        <h4 className="font-semibold text-red-600 flex items-center mb-2"><FaExclamationTriangle className="mr-2" /> Missing Skills</h4>
        <div className="flex flex-wrap gap-2">{skillGap.missing.map(skill => <span key={skill} className="bg-red-100 text-red-800 text-sm font-medium px-3 py-1 rounded-full">{skill}</span>)}</div>
      </div>
    </div>
  );
};

export default SkillGapAnalysis;