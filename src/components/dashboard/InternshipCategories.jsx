import React from 'react';

const categories = [
  'PM Internship Schemes',
  'IT / Software',
  'Management',
  'Data Science',
  'Government Schemes',
  'Design',
];

const InternshipCategories = () => (
  <div className="bg-white p-6 rounded-xl shadow-lg">
    <h3 className="font-bold text-xl mb-4 text-gray-800">Browse Categories</h3>
    <div className="grid grid-cols-2 gap-4">
      {categories.map(cat => <button key={cat} className="p-4 text-center bg-gray-100 rounded-lg hover:bg-indigo-100 hover:text-indigo-800 font-semibold transition-colors duration-300">{cat}</button>)}
    </div>
  </div>
);

export default InternshipCategories;