
import React from 'react';

const Header: React.FC = () => {
  const mainNavLinks = ['Home', 'All India Govt Jobs', 'State Govt Jobs', 'Bank Jobs', 'Teaching Jobs', 'Engineering Jobs', 'Railway Jobs', 'Police/Defence Jobs', 'Download Mobile App'];
  const stateNavLinks = ['AP', 'AS', 'BR', 'CG', 'DL', 'GJ', 'HR', 'JH', 'KA', 'KL', 'MH', 'MP', 'OD', 'PB', 'RJ', 'TN', 'TS', 'UP', 'UK', 'WB', 'EDUCATION', 'GAMES'];

  return (
    <header className="bg-white border-b-4 border-yellow-400">
      <div className="container mx-auto px-4 py-2 flex justify-between items-center">
        <div className="flex items-center">
            <div className="bg-green-500 p-2 text-white font-bold text-2xl">Free</div>
            <div className="bg-blue-800 p-2 text-white font-bold text-2xl">Job</div>
            <div className="bg-red-500 p-2 text-white font-bold text-2xl">Alert</div>
            <div className="text-gray-800 font-bold text-2xl ml-1">.com</div>
        </div>
        <div className="text-right">
          <p className="text-sm text-gray-600">Government Jobs | Results | Admit Cards</p>
        </div>
      </div>
      <nav className="bg-[#2c3e50]">
        <ul className="container mx-auto flex flex-wrap justify-center md:justify-start">
          {mainNavLinks.map(link => (
            <li key={link}>
              <a href="#" className="block text-white px-4 py-2 text-sm font-semibold hover:bg-blue-500 transition-colors">{link}</a>
            </li>
          ))}
        </ul>
      </nav>
      <nav className="bg-[#34495e]">
        <ul className="container mx-auto flex flex-wrap justify-center md:justify-start">
          {stateNavLinks.map(link => (
            <li key={link}>
              <a href="#" className="block text-white px-3 py-1 text-sm font-semibold hover:bg-blue-600 transition-colors">{link}</a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
};

export default Header;
