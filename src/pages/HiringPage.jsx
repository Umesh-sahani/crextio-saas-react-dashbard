import React, { useState, useMemo } from 'react';
import { MoreVertical, Filter, Download, Plus, Trash2, Edit2, Link, Linkedin, CheckCircle, Clock, ChevronLeft, ChevronRight } from 'lucide-react';
import { mockData } from '../data/mockData';
import Modal from '../components/ui/Modal';
import Input from '../components/ui/Input';
import Checkbox from '../components/ui/Checkbox';
import Select from '../components/ui/Select';

const HiringPage = () => {
  // State
  const [candidates, setCandidates] = useState(mockData.hiring);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedIds, setSelectedIds] = useState(new Set());

  // Pagination State
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isEditMode, setIsEditMode] = useState(false);
  const [currentCandidate, setCurrentCandidate] = useState(null);
  const [formData, setFormData] = useState({ name: '', role: '', stage: 'Screening', source: 'LinkedIn', date: new Date().toISOString().split('T')[0] });

  // Filter Logic
  const filteredCandidates = useMemo(() => {
    return candidates.filter(c =>
      c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.role.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [candidates, searchQuery]);

  // Pagination Logic
  const totalPages = Math.ceil(filteredCandidates.length / itemsPerPage);
  const paginatedCandidates = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    return filteredCandidates.slice(start, start + itemsPerPage);
  }, [filteredCandidates, currentPage]);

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
    if (selectedIds.size === paginatedCandidates.length) {
      setSelectedIds(new Set());
    } else {
      setSelectedIds(new Set(paginatedCandidates.map(c => c.id)));
    }
  };

  // CRUD Logic
  const handleDeleteSelected = () => {
    if (confirm(`Remove ${selectedIds.size} candidates?`)) {
      setCandidates(prev => prev.filter(c => !selectedIds.has(c.id)));
      setSelectedIds(new Set());
    }
  };

  const handleOpenModal = (candidate = null) => {
    if (candidate) {
      setIsEditMode(true);
      setCurrentCandidate(candidate);
      setFormData(candidate);
    } else {
      setIsEditMode(false);
      setCurrentCandidate(null);
      setFormData({ name: '', role: '', stage: 'Screening', source: 'LinkedIn', date: new Date().toISOString().split('T')[0] });
    }
    setIsModalOpen(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isEditMode) {
      setCandidates(prev => prev.map(c => c.id === currentCandidate.id ? { ...formData, id: c.id } : c));
    } else {
      setCandidates(prev => [...prev, { ...formData, id: Date.now() }]);
    }
    setIsModalOpen(false);
  };

  const getStageStyle = (stage) => {
    switch (stage) {
      case 'Offer': return 'bg-yellow-50 dark:bg-yellow-900/20 text-yellow-700 dark:text-yellow-400 border-yellow-200 dark:border-yellow-900';
      case 'Technical': return 'bg-purple-50 dark:bg-purple-900/20 text-purple-700 dark:text-purple-400 border-purple-200 dark:border-purple-900';
      case 'Interface': return 'bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-400 border-blue-200 dark:border-blue-900';
      default: return 'bg-gray-50 dark:bg-gray-800 text-gray-600 dark:text-gray-400 border-gray-200 dark:border-gray-700';
    }
  };

  return (
    <div className="bg-white dark:bg-[#27272A] rounded-[32px] p-8 shadow-sm h-full flex flex-col transition-colors duration-300">

      {/* Header & Actions */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8">
        <div>
          <h2 className="text-2xl font-light text-gray-800 dark:text-white">Hiring Pipeline</h2>
          <p className="text-gray-400 text-sm mt-1">Track candidates progress</p>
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
                placeholder="Search candidates..."
                icon={Filter}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="flex-1 md:w-64"
              />
              <button
                onClick={() => handleOpenModal()}
                className="flex items-center gap-2 px-4 py-2 bg-[#FCD34D] text-[#1F2937] rounded-full text-sm font-medium hover:bg-yellow-400 shadow-sm shadow-yellow-200 transition-colors"
              >
                <Plus size={16} /> Add Candidate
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
                  checked={paginatedCandidates.length > 0 && selectedIds.size === paginatedCandidates.length}
                  indeterminate={selectedIds.size > 0 && selectedIds.size < paginatedCandidates.length}
                  onChange={toggleAll}
                />
              </th>
              <th className="py-2.5 font-medium pl-4">Candidate</th>
              <th className="py-2.5 font-medium">Applied Role</th>
              <th className="py-2.5 font-medium">Stage</th>
              <th className="py-2.5 font-medium">Source</th>
              <th className="py-2.5 font-medium">Date Applied</th>
              <th className="py-2.5 font-medium text-right pr-4">Action</th>
            </tr>
          </thead>
          <tbody>
            {paginatedCandidates.map((c) => (
              <tr
                key={c.id}
                className={`
                            border-b border-gray-50 dark:border-gray-800 transition-colors group
                            ${selectedIds.has(c.id) ? 'bg-yellow-50/50 dark:bg-yellow-900/10' : 'hover:bg-gray-50/50 dark:hover:bg-gray-800/50'}
                        `}
              >
                <td className="py-2.5 pl-4">
                  <Checkbox
                    checked={selectedIds.has(c.id)}
                    onChange={() => toggleSelection(c.id)}
                  />
                </td>
                <td className="py-2.5 pl-4">
                  <div className="font-medium text-gray-900 dark:text-white text-sm">{c.name}</div>
                </td>
                <td className="py-2.5 text-gray-600 dark:text-gray-400 font-medium text-sm">{c.role}</td>
                <td className="py-2.5">
                  <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium border ${getStageStyle(c.stage)}`}>
                    {c.stage}
                  </span>
                </td>
                <td className="py-2.5">
                  <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
                    {c.source === 'LinkedIn' ? <Linkedin size={14} /> : <Link size={14} />}
                    {c.source}
                  </div>
                </td>
                <td className="py-2.5 text-gray-500 dark:text-gray-400 text-sm font-medium">{c.date}</td>
                <td className="py-2.5 text-right pr-4">
                  <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button
                      onClick={() => handleOpenModal(c)}
                      className="p-1.5 text-gray-400 hover:text-gray-900 dark:hover:text-white rounded-full hover:bg-gray-100 dark:hover:bg-gray-700"
                    >
                      <Edit2 size={14} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {filteredCandidates.length === 0 && (
          <div className="text-center py-12 text-gray-400 text-sm">
            No candidates found matching "{searchQuery}"
          </div>
        )}
      </div>

      {/* Pagination Footer */}
      <div className="flex items-center justify-between border-t border-gray-100 dark:border-gray-800 pt-4 mt-2">
        <span className="text-xs text-gray-400">
          Showing <span className="font-medium text-gray-900 dark:text-white">{Math.min((currentPage - 1) * itemsPerPage + 1, filteredCandidates.length)}</span> to <span className="font-medium text-gray-900 dark:text-white">{Math.min(currentPage * itemsPerPage, filteredCandidates.length)}</span> of {filteredCandidates.length} entries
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
        title={isEditMode ? "Update Candidate" : "New Candidate"}
      >
        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide mb-1.5 ml-1">Candidate Details</label>
            <div className="grid grid-cols-2 gap-4">
              <Input
                required
                value={formData.name}
                onChange={e => setFormData({ ...formData, name: e.target.value })}
                placeholder="Full Name"
              />
              <Input
                required
                value={formData.role}
                onChange={e => setFormData({ ...formData, role: e.target.value })}
                placeholder="Applied Role"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide mb-1.5 ml-1">Workflow</label>
            <div className="grid grid-cols-2 gap-4">
              <Select
                options={[
                  { label: 'Screening', value: 'Screening' },
                  { label: 'Technical', value: 'Technical' },
                  { label: 'Interface', value: 'Interface' },
                  { label: 'Offer', value: 'Offer' }
                ]}
                value={formData.stage}
                onChange={(val) => setFormData({ ...formData, stage: val })}
                placeholder="Stage"
              />
              <Select
                options={[
                  { label: 'LinkedIn', value: 'LinkedIn' },
                  { label: 'Indeed', value: 'Indeed' },
                  { label: 'Referral', value: 'Referral' },
                  { label: 'Website', value: 'Website' }
                ]}
                value={formData.source}
                onChange={(val) => setFormData({ ...formData, source: val })}
                placeholder="Source"
                searchable
              />
            </div>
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
              {isEditMode ? 'Update' : 'Add Candidate'}
            </button>
          </div>
        </form>
      </Modal>

    </div>
  );
};

export default HiringPage;
