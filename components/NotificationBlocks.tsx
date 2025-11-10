
import React from 'react';
import { notificationBlocks } from '../constants';

const NotificationBlocks: React.FC = () => {
  return (
    <div className="my-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2">
      {notificationBlocks.map((block) => (
        <a
          key={block.title}
          href="#"
          className={`block text-white text-center font-bold p-4 rounded-md shadow-lg hover:opacity-90 transition-opacity min-h-[100px] flex items-center justify-center ${block.color}`}
        >
          {block.title}
        </a>
      ))}
    </div>
  );
};

export default NotificationBlocks;
