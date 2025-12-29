import React, { useState } from 'react';
import { DataTable, Column } from '../../components/DataTable';
import { Modal } from '../../components/Modal';
import { StatusBadge } from '../../components/StatusBadge';
import { AF2EnrollmentForm } from '../../components/AF2EnrollmentForm';
import { mockLearners, mockClasses, clcAreas } from '../../data/mockData';
import { Learner } from '../../types';
import { Plus, UserPlus, ClipboardList } from 'lucide-react';

export default function CoordinatorLearners() {
  const [learners, setLearners] = useState(mockLearners);
  const [selectedClcArea, setSelectedClcArea] = useState<string>('');
  const [selectedStatus, setSelectedStatus] = useState<string>('');
  const [selectedLearners, setSelectedLearners] = useState<Set<string>>(new Set());
  const [isAdmissionModalOpen, setIsAdmissionModalOpen] = useState(false);
  const [isAssignClassModalOpen, setIsAssignClassModalOpen] = useState(false);
  const [selectedClassId, setSelectedClassId] = useState('');

  const filteredLearners = learners.filter((learner) => {
    if (selectedClcArea && learner.clcArea !== selectedClcArea) return false;
    if (selectedStatus && learner.enrollmentStatus !== selectedStatus) return false;
    return true;
  });

  const columns: Column<Learner>[] = [
    { key: 'name', header: 'Learner Name' },
    { key: 'clcArea', header: 'CLC Area' },
    { key: 'educationalLevel', header: 'Educational Level' },
    {
      key: 'enrollmentStatus',
      header: 'Status',
      render: (item) => <StatusBadge status={item.enrollmentStatus} />,
    },
    {
      key: 'classId',
      header: 'Assigned Class',
      render: (item) => {
        const classData = mockClasses.find((c) => c.id === item.classId);
        return classData ? classData.name : <span className="text-gray-400">Not assigned</span>;
      },
    },
  ];

  const handleSelectItem = (id: string) => {
    const newSelected = new Set(selectedLearners);
    if (newSelected.has(id)) {
      newSelected.delete(id);
    } else {
      newSelected.add(id);
    }
    setSelectedLearners(newSelected);
  };

  const handleSelectAll = (selected: boolean) => {
    if (selected) {
      setSelectedLearners(new Set(filteredLearners.map((l) => l.id)));
    } else {
      setSelectedLearners(new Set());
    }
  };

  const handleAddToClass = () => {
    if (selectedClassId && selectedLearners.size > 0) {
      // In a real app, this would update the database
      setIsAssignClassModalOpen(false);
      setSelectedLearners(new Set());
      setSelectedClassId('');
    }
  };

  const handleAdmissionSubmit = (learnerData: Partial<Learner>) => {
    const newLearner: Learner = {
      id: `L${String(learners.length + 1).padStart(3, '0')}`,
      progress: 0,
      ...learnerData,
    } as Learner;
    
    setLearners([...learners, newLearner]);
    setIsAdmissionModalOpen(false);
  };

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-gray-900 mb-2">Learner Management</h1>
          <p className="text-gray-600">Master list of all ALS learners</p>
        </div>
        <div className="flex gap-3">
          {selectedLearners.size > 0 && (
            <button
              onClick={() => setIsAssignClassModalOpen(true)}
              className="px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 flex items-center gap-2"
            >
              <UserPlus className="w-5 h-5" />
              Add to Class ({selectedLearners.size})
            </button>
          )}
          <button
            onClick={() => setIsAdmissionModalOpen(true)}
            className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 flex items-center gap-2"
          >
            <Plus className="w-5 h-5" />
            Add Learner
          </button>
        </div>
      </div>

      <div className="mb-6 flex gap-4">
        <select
          value={selectedClcArea}
          onChange={(e) => setSelectedClcArea(e.target.value)}
          className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white"
        >
          <option value="">All CLC Areas</option>
          {clcAreas.map((clcArea) => (
            <option key={clcArea} value={clcArea}>
              {clcArea}
            </option>
          ))}
        </select>

        <select
          value={selectedStatus}
          onChange={(e) => setSelectedStatus(e.target.value)}
          className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white"
        >
          <option value="">All Status</option>
          <option value="Enrolled">Enrolled</option>
          <option value="Completed">Completed</option>
        </select>
      </div>

      <DataTable
        columns={columns}
        data={filteredLearners}
        searchable
        searchPlaceholder="Search learners..."
        selectable
        selectedItems={selectedLearners}
        onSelectItem={handleSelectItem}
        onSelectAll={handleSelectAll}
        getItemId={(item) => item.id}
        emptyMessage="No learners found"
      />

      <Modal
        isOpen={isAssignClassModalOpen}
        onClose={() => setIsAssignClassModalOpen(false)}
        title="Add Learners to Class"
      >
        <div className="space-y-4">
          <p className="text-gray-600">
            Selected {selectedLearners.size} learner(s). Choose a class to add them to.
          </p>
          <div>
            <label className="block text-gray-700 mb-2">Select Class</label>
            <select
              value={selectedClassId}
              onChange={(e) => setSelectedClassId(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white"
            >
              <option value="">Choose a class</option>
              {mockClasses.map((cls) => (
                <option key={cls.id} value={cls.id}>
                  {cls.name} - {cls.clcArea}
                </option>
              ))}
            </select>
          </div>
          <div className="flex gap-3 pt-4">
            <button
              onClick={() => setIsAssignClassModalOpen(false)}
              className="flex-1 px-6 py-3 border border-gray-300 rounded-lg hover:bg-gray-50"
            >
              Cancel
            </button>
            <button
              onClick={handleAddToClass}
              disabled={!selectedClassId}
              className="flex-1 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Add to Class
            </button>
          </div>
        </div>
      </Modal>

      <Modal
        isOpen={isAdmissionModalOpen}
        onClose={() => setIsAdmissionModalOpen(false)}
        title="Learner Admission - AF2 Form"
      >
        <AF2EnrollmentForm 
          onSubmit={handleAdmissionSubmit}
          onCancel={() => setIsAdmissionModalOpen(false)}
        />
      </Modal>
    </div>
  );
}