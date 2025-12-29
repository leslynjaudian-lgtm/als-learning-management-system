import React, { useState } from 'react';
import { DataTable, Column } from '../../components/DataTable';
import { StatusBadge } from '../../components/StatusBadge';
import { ProgressBar } from '../../components/ProgressBar';
import { mockLearners, mockClasses } from '../../data/mockData';
import { Learner } from '../../types';
import { Award, CheckCircle } from 'lucide-react';

export default function TeacherAssessment() {
  const teacherId = 'T001';
  const assignedClasses = mockClasses.filter((c) => c.teacherId === teacherId);
  const assignedClassIds = assignedClasses.map((c) => c.id);
  
  const [activeTab, setActiveTab] = useState<'qualified' | 'completed'>('qualified');

  const qualifiedLearners = mockLearners.filter(
    (l) => assignedClassIds.includes(l.classId || '') && l.aeQualified && !l.aeCompleted
  );
  const completedLearners = mockLearners.filter(
    (l) => assignedClassIds.includes(l.classId || '') && l.aeCompleted
  );

  const columns: Column<Learner>[] = [
    { key: 'name', header: 'Learner Name' },
    { key: 'barangay', header: 'Barangay' },
    {
      key: 'classId',
      header: 'Class',
      render: (item) => {
        const classData = mockClasses.find((c) => c.id === item.classId);
        return classData ? classData.name : <span className="text-gray-400">Not assigned</span>;
      },
    },
    {
      key: 'progress',
      header: 'Progress',
      render: (item) => <ProgressBar progress={item.progress} showLabel height="sm" />,
    },
    {
      key: 'status',
      header: 'Status',
      render: (item) => (
        <StatusBadge status={item.aeCompleted ? 'Completed' : 'Qualified'} />
      ),
    },
  ];

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-gray-900 mb-2">A&E Assessment</h1>
        <p className="text-gray-600">View learners qualified for and who have completed A&E from your classes</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 mb-1">Qualified for A&E</p>
              <p className="text-3xl text-yellow-800">{qualifiedLearners.length}</p>
            </div>
            <div className="p-4 rounded-lg bg-yellow-50 text-yellow-600">
              <Award className="w-8 h-8" />
            </div>
          </div>
        </div>
        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 mb-1">A&E Completed</p>
              <p className="text-3xl text-green-800">{completedLearners.length}</p>
            </div>
            <div className="p-4 rounded-lg bg-green-50 text-green-600">
              <CheckCircle className="w-8 h-8" />
            </div>
          </div>
        </div>
      </div>

      <div className="mb-6 border-b border-gray-200">
        <div className="flex gap-2">
          <button
            onClick={() => setActiveTab('qualified')}
            className={`px-6 py-3 border-b-2 transition-colors ${
              activeTab === 'qualified'
                ? 'border-blue-600 text-blue-600'
                : 'border-transparent text-gray-600 hover:text-gray-900'
            }`}
          >
            Qualified for A&E ({qualifiedLearners.length})
          </button>
          <button
            onClick={() => setActiveTab('completed')}
            className={`px-6 py-3 border-b-2 transition-colors ${
              activeTab === 'completed'
                ? 'border-blue-600 text-blue-600'
                : 'border-transparent text-gray-600 hover:text-gray-900'
            }`}
          >
            A&E Completed ({completedLearners.length})
          </button>
        </div>
      </div>

      {activeTab === 'qualified' ? (
        <DataTable
          columns={columns}
          data={qualifiedLearners}
          searchable
          searchPlaceholder="Search learners..."
          emptyMessage="No learners qualified for A&E"
        />
      ) : (
        <DataTable
          columns={columns}
          data={completedLearners}
          searchable
          searchPlaceholder="Search learners..."
          emptyMessage="No learners have completed A&E"
        />
      )}
    </div>
  );
}
