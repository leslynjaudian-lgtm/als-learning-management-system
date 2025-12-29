import React, { useState } from 'react';
import { FileText, Download, Plus, Calendar, CheckCircle, Clock } from 'lucide-react';
import { DataTable } from '../../components/DataTable';
import { StatusBadge } from '../../components/StatusBadge';
import { Modal } from '../../components/Modal';

export default function VolunteerReports() {
  const [showReportModal, setShowReportModal] = useState(false);
  const [reportClass, setReportClass] = useState('');
  const [reportDate, setReportDate] = useState('');
  const [reportContent, setReportContent] = useState('');
  const [reportType, setReportType] = useState('session');

  // Mock data
  const reports = [
    {
      id: '1',
      title: 'Session Report - Dec 16, 2025',
      class: 'Basic Literacy - Barangay San Isidro',
      type: 'Session Report',
      date: 'Dec 16, 2025',
      status: 'submitted' as const,
    },
    {
      id: '2',
      title: 'Weekly Progress Report',
      class: 'Elementary Level - Barangay Malaya',
      type: 'Progress Report',
      date: 'Dec 15, 2025',
      status: 'submitted' as const,
    },
    {
      id: '3',
      title: 'Session Report - Dec 13, 2025',
      class: 'Basic Literacy - Barangay San Isidro',
      type: 'Session Report',
      date: 'Dec 13, 2025',
      status: 'submitted' as const,
    },
  ];

  const classes = [
    'Basic Literacy - Barangay San Isidro',
    'Elementary Level - Barangay Malaya',
  ];

  const stats = [
    {
      label: 'Total Reports',
      value: reports.length.toString(),
      icon: FileText,
      color: 'bg-blue-100 text-blue-700',
    },
    {
      label: 'This Month',
      value: '12',
      icon: Calendar,
      color: 'bg-green-100 text-green-700',
    },
    {
      label: 'Submitted',
      value: reports.filter(r => r.status === 'submitted').length.toString(),
      icon: CheckCircle,
      color: 'bg-purple-100 text-purple-700',
    },
  ];

  const columns = [
    {
      header: 'Report Title',
      accessor: 'title' as const,
      render: (value: string) => (
        <div className="flex items-center gap-2">
          <FileText className="w-4 h-4 text-gray-400" />
          {value}
        </div>
      ),
    },
    {
      header: 'Class',
      accessor: 'class' as const,
    },
    {
      header: 'Type',
      accessor: 'type' as const,
    },
    {
      header: 'Date',
      accessor: 'date' as const,
      render: (value: string) => (
        <div className="flex items-center gap-2">
          <Calendar className="w-4 h-4 text-gray-400" />
          {value}
        </div>
      ),
    },
    {
      header: 'Status',
      accessor: 'status' as const,
      render: (value: 'submitted' | 'draft' | 'pending') => (
        <StatusBadge status={value} />
      ),
    },
    {
      header: 'Actions',
      accessor: 'id' as const,
      render: (value: string) => (
        <button className="flex items-center gap-2 px-3 py-1.5 text-sm text-blue-600 hover:bg-blue-50 rounded-lg transition-colors">
          <Download className="w-4 h-4" />
          Download
        </button>
      ),
    },
  ];

  const handleSubmitReport = () => {
    // Handle report submission
    console.log('Submitting report:', {
      reportClass,
      reportDate,
      reportContent,
      reportType,
    });
    setShowReportModal(false);
    setReportClass('');
    setReportDate('');
    setReportContent('');
    setReportType('session');
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-gray-900 mb-2">Reports</h1>
          <p className="text-gray-600">
            Submit and manage your volunteer session and progress reports.
          </p>
        </div>
        <button
          onClick={() => setShowReportModal(true)}
          className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
        >
          <Plus className="w-4 h-4" />
          Submit Report
        </button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div key={stat.label} className="bg-white rounded-lg border border-gray-200 p-6">
              <div className="flex items-center gap-3">
                <div className={`w-12 h-12 rounded-lg ${stat.color} flex items-center justify-center`}>
                  <Icon className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-2xl text-gray-900">{stat.value}</p>
                  <p className="text-gray-600">{stat.label}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Report Guidelines */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
        <h2 className="text-gray-900 mb-3">Report Guidelines</h2>
        <ul className="space-y-2 text-gray-700">
          <li className="flex items-start gap-2">
            <CheckCircle className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
            <span>Submit a session report after each teaching session</span>
          </li>
          <li className="flex items-start gap-2">
            <CheckCircle className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
            <span>Include details about topics covered, learner participation, and challenges</span>
          </li>
          <li className="flex items-start gap-2">
            <CheckCircle className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
            <span>Submit weekly progress reports to track learner development</span>
          </li>
          <li className="flex items-start gap-2">
            <CheckCircle className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
            <span>Reports help coordinators and teachers monitor class progress</span>
          </li>
        </ul>
      </div>

      {/* Reports Table */}
      <div className="bg-white rounded-lg border border-gray-200">
        <div className="px-6 py-4 border-b border-gray-200">
          <h2 className="text-gray-900">Submitted Reports</h2>
        </div>
        <DataTable
          data={reports}
          columns={columns}
          emptyMessage="No reports found"
        />
      </div>

      {/* Submit Report Modal */}
      <Modal
        isOpen={showReportModal}
        onClose={() => setShowReportModal(false)}
        title="Submit Report"
      >
        <div className="space-y-4">
          <div>
            <label className="block text-sm text-gray-700 mb-2">Report Type</label>
            <select
              value={reportType}
              onChange={(e) => setReportType(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="session">Session Report</option>
              <option value="progress">Progress Report</option>
              <option value="incident">Incident Report</option>
            </select>
          </div>
          <div>
            <label className="block text-sm text-gray-700 mb-2">Class</label>
            <select
              value={reportClass}
              onChange={(e) => setReportClass(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="">Select a class</option>
              {classes.map((cls) => (
                <option key={cls} value={cls}>
                  {cls}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm text-gray-700 mb-2">Date</label>
            <input
              type="date"
              value={reportDate}
              onChange={(e) => setReportDate(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          <div>
            <label className="block text-sm text-gray-700 mb-2">Report Content</label>
            <textarea
              value={reportContent}
              onChange={(e) => setReportContent(e.target.value)}
              rows={6}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="Describe the session, topics covered, learner participation, challenges, and recommendations..."
            />
          </div>
          <div className="flex justify-end gap-3 pt-4">
            <button
              onClick={() => setShowReportModal(false)}
              className="px-4 py-2 text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50"
            >
              Cancel
            </button>
            <button
              onClick={handleSubmitReport}
              disabled={!reportClass || !reportDate || !reportContent}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Submit Report
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
