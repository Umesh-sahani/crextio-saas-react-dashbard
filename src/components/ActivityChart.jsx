import React from 'react';
import { BarChart, Bar, XAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { MoveUpRight } from 'lucide-react';

const CustomBar = (props) => {
  const { fill, x, y, width, height } = props;
  return <rect x={x} y={y} width={width} height={height} rx={6} ry={6} fill={fill} />;
};

const ActivityChart = ({ data }) => {
  const totalHours = data.reduce((acc, curr) => acc + curr.hours, 0);
  const avgHours = (totalHours / data.length).toFixed(1);

  return (
    <div className="bg-white dark:bg-[#27272A] rounded-[32px] p-6 shadow-sm h-full flex flex-col relative transition-colors">
      <div className="flex justify-between items-start mb-8">
        <div>
          <h3 className="text-lg font-medium text-gray-800 dark:text-white">Progress</h3>
          <div className="flex items-baseline gap-2 mt-1">
            <span className="text-4xl font-light text-gray-800 dark:text-white">{avgHours} h</span>
            <span className="text-xs text-gray-400 font-medium max-w-[60px] leading-tight">Work Time this week</span>
          </div>
        </div>
        <button className="w-8 h-8 rounded-full border border-gray-100 dark:border-gray-700 flex items-center justify-center text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800">
          <MoveUpRight size={16} />
        </button>
      </div>

      <div className="flex-1 w-full min-h-[160px]">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} barSize={6}>
            <XAxis
              dataKey="day"
              axisLine={false}
              tickLine={false}
              tick={{ fill: '#9CA3AF', fontSize: 12 }}
              dy={10}
            />
            <Tooltip
              cursor={{ fill: 'transparent' }}
              contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)', backgroundColor: '#fff' }}
              itemStyle={{ color: '#000' }}
            />
            <Bar dataKey="hours" shape={<CustomBar />}>
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.hours > 6 ? '#FCD34D' : '#374151'} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Floating Pill */}
      <div className="absolute top-[40%] right-[30%] bg-[#FCD34D] px-3 py-1 rounded-full text-xs font-medium text-gray-900 shadow-xl shadow-yellow-200/50">
        5h 23m
      </div>
    </div>
  );
};

export default ActivityChart;
