import React, { useState, useMemo } from 'react';
import { MoreVertical, Filter, Download, Plus, Trash2, Edit2, Search, ChevronLeft, ChevronRight } from 'lucide-react';
import { mockData } from '../data/mockData';
import Modal from '../components/ui/Modal';
import Input from '../components/ui/Input';
import Checkbox from '../components/ui/Checkbox';
import Select from '../components/ui/Select';

const PeoplePage = () => {
  // State
  const [employees, setEmployees] = useState(mockData.employees);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedIds, setSelectedIds] = useState(new Set());

  // Pagination State
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isEditMode, setIsEditMode] = useState(false);
  const [currentEmployee, setCurrentEmployee] = useState(null);
  const [formData, setFormData] = useState({ name: '', role: '', dept: '', status: 'Active', salary: '', img: '' });

  // Filter Logic
  const filteredEmployees = useMemo(() => {
    return employees.filter(emp =>
      emp.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      emp.role.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [employees, searchQuery]);

  // Pagination Logic
  const totalPages = Math.ceil(filteredEmployees.length / itemsPerPage);
  const paginatedEmployees = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    return filteredEmployees.slice(start, start + itemsPerPage);
  }, [filteredEmployees, currentPage]);

  // Handle Page Change
  const handlePageChange = (page) => {
    if (page >= 1 && page <= totalPages) setCurrentPage(page);
  };

  // Selection Logic
  const toggleSelection = (id) => {
    const newSet = new Set(selectedIds);
    if (newSet.has(id)) newSet.delete(id);
    else newSet.add(id);
    setSelectedIds(newSet);
  };

  const toggleAll = () => {
    if (selectedIds.size === paginatedEmployees.length) {
      setSelectedIds(new Set());
    } else {
      setSelectedIds(new Set(paginatedEmployees.map(e => e.id)));
    }
  };

  // CRUD Logic
  const handleDeleteSelected = () => {
    if (confirm(`Delete ${selectedIds.size} employees?`)) {
      setEmployees(prev => prev.filter(e => !selectedIds.has(e.id)));
      setSelectedIds(new Set());
    }
  };

  const handleOpenModal = (employee = null) => {
    if (employee) {
      setIsEditMode(true);
      setCurrentEmployee(employee);
      setFormData(employee);
    } else {
      setIsEditMode(false);
      setCurrentEmployee(null);
      setFormData({ name: '', role: '', dept: '', status: 'Active', salary: '', img: `https://i.pravatar.cc/150?u=${Math.floor(Math.random() * 1000)}` });
    }
    setIsModalOpen(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isEditMode) {
      setEmployees(prev => prev.map(emp => emp.id === currentEmployee.id ? { ...formData, id: emp.id } : emp));
    } else {
      setEmployees(prev => [...prev, { ...formData, id: Date.now() }]);
    }
    setIsModalOpen(false);
  };

  return (
    <div className="bg-white dark:bg-[#27272A] rounded-[32px] p-8 shadow-sm h-full flex flex-col transition-colors duration-300">

      {/* Header & Actions */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8">
        <div>
          <h2 className="text-2xl font-light text-gray-800 dark:text-white">People</h2>
          <p className="text-gray-400 text-sm mt-1">Manage your team members</p>
        </div>

        <div className="flex items-center gap-3 w-full md:w-auto">
          {selectedIds.size > 0 ? (
            <button
              onClick={handleDeleteSelected}
              className="flex items-center gap-2 px-4 py-2 bg-red-50 text-red-600 rounded-full text-sm font-medium hover:bg-red-100 transition-colors"
            >
              <Trash2 size={16} /> Delete ({selectedIds.size})
            </button>
          ) : (
            <>
              <Input
                placeholder="Search people..."
                icon={Search}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="flex-1 md:w-64"
              />
              <button className="flex items-center gap-2 px-4 py-2 border border-gray-200 dark:border-gray-700 rounded-full text-sm font-medium hover:bg-gray-50 dark:hover:bg-gray-800 text-gray-600 dark:text-gray-300 transition-colors">
                <Filter size={16} /> Filter
              </button>
              <button
                onClick={() => handleOpenModal()}
                className="flex items-center gap-2 px-4 py-2 bg-[#FCD34D] text-[#1F2937] rounded-full text-sm font-medium hover:bg-yellow-400 shadow-sm shadow-yellow-200 transition-colors"
              >
                <Plus size={16} /> Add
              </button>
            </>
          )}
        </div>
      </div>

      {/* Table */}
      <div className="flex-1 overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-gray-100 dark:border-gray-800 text-xs text-gray-400 uppercase tracking-wider">
              <th className="py-2.5 pl-4 w-12">
                <Checkbox
                  checked={paginatedEmployees.length > 0 && selectedIds.size === paginatedEmployees.length}
                  indeterminate={selectedIds.size > 0 && selectedIds.size < paginatedEmployees.length}
                  onChange={toggleAll}
                />
              </th>
              <th className="py-2.5 font-medium pl-4">Name</th>
              <th className="py-2.5 font-medium">Role</th>
              <th className="py-2.5 font-medium">Department</th>
              <th className="py-2.5 font-medium">Status</th>
              <th className="py-2.5 font-medium">Salary</th>
              <th className="py-2.5 font-medium text-right pr-4">Action</th>
            </tr>
          </thead>
          <tbody>
            {paginatedEmployees.map((emp) => (
              <tr
                key={emp.id}
                className={`
                            border-b border-gray-50 dark:border-gray-800 transition-colors group
                            ${selectedIds.has(emp.id) ? 'bg-yellow-50/50 dark:bg-yellow-900/10' : 'hover:bg-gray-50/50 dark:hover:bg-gray-800/50'}
                        `}
              >
                <td className="py-2.5 pl-4">
                  <Checkbox
                    checked={selectedIds.has(emp.id)}
                    onChange={() => toggleSelection(emp.id)}
                  />
                </td>
                <td className="py-2.5 pl-4">
                  <div className="flex items-center gap-3">
                    <img src={emp.img} alt={emp.name} className="w-8 h-8 rounded-full object-cover bg-gray-100 dark:bg-gray-700" />
                    <span className="font-medium text-gray-900 dark:text-white text-sm">{emp.name}</span>
                  </div>
                </td>
                <td className="py-2.5 text-gray-600 dark:text-gray-400 font-medium text-sm">{emp.role}</td>
                <td className="py-2.5">
                  <span className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300">
                    {emp.dept}
                  </span>
                </td>
                <td className="py-2.5">
                  <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium flex w-fit items-center gap-2 ${emp.status === 'Active'
                    ? 'bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-400'
                    : 'bg-orange-50 dark:bg-orange-900/20 text-orange-700 dark:text-orange-400'
                    }`}>
                    <span className={`w-1.5 h-1.5 rounded-full ${emp.status === 'Active' ? 'bg-green-500' : 'bg-orange-500'}`}></span>
                    {emp.status}
                  </span>
                </td>
                <td className="py-2.5 text-gray-900 dark:text-white font-medium text-sm">${emp.salary}</td>
                <td className="py-2.5 text-right pr-4">
                  <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button
                      onClick={() => handleOpenModal(emp)}
                      className="p-1.5 text-gray-400 hover:text-gray-900 dark:hover:text-white rounded-full hover:bg-gray-100 dark:hover:bg-gray-700"
                    >
                      <Edit2 size={14} />
                    </button>
                    <button className="p-1.5 text-gray-400 hover:text-gray-900 dark:hover:text-white rounded-full hover:bg-gray-100 dark:hover:bg-gray-700">
                      <MoreVertical size={14} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {filteredEmployees.length === 0 && (
          <div className="text-center py-12 text-gray-400 text-sm">
            No employees found matching "{searchQuery}"
          </div>
        )}
      </div>

      {/* Pagination Footer */}
      <div className="flex items-center justify-between border-t border-gray-100 dark:border-gray-800 pt-4 mt-2">
        <span className="text-xs text-gray-400">
          Showing <span className="font-medium text-gray-900 dark:text-white">{Math.min((currentPage - 1) * itemsPerPage + 1, filteredEmployees.length)}</span> to <span className="font-medium text-gray-900 dark:text-white">{Math.min(currentPage * itemsPerPage, filteredEmployees.length)}</span> of {filteredEmployees.length} entries
        </span>
        <div className="flex items-center gap-2">
          <button
            onClick={() => handlePageChange(currentPage - 1)}
            disabled={currentPage === 1}
            className="p-2 rounded-lg border border-gray-200 dark:border-gray-700 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50 dark:hover:bg-gray-800 text-gray-500 dark:text-gray-400"
          >
            <ChevronLeft size={14} />
          </button>
          <span className="text-xs font-medium text-gray-700 dark:text-gray-300">
            Page {currentPage} of {totalPages || 1}
          </span>
          <button
            onClick={() => handlePageChange(currentPage + 1)}
            disabled={currentPage === totalPages || totalPages === 0}
            className="p-2 rounded-lg border border-gray-200 dark:border-gray-700 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50 dark:hover:bg-gray-800 text-gray-500 dark:text-gray-400"
          >
            <ChevronRight size={14} />
          </button>
        </div>
      </div>

      {/* Create/Edit Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={isEditMode ? "Edit Employee" : "Add Employee"}
      >
        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide mb-1.5 ml-1">Basic Info</label>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Input
                  required
                  value={formData.name}
                  onChange={e => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Full Name"
                />
              </div>
              <div>
                <Input
                  value={formData.salary}
                  onChange={e => setFormData({ ...formData, salary: e.target.value })}
                  placeholder="Salary (e.g. 120k)"
                />
              </div>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide mb-1.5 ml-1">Role & Dept</label>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Input
                  required
                  value={formData.role}
                  onChange={e => setFormData({ ...formData, role: e.target.value })}
                  placeholder="Job Title"
                />
              </div>
              <div>
                <Select
                  options={[
                    { label: 'Product', value: 'Product' },
                    { label: 'Engineering', value: 'Engineering' },
                    { label: 'Design', value: 'Design' },
                    { label: 'Data', value: 'Data' },
                    { label: 'Marketing', value: 'Marketing' }
                  ]}
                  value={formData.dept}
                  onChange={(val) => setFormData({ ...formData, dept: val })}
                  placeholder="Department"
                  searchable
                />
              </div>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide mb-1.5 ml-1">Status</label>
            <Select
              options={[
                { label: 'Active', value: 'Active' },
                { label: 'On Leave', value: 'On Leave' },
                { label: 'Terminated', value: 'Terminated' }
              ]}
              value={formData.status}
              onChange={(val) => setFormData({ ...formData, status: val })}
              placeholder="Select Status"
            />
          </div>

          <div className="pt-4 flex justify-end gap-3 border-t border-gray-100 dark:border-gray-800 mt-2">
            <button
              type="button"
              onClick={() => setIsModalOpen(false)}
              className="px-5 py-2.5 rounded-full text-sm font-medium text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2.5 rounded-full text-sm font-medium bg-[#FCD34D] text-[#1F2937] hover:bg-yellow-400 transition-colors shadow-sm"
            >
              {isEditMode ? 'Save Changes' : 'Create Member'}
            </button>
          </div>
        </form>
      </Modal>

    </div>
  );
};

export default PeoplePage;
