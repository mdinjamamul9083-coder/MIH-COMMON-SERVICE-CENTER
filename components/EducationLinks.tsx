
import React from 'react';
import { educationLinks } from '../constants';

const EducationLinks: React.FC = () => {
  return (
    <div className="my-8">
      <h2 className="text-xl font-bold text-center text-white bg-blue-700 py-2 rounded-t-md">
        Jobs by Education
      </h2>
      <div className="bg-white p-4 border border-gray-300 rounded-b-md">
        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-2">
          {educationLinks.map((link) => (
            <li key={link.name} className="flex items-center">
                <span className="text-blue-500 mr-2">&#9679;</span>
                <a href="#" className="text-blue-600 hover:underline">
                    {link.name} ({link.count})
                </a>
            </li>
          ))}
        </ul>
        <div className="text-center mt-4">
          <a href="#" className="bg-yellow-600 text-white px-6 py-2 rounded-md hover:bg-yellow-700 transition-colors font-semibold">
            View All
          </a>
        </div>
      </div>
    </div>
  );
};

export default EducationLinks;
