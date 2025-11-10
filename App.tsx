
import React, { useState } from 'react';
import Header from './components/Header';
import AdPlaceholder from './components/AdPlaceholder';
import EducationLinks from './components/EducationLinks';
import DistrictButtons from './components/DistrictButtons';
import JobTable from './components/JobTable';
import NotificationBlocks from './components/NotificationBlocks';
import Sidebar from './components/Sidebar';
import { PillButton } from './components/PillButton';
import SearchBar from './components/SearchBar';

const App: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <div className="bg-[#0f2d4d] min-h-screen">
      <div className="container mx-auto bg-white shadow-lg">
        <Header />
        <main className="p-2 md:p-4">
          <div className="flex flex-wrap items-center justify-center gap-2 mb-4 text-xs md:text-sm">
            <span className="font-semibold text-gray-700">Discover more</span>
            <PillButton text="Career counseling service" />
            <PillButton text="Professional Photoshoot Photography" />
            <PillButton text="Mock test series" />
            <PillButton text="Exam Preparation Books" />
            <PillButton text="Government job alerts" />
          </div>

          <AdPlaceholder />

          <div className="flex justify-between items-center my-4 p-2 bg-gray-50 border-y">
            <button className="flex items-center gap-2 bg-green-500 text-white px-4 py-2 rounded-md hover:bg-green-600 transition-colors">
              <i className="fab fa-whatsapp"></i>
              <span>Join WhatsApp</span>
            </button>
            <div className="flex items-center gap-4">
                 <span className="font-bold text-gray-700 hidden sm:inline">Share:</span>
                 <i className="fab fa-facebook-square text-blue-600 text-2xl cursor-pointer"></i>
                 <i className="fab fa-twitter-square text-blue-400 text-2xl cursor-pointer"></i>
                 <i className="fab fa-whatsapp-square text-green-500 text-2xl cursor-pointer"></i>
            </div>
            <button className="bg-red-500 text-white px-4 py-2 rounded-md hover:bg-red-600 transition-colors">
              Play FreeJobAlert Games
            </button>
          </div>
          
          <div className="lg:grid lg:grid-cols-12 lg:gap-6">
            <div className="lg:col-span-9">
              <SearchBar searchQuery={searchQuery} setSearchQuery={setSearchQuery} />
              <h1 className="text-2xl font-bold text-gray-800 border-b-2 border-blue-500 pb-2 mb-4">
                Bengal Government Jobs
              </h1>
              <p className="text-gray-600 mb-6">
                Get all West Bengal (WB) Government Jobs Notifications here for all qualifications like 10th, 12th, technical and Any Degree etc. and latest Job updates.
              </p>

              <EducationLinks />
              <DistrictButtons />
              <JobTable searchQuery={searchQuery} />
              <NotificationBlocks />
            </div>

            <div className="lg:col-span-3 mt-8 lg:mt-0">
              <Sidebar />
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default App;
