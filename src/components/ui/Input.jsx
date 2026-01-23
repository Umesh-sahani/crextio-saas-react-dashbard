import React from 'react';
import { Search } from 'lucide-react';

const Input = ({ icon: Icon, className = "", ...props }) => {
  return (
    <div className={`relative ${className}`}>
      {Icon && (
        <div className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
          <Icon size={18} />
        </div>
      )}
      <input
        className={`
                w-full bg-gray-50 dark:bg-[#1F2937] border border-transparent
                focus:border-[#FCD34D] focus:bg-white dark:focus:bg-black focus:ring-2 focus:ring-[#FCD34D]/20
                rounded-full py-2.5 ${Icon ? 'pl-10' : 'pl-4'} pr-4
                text-sm text-gray-900 dark:text-white placeholder:text-gray-400
                outline-none transition-all
            `}
        {...props}
      />
    </div>
  );
};

export default Input;
