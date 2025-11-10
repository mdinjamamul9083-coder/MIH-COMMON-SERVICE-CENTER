
import React from 'react';
import { districts } from '../constants';

const DistrictButtons: React.FC = () => {
  return (
    <div className="my-8">
      <h2 className="text-xl font-bold text-center text-white bg-blue-700 py-2 rounded-t-md">
        District Wise Jobs
      </h2>
      <div className="bg-white p-4 border border-gray-300 rounded-b-md">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
          {districts.map((district) => (
            <a
              key={district.name}
              href="#"
              className={`block text-white text-center font-semibold p-2 rounded-md shadow hover:opacity-90 transition-opacity ${district.color}`}
            >
              {district.name}
            </a>
          ))}
        </div>
      </div>
    </div>
  );
};

export default DistrictButtons;
