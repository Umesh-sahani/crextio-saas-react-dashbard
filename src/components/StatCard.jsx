import React from 'react';
import { Users, UserPlus, Folder } from 'lucide-react';

const icons = {
  Users: Users,
  UserPlus: UserPlus,
  Folder: Folder
};

const StatCard = ({ label, value, iconName }) => {
  const Icon = icons[iconName];

  return (
    <div className="flex flex-col items-start p-4">
      <div className="flex items-center gap-2 mb-1">
        {Icon && <Icon size={20} className="text-gray-400" />}
        <span className="text-5xl font-light text-gray-800 dark:text-white tracking-tight">{value}</span>
      </div>
      <span className="text-xs font-medium uppercase tracking-wider text-gray-400 ml-1">{label}</span>
    </div>
  );
};

export default StatCard;
