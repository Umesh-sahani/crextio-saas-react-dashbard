import React from 'react';
import { Check, Monitor, Users as UsersIcon, Link, MessageSquare } from 'lucide-react';

const getIcon = (title) => {
  if (title.includes('Interview')) return <Monitor size={16} />;
  if (title.includes('Meeting')) return <UsersIcon size={16} />;
  if (title.includes('Update')) return <MessageSquare size={16} />;
  if (title.includes('Review')) return <Link size={16} />;
  return <Monitor size={16} />;
};

const TaskList = ({ tasks }) => {
  return (
    <div className="bg-[#27272A] rounded-[32px] p-6 text-white h-full flex flex-col">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-lg font-light">Onboarding Task</h3>
        <span className="text-2xl font-light opacity-80">2/8</span>
      </div>

      <div className="flex-1 overflow-y-auto space-y-4">
        {tasks.map((task) => (
          <div key={task.id} className="flex items-center gap-4 group cursor-pointer">
            <div className={`w-10 h-10 rounded-full flex items-center justify-center ${task.completed ? 'bg-white/10 text-white' : 'bg-white/5 text-gray-400'}`}>
              {getIcon(task.title)}
            </div>
            <div className="flex-1">
              <h4 className="text-sm font-medium">{task.title}</h4>
              <p className="text-xs text-gray-400">{task.date}</p>
            </div>
            <div className={`w-5 h-5 rounded-full border flex items-center justify-center ${task.completed ? 'bg-[#FCD34D] border-[#FCD34D] text-black' : 'border-gray-600'}`}>
              {task.completed && <Check size={12} strokeWidth={3} />}
            </div>
          </div>
        ))}

        {/* Mocking extra tasks to fill space as per design */}
        <div className="flex items-center gap-4 opacity-50">
          <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gray-400">
            <MessageSquare size={16} />
          </div>
          <div className="flex-1">
            <h4 className="text-sm font-medium">Discuss Q3 Goals</h4>
            <p className="text-xs text-gray-400">Sep 13, 14:45</p>
          </div>
          <div className="w-5 h-5 rounded-full border border-gray-600"></div>
        </div>
        <div className="flex items-center gap-4 opacity-50">
          <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gray-400">
            <Link size={16} />
          </div>
          <div className="flex-1">
            <h4 className="text-sm font-medium">HR Policy Review</h4>
            <p className="text-xs text-gray-400">Sep 13, 16:30</p>
          </div>
          <div className="w-5 h-5 rounded-full border border-gray-600"></div>
        </div>
      </div>
    </div>
  );
};

export default TaskList;
