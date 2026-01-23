import React from 'react';
import { Settings, Bell, User, Search, Play, Pause, ChevronLeft, ChevronRight, MoreHorizontal } from 'lucide-react';
import StatCard from '../components/StatCard';
import ProfileSection from '../components/ProfileSection';
import ActivityChart from '../components/ActivityChart';
import TimeTracker from '../components/TimeTracker';
import TaskList from '../components/TaskList';
import { mockData } from '../data/mockData';

const ProgressBar = ({ label, percentage, color, striped }) => (
  <div className="flex flex-col gap-1 flex-1">
    <span className="text-xs font-medium text-gray-500 dark:text-gray-400">{label}</span>
    <div className={`h-12 rounded-2xl flex items-center justify-center relative overflow-hidden ${striped ? 'bg-gray-100 dark:bg-gray-800' : ''}`}
      style={{ backgroundColor: !striped ? (color === 'yellow' ? '#FCD34D' : '#1F2937') : undefined }}
    >
      {striped && (
        <div className="absolute inset-0 opacity-10"
          style={{ backgroundImage: 'linear-gradient(45deg, #000 25%, transparent 25%, transparent 50%, #000 50%, #000 75%, transparent 75%, transparent)', backgroundSize: '10px 10px' }}
        />
      )}
      <span className={`text-sm font-medium ${color === 'black' ? 'text-white' : 'text-gray-900 dark:text-white'}`}>
        {percentage}%
      </span>
    </div>
  </div>
);

const CalendarWidget = () => {
  const days = [
    { day: 'Mon', date: 22 }, { day: 'Tue', date: 23 }, { day: 'Wed', date: 24, active: true },
    { day: 'Thu', date: 25 }, { day: 'Fri', date: 26 }, { day: 'Sat', date: 27 }
  ];

  return (
    <div className="bg-white dark:bg-[#27272A] rounded-[32px] p-6 shadow-sm flex-1 flex flex-col justify-center transition-colors">
      <div className="flex justify-between items-center mb-6">
        <span className="text-sm font-medium text-gray-400 bg-white dark:bg-transparent border border-gray-100 dark:border-gray-700 px-3 py-1 rounded-full shadow-sm">August</span>
        <span className="text-lg font-medium text-gray-800 dark:text-white">September 2024</span>
        <span className="text-sm font-medium text-gray-400 bg-white dark:bg-transparent border border-gray-100 dark:border-gray-700 px-3 py-1 rounded-full shadow-sm">October</span>
      </div>

      <div className="grid grid-cols-6 gap-2 text-center relative">
        {/* Timeline Line */}
        <div className="absolute top-14 left-0 right-0 h-px border-t border-dashed border-gray-200 dark:border-gray-700 z-0"></div>

        {days.map((d, i) => (
          <div key={i} className="flex flex-col items-center gap-4 z-10">
            <div className="flex flex-col gap-1">
              <span className="text-xs text-gray-400">{d.day}</span>
              <span className={`text-sm font-medium ${d.active ? 'text-gray-900 dark:text-white' : 'text-gray-400'}`}>{d.date}</span>
            </div>
            <div className="flex flex-col items-center justify-start pt-2 h-20">
              {/* Mock Events placement */}
              {d.date === 22 && <div className="text-xs text-gray-400 mt-2">8:00 am</div>}
              {d.date === 24 && (
                <div className="bg-[#1F2937] text-white text-[10px] p-2 rounded-2xl w-32 shadow-lg flex items-center gap-2 absolute top-12 left-1/2 transform -translate-x-1/2 z-20">
                  <div className="flex-1">
                    <div className="font-medium whitespace-nowrap">Weekly Team Sync</div>
                    <div className="text-gray-400 text-[9px] truncate">Discuss progress</div>
                  </div>
                  <div className="flex -space-x-1">
                    <div className="w-4 h-4 rounded-full bg-gray-500"></div>
                    <div className="w-4 h-4 rounded-full bg-gray-400"></div>
                  </div>
                </div>
              )}
              {d.date === 26 && (
                <div className="bg-white dark:bg-[#1F2937] border border-gray-100 dark:border-gray-700 p-2 rounded-2xl w-32 shadow-sm flex items-center gap-2 absolute top-20 left-1/2 transform -translate-x-1/2 z-20">
                  <div className="flex-1">
                    <div className="font-medium text-[10px] text-gray-800 dark:text-white whitespace-nowrap">Onboarding Session</div>
                    <div className="text-gray-400 text-[9px] truncate">Intro for new</div>
                  </div>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const OnboardingStats = () => (
  <div className="bg-white dark:bg-[#27272A] rounded-[32px] p-6 shadow-sm flex-1 flex flex-col justify-between transition-colors">
    <div className="flex justify-between items-start">
      <h3 className="text-lg font-medium text-gray-800 dark:text-white">Onboarding</h3>
      <span className="text-2xl font-light text-gray-800 dark:text-gray-400">18%</span>
    </div>
    <div className="flex items-end gap-2 h-24 mt-4">
      <div className="flex-1 flex flex-col justify-end gap-1">
        <span className="text-xs text-gray-400">30%</span>
        <div className="h-12 bg-[#FCD34D] rounded-xl w-full flex items-center justify-center text-xs font-medium">Task</div>
      </div>
      <div className="flex-1 flex flex-col justify-end gap-1">
        <span className="text-xs text-gray-400">25%</span>
        <div className="h-8 bg-[#1F2937] dark:bg-black rounded-xl w-full"></div>
      </div>
      <div className="flex-1 flex flex-col justify-end gap-1">
        <span className="text-xs text-gray-400">0%</span>
        <div className="h-6 bg-gray-400 rounded-xl w-full"></div>
      </div>
    </div>
  </div>
);

const DashboardHome = () => {
  return (
    <>
      {/* Welcome & KPIs */}
      <div className="mb-10 animate-fade-in">
        <h1 className="text-5xl font-light text-[#1F2937] dark:text-white mb-8">
          Welcome in, <span className="font-medium">{mockData.currentUser.name}</span>
        </h1>

        <div className="flex flex-col xl:flex-row gap-8 items-end">
          {/* Progress Bars */}
          <div className="flex-1 w-full xl:max-w-xl flex gap-4">
            <ProgressBar label="Interviews" percentage={15} color="black" />
            <ProgressBar label="Hired" percentage={15} color="yellow" />
            <ProgressBar label="Project time" percentage={60} striped />
            <ProgressBar label="Output" percentage={10} striped />
          </div>

          {/* Big Stats */}
          <div className="flex-1 w-full flex justify-between xl:justify-end gap-12">
            <StatCard label="Employe" value={mockData.stats.employees} iconName="Users" />
            <StatCard label="Hirings" value={mockData.stats.hirings} iconName="UserPlus" />
            <StatCard label="Projects" value={mockData.stats.projects} iconName="Folder" />
          </div>
        </div>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 h-[800px]">
        {/* Column 1: Profile */}
        <div className="lg:col-span-3 h-full">
          <ProfileSection profile={mockData.profile} />
        </div>

        {/* Column 2: Activity & Calendar */}
        <div className="lg:col-span-5 flex flex-col gap-6 h-full">
          <div className="h-[45%]">
            <ActivityChart data={mockData.chartData} />
          </div>
          <div className="flex-1">
            <CalendarWidget />
          </div>
        </div>

        {/* Column 3: Tools & lists */}
        <div className="lg:col-span-4 flex flex-col gap-6 h-full">
          <div className="grid grid-cols-2 gap-6 h-[40%]">
            <TimeTracker />
            <OnboardingStats />
          </div>
          <div className="flex-1">
            <TaskList tasks={mockData.tasks} />
          </div>
        </div>
      </div>
    </>
  );
};

export default DashboardHome;
