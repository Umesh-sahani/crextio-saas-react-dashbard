import React, { useState } from 'react';
import { ChevronDown, ChevronUp, MoreVertical } from 'lucide-react';

const AccordionItem = ({ title, defaultOpen = false, children }) => {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  return (
    <div className="border-b border-gray-100 dark:border-gray-800 last:border-0 py-4">
      <button
        className="flex items-center justify-between w-full text-left"
        onClick={() => setIsOpen(!isOpen)}
      >
        <span className="text-sm font-medium text-gray-600 dark:text-gray-300">{title}</span>
        {isOpen ? <ChevronUp size={16} className="text-gray-400" /> : <ChevronDown size={16} className="text-gray-400" />}
      </button>
      {isOpen && <div className="mt-3 text-sm text-gray-500 dark:text-gray-400">{children}</div>}
    </div>
  );
};

const ProfileSection = ({ profile }) => {
  return (
    <div className="bg-white dark:bg-[#27272A] rounded-[32px] p-6 shadow-sm h-full flex flex-col transition-colors">
      {/* Profile Card */}
      <div className="relative mb-6 rounded-3xl overflow-hidden aspect-[4/3] group">
        <img
          src={profile.image}
          alt={profile.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex flex-col justify-end p-6">
          <h2 className="text-white text-xl font-medium">{profile.name}</h2>
          <p className="text-white/80 text-sm">{profile.role}</p>
        </div>
        <div className="absolute bottom-6 right-6 bg-white/20 backdrop-blur-md px-3 py-1 rounded-full border border-white/30 text-white text-sm font-medium">
          ${profile.rate.toLocaleString()}
        </div>
      </div>

      {/* Accordion Menu */}
      <div className="flex-1 overflow-y-auto pr-2">
        <AccordionItem title="Pension contributions">
          <div className="pl-2 dark:text-gray-300">Contribution: 5%</div>
        </AccordionItem>
        <AccordionItem title="Devices" defaultOpen={true}>
          <div className="flex items-center gap-3 bg-gray-50 dark:bg-[#111] p-3 rounded-2xl mt-2">
            <div className="w-10 h-8 bg-gray-200 dark:bg-gray-800 rounded-md flex items-center justify-center text-xs">💻</div>
            <div className="flex-1">
              <div className="text-sm font-medium text-gray-800 dark:text-white">MacBook Air</div>
              <div className="text-xs text-gray-500">Version M1</div>
            </div>
            <button className="text-gray-400"><MoreVertical size={16} /></button>
          </div>
        </AccordionItem>
        <AccordionItem title="Compensation Summary">
          <div className="pl-2 dark:text-gray-300">Annual: $140k</div>
        </AccordionItem>
        <AccordionItem title="Employee Benefits">
          <div className="pl-2 dark:text-gray-300">Health, Dental</div>
        </AccordionItem>
      </div>
    </div>
  );
};

export default ProfileSection;
