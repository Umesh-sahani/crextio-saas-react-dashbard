import React from 'react';
import { MoveUpRight, Play, Pause, Timer } from 'lucide-react';

const TimeTracker = () => {
  return (
    <div className="bg-white dark:bg-[#27272A] rounded-[32px] p-6 shadow-sm relative overflow-hidden transition-colors">
      <div className="flex justify-between items-start mb-4">
        <h3 className="text-lg font-medium text-gray-800 dark:text-white">Time tracker</h3>
        <button className="w-8 h-8 rounded-full border border-gray-100 dark:border-gray-700 flex items-center justify-center text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800">
          <MoveUpRight size={16} />
        </button>
      </div>

      <div className="flex flex-col items-center justify-center py-4">
        {/* Circular Progress Implementation with SVG */}
        <div className="relative w-48 h-48 flex items-center justify-center">
          {/* Background Circle */}
          <svg className="w-full h-full transform -rotate-90">
            <circle
              cx="96"
              cy="96"
              r="80"
              stroke="#F3F4F6"
              className="stroke-gray-100 dark:stroke-gray-800"
              strokeWidth="8"
              fill="transparent"
              strokeDasharray="10 10"
            />
            {/* Progress Circle (Yellow) */}
            <circle
              cx="96"
              cy="96"
              r="80"
              stroke="#FCD34D"
              strokeWidth="8"
              fill="transparent"
              strokeDasharray="350 502"
              strokeLinecap="round"
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-4xl font-light text-gray-800 dark:text-white">02:35</span>
            <span className="text-xs text-gray-400 uppercase tracking-wide mt-1">Work Time</span>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between mt-2">
        <div className="flex gap-4">
          <button className="w-10 h-10 rounded-full border border-gray-200 dark:border-gray-700 flex items-center justify-center hover:bg-gray-50 dark:hover:bg-gray-800">
            <Play size={16} className="ml-1 text-gray-600 dark:text-gray-400" />
          </button>
          <button className="w-10 h-10 rounded-full border border-gray-200 dark:border-gray-700 flex items-center justify-center hover:bg-gray-50 dark:hover:bg-gray-800">
            <Pause size={16} className="text-gray-600 dark:text-gray-400" />
          </button>
        </div>

        <button className="w-10 h-10 rounded-full bg-[#1F2937] dark:bg-black flex items-center justify-center text-white hover:bg-gray-800">
          <Timer size={18} />
        </button>
      </div>
    </div>
  );
};

export default TimeTracker;
