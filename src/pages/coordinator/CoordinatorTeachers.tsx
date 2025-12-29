import React, { useState } from 'react';
import { DataTable, Column } from '../../components/DataTable';
import { Modal } from '../../components/Modal';
import { StatusBadge } from '../../components/StatusBadge';
import { mockTeachers, mockClasses } from '../../data/mockData';
import { Teacher } from '../../types';
import { Plus } from 'lucide-react';

export default function CoordinatorTeachers() {
  const [teachers, setTeachers] = useState(mockTeachers);
  const [isAssignModalOpen, setIsAssignModalOpen] = useState(false);
  const [selectedTeacher, setSelectedTeacher] = useState<Teacher | null>(null);
  const [selectedClassIds, setSelectedClassIds] = useState<string[]>([]);

  const columns: Column<Teacher>[] = [
    { key: 'name', header: 'Teacher Name' },
    {
      key: 'assignedClassIds',
      header: 'Assigned Classes',
      render: (item) => {
        const classes = mockClasses.filter((c) => item.assignedClassIds.includes(c.id));
        return classes.length > 0 ? (
          <div className="space-y-1">
            {classes.map((cls) => (
              <div key={cls.id} className="text-sm">
                {cls.name}
              </div>
            ))}
          </div>
        ) : (
          <span className="text-gray-400">No classes assigned</span>
        );
      },
    },
    {
      key: 'status',
      header: 'Status',
      render: (item) => <StatusBadge status={item.status} />,
    },
    {
      key: 'actions',
      header: 'Actions',
      render: (item) => (
        <button
          onClick={() => {
            setSelectedTeacher(item);
            setSelectedClassIds(item.assignedClassIds);
            setIsAssignModalOpen(true);
          }}
          className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
        >
          Assign to Class
        </button>
      ),
    },
  ];

  const handleAssign = () => {
    if (selectedTeacher) {
      // In a real app, this would update the database
      setTeachers(
        teachers.map((t) =>
          t.id === selectedTeacher.id ? { ...t, assignedClassIds: selectedClassIds } : t
        )
      );
      setIsAssignModalOpen(false);
      setSelectedTeacher(null);
      setSelectedClassIds([]);
    }
  };

  const handleClassToggle = (classId: string) => {
    if (selectedClassIds.includes(classId)) {
      setSelectedClassIds(selectedClassIds.filter((id) => id !== classId));
    } else {
      setSelectedClassIds([...selectedClassIds, classId]);
    }
  };

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-gray-900 mb-2">Teacher Management</h1>
          <p className="text-gray-600">Manage ALS teachers and their class assignments</p>
        </div>
        <button className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 flex items-center gap-2">
          <Plus className="w-5 h-5" />
          Add Teacher
        </button>
      </div>

      <DataTable
        columns={columns}
        data={teachers}
        searchable
        searchPlaceholder="Search teachers..."
        emptyMessage="No teachers found"
      />

      <Modal
        isOpen={isAssignModalOpen}
        onClose={() => {
          setIsAssignModalOpen(false);
          setSelectedTeacher(null);
          setSelectedClassIds([]);
        }}
        title="Assign Classes to Teacher"
      >
        <div className="space-y-4">
          <p className="text-gray-600">
            Select classes to assign to <strong>{selectedTeacher?.name}</strong>
          </p>
          <div className="space-y-2 max-h-96 overflow-y-auto">
            {mockClasses.map((cls) => (
              <label
                key={cls.id}
                className="flex items-center gap-3 p-3 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer"
              >
                <input
                  type="checkbox"
                  checked={selectedClassIds.includes(cls.id)}
                  onChange={() => handleClassToggle(cls.id)}
                  className="w-5 h-5 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                />
                <div className="flex-1">
                  <div className="text-gray-900">{cls.name}</div>
                  <div className="text-sm text-gray-600">{cls.clcArea}</div>
                </div>
              </label>
            ))}
          </div>
          <div className="flex gap-3 pt-4">
            <button
              onClick={() => {
                setIsAssignModalOpen(false);
                setSelectedTeacher(null);
                setSelectedClassIds([]);
              }}
              className="flex-1 px-6 py-3 border border-gray-300 rounded-lg hover:bg-gray-50"
            >
              Cancel
            </button>
            <button
              onClick={handleAssign}
              className="flex-1 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
            >
              Assign Classes
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
}