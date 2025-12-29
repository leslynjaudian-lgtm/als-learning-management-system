import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import { mockClasses, mockLearners, mockModules, mockAttendance, mockLearnerProgress, mockAnnouncements } from '../../data/mockData';
import { DataTable, Column } from '../../components/DataTable';
import { Modal } from '../../components/Modal';
import { StatusBadge } from '../../components/StatusBadge';
import { ProgressBar } from '../../components/ProgressBar';
import { Upload, Calendar, FileText, Plus, BookOpen, Megaphone, AlertCircle } from 'lucide-react';
import { Learner, Module, Attendance, Announcement } from '../../types';

export default function TeacherClassDetails() {
  const { classId } = useParams<{ classId: string }>();
  const [activeTab, setActiveTab] = useState<'learners' | 'attendance' | 'materials' | 'progress' | 'announcements'>('learners');
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);
  const [uploadType, setUploadType] = useState<'Pre-test' | 'Module' | 'Post-test'>('Module');
  const [modules, setModules] = useState(mockModules);
  const [isAnnouncementModalOpen, setIsAnnouncementModalOpen] = useState(false);
  const [announcements, setAnnouncements] = useState(mockAnnouncements);
  const [announcementForm, setAnnouncementForm] = useState({
    title: '',
    message: '',
    priority: 'normal' as 'normal' | 'important' | 'urgent',
  });

  const classData = mockClasses.find((c) => c.id === classId);
  const classLearners = mockLearners.filter((l) => l.classId === classId);
  const classModules = modules.filter((m) => m.classId === classId);
  const classAttendance = mockAttendance.filter((a) => a.classId === classId);
  const classAnnouncements = announcements.filter((a) => a.classId === classId);

  if (!classData) {
    return <div className="text-center py-8">Class not found</div>;
  }

  const tabs = [
    { id: 'learners' as const, label: 'Learners', icon: <FileText className="w-5 h-5" /> },
    { id: 'materials' as const, label: 'Learning Materials', icon: <Upload className="w-5 h-5" /> },
    { id: 'attendance' as const, label: 'Attendance', icon: <Calendar className="w-5 h-5" /> },
    { id: 'progress' as const, label: 'Progress', icon: <FileText className="w-5 h-5" /> },
    { id: 'announcements' as const, label: 'Announcements', icon: <Megaphone className="w-5 h-5" /> },
  ];

  const learnerColumns: Column<Learner>[] = [
    { key: 'name', header: 'Learner Name' },
    { key: 'clcArea', header: 'CLC Area' },
    { key: 'educationalLevel', header: 'Educational Level' },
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

  const announcementColumns: Column<Announcement>[] = [
    { key: 'title', header: 'Title' },
    { key: 'message', header: 'Message' },
    {
      key: 'priority',
      header: 'Priority',
      render: (item) => <StatusBadge status={item.priority} />,
    },
  ];

  return (
    <div>
      {/* Class Header */}
      <div className="bg-white border border-gray-200 rounded-lg p-6 mb-6">
        <div className="flex items-start justify-between">
          <div className="flex items-start gap-4">
            <div className="w-16 h-16 bg-blue-100 rounded-lg flex items-center justify-center">
              <BookOpen className="w-8 h-8 text-blue-600" />
            </div>
            <div>
              <h1 className="text-gray-900 mb-2">{classData.name}</h1>
              <div className="flex flex-wrap gap-4 text-sm text-gray-600">
                <span className="flex items-center gap-1">
                  <span className="text-gray-500">CLC Area:</span> {classData.clcArea}
                </span>
                <span>•</span>
                <span className="flex items-center gap-1">
                  <span className="text-gray-500">Level:</span> {classData.educationalLevel}
                </span>
                <span>•</span>
                <span className="flex items-center gap-1">
                  <span className="text-gray-500">Learners:</span> {classData.learnerCount}
                </span>
              </div>
            </div>
          </div>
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
        <DataTable
          columns={learnerColumns}
          data={classLearners}
          searchable
          searchPlaceholder="Search learners..."
          emptyMessage="No learners in this class"
        />
      )}

      {activeTab === 'attendance' && (
        <DataTable
          columns={attendanceColumns}
          data={classAttendance}
          searchable
          searchPlaceholder="Search attendance..."
          emptyMessage="No attendance records"
        />
      )}

      {activeTab === 'materials' && (
        <div>
          <div className="mb-4 flex justify-end">
            <button
              onClick={() => setIsUploadModalOpen(true)}
              className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 flex items-center gap-2"
            >
              <Upload className="w-5 h-5" />
              Upload Material
            </button>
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
      )}

      {activeTab === 'announcements' && (
        <div>
          <div className="mb-4 flex justify-end">
            <button
              onClick={() => setIsAnnouncementModalOpen(true)}
              className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 flex items-center gap-2"
            >
              <Megaphone className="w-5 h-5" />
              Add Announcement
            </button>
          </div>
          <DataTable
            columns={announcementColumns}
            data={classAnnouncements}
            searchable
            searchPlaceholder="Search announcements..."
            emptyMessage="No announcements"
          />
        </div>
      )}

      <Modal
        isOpen={isUploadModalOpen}
        onClose={() => setIsUploadModalOpen(false)}
        title="Upload Learning Material"
      >
        <form className="space-y-4">
          <div>
            <label className="block text-gray-700 mb-2">Material Type</label>
            <select
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white"
              value={uploadType}
              onChange={(e) => setUploadType(e.target.value as 'Pre-test' | 'Module' | 'Post-test')}
            >
              <option>Pre-test</option>
              <option>Module</option>
              <option>Post-test</option>
            </select>
          </div>
          <div>
            <label className="block text-gray-700 mb-2">Material Title</label>
            <input
              type="text"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white"
              placeholder="Enter material title"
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
              onClick={() => setIsUploadModalOpen(false)}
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

      <Modal
        isOpen={isAnnouncementModalOpen}
        onClose={() => setIsAnnouncementModalOpen(false)}
        title="Add Announcement"
      >
        <form className="space-y-4">
          <div>
            <label className="block text-gray-700 mb-2">Title</label>
            <input
              type="text"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white"
              placeholder="Enter announcement title"
              value={announcementForm.title}
              onChange={(e) => setAnnouncementForm({ ...announcementForm, title: e.target.value })}
            />
          </div>
          <div>
            <label className="block text-gray-700 mb-2">Message</label>
            <textarea
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white"
              placeholder="Enter announcement message"
              value={announcementForm.message}
              onChange={(e) => setAnnouncementForm({ ...announcementForm, message: e.target.value })}
            />
          </div>
          <div>
            <label className="block text-gray-700 mb-2">Priority</label>
            <select
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white"
              value={announcementForm.priority}
              onChange={(e) => setAnnouncementForm({ ...announcementForm, priority: e.target.value as 'normal' | 'important' | 'urgent' })}
            >
              <option value="normal">Normal</option>
              <option value="important">Important</option>
              <option value="urgent">Urgent</option>
            </select>
          </div>
          <div className="flex gap-3 pt-4">
            <button
              type="button"
              onClick={() => setIsAnnouncementModalOpen(false)}
              className="flex-1 px-6 py-3 border border-gray-300 rounded-lg hover:bg-gray-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
            >
              Add Announcement
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}