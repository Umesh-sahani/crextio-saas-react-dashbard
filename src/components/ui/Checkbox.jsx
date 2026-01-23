import React from 'react';
import { Check } from 'lucide-react';

const Checkbox = ({ checked, onChange, indeterminate }) => {
  return (
    <button
      onClick={() => onChange(!checked)}
      className={`
                w-5 h-5 rounded-md border flex items-center justify-center transition-colors
                ${checked || indeterminate
          ? 'bg-[#FCD34D] border-[#FCD34D] text-black'
          : 'border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 hover:border-[#FCD34D]'
        }
            `}
    >
      {checked && <Check size={14} strokeWidth={3} />}
      {indeterminate && !checked && <div className="w-2.5 h-0.5 bg-black rounded-full" />}
    </button>
  );
};

export default Checkbox;
