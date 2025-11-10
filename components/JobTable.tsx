
import React from 'react';
import { jobPostings } from '../constants';

interface JobTableProps {
  searchQuery: string;
}

const JobTable: React.FC<JobTableProps> = ({ searchQuery }) => {
  const filteredJobs = jobPostings.filter(job => {
    const query = searchQuery.toLowerCase();
    if (!query) return true;
    return (
      job.recruitmentBoard.toLowerCase().includes(query) ||
      job.postName.toLowerCase().includes(query) ||
      job.qualification.toLowerCase().includes(query)
    );
  });

  return (
    <div className="overflow-x-auto my-8">
      <table className="min-w-full border-collapse border border-gray-400">
        <thead className="bg-gray-200">
          <tr>
            <th className="border border-gray-300 px-4 py-2 text-left text-sm font-semibold text-gray-700">Post Date</th>
            <th className="border border-gray-300 px-4 py-2 text-left text-sm font-semibold text-gray-700">Recruitment Board</th>
            <th className="border border-gray-300 px-4 py-2 text-left text-sm font-semibold text-gray-700">Post Name</th>
            <th className="border border-gray-300 px-4 py-2 text-left text-sm font-semibold text-gray-700">Qualification</th>
            <th className="border border-gray-300 px-4 py-2 text-left text-sm font-semibold text-gray-700">Advt No</th>
            <th className="border border-gray-300 px-4 py-2 text-left text-sm font-semibold text-gray-700">Last Date</th>
            <th className="border border-gray-300 px-4 py-2 text-left text-sm font-semibold text-gray-700">More Information</th>
          </tr>
        </thead>
        <tbody>
          {filteredJobs.map((job, index) => (
            <tr key={index} className={index % 2 === 0 ? 'bg-white' : 'bg-yellow-50'}>
              <td className="border border-gray-300 px-4 py-2 text-sm text-gray-800">{job.postDate}</td>
              <td className="border border-gray-300 px-4 py-2 text-sm text-gray-800">{job.recruitmentBoard}</td>
              <td className="border border-gray-300 px-4 py-2 text-sm text-gray-800">{job.postName}</td>
              <td className="border border-gray-300 px-4 py-2 text-sm text-gray-800">{job.qualification}</td>
              <td className="border border-gray-300 px-4 py-2 text-sm text-gray-800">{job.advtNo}</td>
              <td className="border border-gray-300 px-4 py-2 text-sm text-red-600 font-semibold">{job.lastDate}</td>
              <td className="border border-gray-300 px-4 py-2 text-sm text-center">
                <a href={job.detailsLink} className="text-blue-600 font-bold hover:underline">
                  Get Details
                </a>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default JobTable;
