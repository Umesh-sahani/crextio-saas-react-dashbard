import React from 'react';
import { BrowserRouter, Routes, Route, NavLink, Outlet, useLocation } from 'react-router-dom';
import { Settings, Bell, User, Moon, Sun } from 'lucide-react';
import { ThemeProvider, useTheme } from './context/ThemeContext';
import DashboardHome from './pages/DashboardHome';
import PeoplePage from './pages/PeoplePage';
import HiringPage from './pages/HiringPage';

const Layout = () => {
  const { theme, toggleTheme } = useTheme();

  const navItems = [
    { name: 'Dashboard', path: '/' },
    { name: 'People', path: '/people' },
    { name: 'Hiring', path: '/hiring' },
    { name: 'Devices', path: '/devices' },
    { name: 'Apps', path: '/apps' },
    { name: 'Salary', path: '/salary' },
    { name: 'Calendar', path: '/calendar' },
    { name: 'Reviews', path: '/reviews' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#FDFBF7] to-[#F5F5F5] dark:from-[#111] dark:to-[#1F2937] text-[#1F2937] dark:text-gray-100 font-sans selection:bg-[#FCD34D] selection:text-[#1F2937] p-4 lg:p-8 transition-colors duration-300">
      <div className="max-w-[1600px] mx-auto flex flex-col h-full min-h-[calc(100vh-4rem)]">

        {/* Header */}
        <header className="flex flex-col md:flex-row items-center justify-between gap-4 mb-10">
          <div className="text-2xl font-light tracking-tight px-6 py-2 bg-white/50 dark:bg-white/5 rounded-full border border-white/60 dark:border-white/10 backdrop-blur-sm">
            Crextio
          </div>

          <nav className="bg-white dark:bg-[#27272A] rounded-full px-2 py-2 shadow-sm flex items-center gap-1 overflow-x-auto max-w-full no-scrollbar">
            {navItems.map((item) => (
              <NavLink
                key={item.name}
                to={item.path}
                className={({ isActive }) =>
                  `px-5 py-2 rounded-full text-sm font-medium transition-colors whitespace-nowrap ${isActive
                    ? 'bg-[#1F2937] dark:bg-white text-white dark:text-black'
                    : 'text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
                  }`
                }
              >
                {item.name}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <button
              onClick={toggleTheme}
              className="w-10 h-10 bg-white dark:bg-[#27272A] rounded-full shadow-sm flex items-center justify-center text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
            >
              {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
            </button>
            <button className="flex items-center gap-2 bg-white dark:bg-[#27272A] px-4 py-2 rounded-full shadow-sm text-sm font-medium text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
              <Settings size={18} />
              Setting
            </button>
            <button className="w-10 h-10 bg-white dark:bg-[#27272A] rounded-full shadow-sm flex items-center justify-center text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
              <Bell size={18} />
            </button>
            <button className="w-10 h-10 bg-white dark:bg-[#27272A] rounded-full shadow-sm flex items-center justify-center text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800 overflow-hidden transition-colors">
              <User size={18} />
            </button>
          </div>
        </header>

        {/* Page Content */}
        <div className="flex-1">
          <Outlet />
        </div>

      </div>
    </div>
  );
};

function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<DashboardHome />} />
            <Route path="people" element={<PeoplePage />} />
            <Route path="hiring" element={<HiringPage />} />
            <Route path="*" element={<div className="flex items-center justify-center h-full text-gray-400 font-light text-2xl">Page under construction</div>} />
          </Route>
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  );
}

export default App;
