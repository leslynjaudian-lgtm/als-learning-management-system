import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import { mockClasses, mockLearners, mockModules, mockAttendance, mockLearnerProgress } from '../../data/mockData';
import { DataTable, Column } from '../../components/DataTable';
import { Modal } from '../../components/Modal';
import { StatusBadge } from '../../components/StatusBadge';
import { ProgressBar } from '../../components/ProgressBar';
import { Plus, Upload, Calendar, FileText } from 'lucide-react';
import { Learner, Module, Attendance } from '../../types';

export default function CoordinatorClassDetails() {
  const { classId } = useParams<{ classId: string }>();
  const [activeTab, setActiveTab] = useState<'learners' | 'materials' | 'attendance' | 'progress'>('learners');
  const [isAddLearnerModalOpen, setIsAddLearnerModalOpen] = useState(false);
  const [isUploadModuleModalOpen, setIsUploadModuleModalOpen] = useState(false);

  const classData = mockClasses.find((c) => c.id === classId);
  const classLearners = mockLearners.filter((l) => l.classId === classId);
  const classModules = mockModules.filter((m) => m.classId === classId);
  const classAttendance = mockAttendance.filter((a) => a.classId === classId);

  if (!classData) {
    return <div className="text-center py-8">Class not found</div>;
  }

  const tabs = [
    { id: 'learners' as const, label: 'Learners', icon: <FileText className="w-5 h-5" /> },
    { id: 'materials' as const, label: 'Learning Materials', icon: <Upload className="w-5 h-5" /> },
    { id: 'attendance' as const, label: 'Attendance', icon: <Calendar className="w-5 h-5" /> },
    { id: 'progress' as const, label: 'Progress', icon: <FileText className="w-5 h-5" /> },
  ];

  const learnerColumns: Column<Learner>[] = [
    { key: 'name', header: 'Learner Name' },
    { key: 'clcArea', header: 'CLC Area' },
    {
      key: 'enrollmentStatus',
      header: 'Status',
      render: (item) => <StatusBadge status={item.enrollmentStatus} />,
    },
    {
      key: 'progress',
      header: 'Progress',
      render: (item) => <ProgressBar progress={item.progress} showLabel height="sm" />,
    },
  ];

  const moduleColumns: Column<Module>[] = [
    { key: 'title', header: 'Module Title' },
    {
      key: 'uploadedBy',
      header: 'Uploaded By',
      render: (item) => (
        <div>
          <div>{item.uploadedBy}</div>
          <div className="text-sm text-gray-500 capitalize">({item.uploadedByRole})</div>
        </div>
      ),
    },
    { key: 'dateUploaded', header: 'Date' },
    { key: 'fileType', header: 'Type' },
    {
      key: 'status',
      header: 'Status',
      render: (item) => <StatusBadge status={item.status} />,
    },
  ];

  const attendanceColumns: Column<Attendance>[] = [
    { key: 'learnerName', header: 'Learner Name' },
    { key: 'date', header: 'Date' },
    {
      key: 'present',
      header: 'Status',
      render: (item) => <StatusBadge status={item.present ? 'Present' : 'Absent'} />,
    },
    { 
      key: 'signedBy', 
      header: 'Signed By',
      render: (item) => item.signedBy || <span className="text-gray-400">Not signed</span>
    },
  ];

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-gray-900 mb-2">{classData.name}</h1>
        <div className="flex gap-4 text-gray-600">
          <span>CLC Area: {classData.clcArea}</span>
          <span>•</span>
          <span>Teacher: {classData.teacherName || 'Not assigned'}</span>
          <span>•</span>
          <span>Learners: {classData.learnerCount}</span>
        </div>
      </div>

      <div className="mb-6 border-b border-gray-200">
        <div className="flex gap-2">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-6 py-3 flex items-center gap-2 border-b-2 transition-colors ${
                activeTab === tab.id
                  ? 'border-blue-600 text-blue-600'
                  : 'border-transparent text-gray-600 hover:text-gray-900'
              }`}
            >
              {tab.icon}
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {activeTab === 'learners' && (
        <div>
          <div className="mb-4 flex justify-end">
            <button
              onClick={() => setIsAddLearnerModalOpen(true)}
              className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 flex items-center gap-2"
            >
              <Plus className="w-5 h-5" />
              Add Learner
            </button>
          </div>
          <DataTable
            columns={learnerColumns}
            data={classLearners}
            searchable
            searchPlaceholder="Search learners..."
            emptyMessage="No learners in this class"
          />
        </div>
      )}

      {activeTab === 'attendance' && (
        <div>
          <DataTable
            columns={attendanceColumns}
            data={classAttendance}
            searchable
            searchPlaceholder="Search attendance..."
            emptyMessage="No attendance records"
          />
          <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
            <p className="text-blue-900">
              <strong>Learner Attendance Signing:</strong> Learners can sign their attendance at{' '}
              <a href="/attendance-signing" className="underline">
                /attendance-signing
              </a>
            </p>
          </div>
        </div>
      )}

      {activeTab === 'materials' && (
        <div>
          <div className="mb-6 bg-blue-50 border border-blue-200 rounded-lg p-4">
            <p className="text-blue-900 text-sm">
              <strong>Note for Coordinator:</strong> Only teachers can upload learning materials (Pre-test, Module, Post-test). You can view uploaded materials here.
            </p>
          </div>
          <DataTable
            columns={moduleColumns}
            data={classModules}
            searchable
            searchPlaceholder="Search modules..."
            emptyMessage="No modules uploaded"
          />
        </div>
      )}

      {activeTab === 'progress' && (
        <div>
          <div className="space-y-6">
            {classLearners.map((learner) => {
              const learnerProgress = mockLearnerProgress.filter(
                (p) => p.learnerId === learner.id
              );
              return (
                <div key={learner.id} className="bg-white border border-gray-200 rounded-lg p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <h3 className="text-gray-900">{learner.name}</h3>
                      <p className="text-gray-600">Overall Progress: {learner.progress}%</p>
                    </div>
                    <ProgressBar progress={learner.progress} showLabel={false} height="md" />
                  </div>
                  <div className="space-y-3">
                    {learnerProgress.map((progress) => {
                      const module = mockModules.find((m) => m.id === progress.moduleId);
                      return (
                        <div key={progress.moduleId} className="flex items-center justify-between">
                          <span className="text-gray-700">{module?.title}</span>
                          <StatusBadge status={progress.status} variant="small" />
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      <Modal
        isOpen={isAddLearnerModalOpen}
        onClose={() => setIsAddLearnerModalOpen(false)}
        title="Add Learner to Class"
      >
        <p className="text-gray-600 mb-4">
          Select learners from the master list to add to this class.
        </p>
        <div className="flex gap-3 pt-4">
          <button
            onClick={() => setIsAddLearnerModalOpen(false)}
            className="flex-1 px-6 py-3 border border-gray-300 rounded-lg hover:bg-gray-50"
          >
            Cancel
          </button>
          <button className="flex-1 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
            Add Selected
          </button>
        </div>
      </Modal>

      <Modal
        isOpen={isUploadModuleModalOpen}
        onClose={() => setIsUploadModuleModalOpen(false)}
        title="Upload Learning Module"
      >
        <form className="space-y-4">
          <div>
            <label className="block text-gray-700 mb-2">Module Title</label>
            <input
              type="text"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white"
              placeholder="Enter module title"
            />
          </div>
          <div>
            <label className="block text-gray-700 mb-2">File Type</label>
            <select className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white">
              <option>PDF</option>
              <option>Image</option>
              <option>Activity</option>
            </select>
          </div>
          <div>
            <label className="block text-gray-700 mb-2">Upload File</label>
            <input
              type="file"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white"
            />
          </div>
          <div className="flex gap-3 pt-4">
            <button
              type="button"
              onClick={() => setIsUploadModuleModalOpen(false)}
              className="flex-1 px-6 py-3 border border-gray-300 rounded-lg hover:bg-gray-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
            >
              Upload
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}