import React, { useState } from 'react';
import { DataTable, Column } from '../../components/DataTable';
import { Modal } from '../../components/Modal';
import { StatusBadge } from '../../components/StatusBadge';
import { mockReports } from '../../data/mockData';
import { Report } from '../../types';
import { Eye, CheckCircle, FileText, Upload } from 'lucide-react';

export default function CoordinatorReports() {
  const [reports, setReports] = useState(mockReports);
  const [selectedReport, setSelectedReport] = useState<Report | null>(null);
  const [isViewModalOpen, setIsViewModalOpen] = useState(false);
  const [isImportModalOpen, setIsImportModalOpen] = useState(false);

  const columns: Column<Report>[] = [
    { key: 'title', header: 'Report Title' },
    {
      key: 'submittedBy',
      header: 'Submitted By',
      render: (item) => (
        <div>
          <div>{item.submittedBy}</div>
          <div className="text-sm text-gray-500 capitalize">({item.submittedByRole})</div>
        </div>
      ),
    },
    { 
      key: 'className', 
      header: 'Class',
      render: (item) => item.className || <span className="text-gray-400">General</span>
    },
    { key: 'dateSubmitted', header: 'Date Submitted' },
    {
      key: 'status',
      header: 'Status',
      render: (item) => <StatusBadge status={item.status} />,
    },
    {
      key: 'actions',
      header: 'Actions',
      render: (item) => (
        <div className="flex gap-2">
          <button
            onClick={() => {
              setSelectedReport(item);
              setIsViewModalOpen(true);
            }}
            className="px-3 py-1 bg-blue-600 text-white rounded-lg hover:bg-blue-700 flex items-center gap-1"
          >
            <Eye className="w-4 h-4" />
            View
          </button>
          {item.status === 'Submitted' && (
            <button
              onClick={() => handleReviewReport(item.id)}
              className="px-3 py-1 bg-green-600 text-white rounded-lg hover:bg-green-700 flex items-center gap-1"
            >
              <CheckCircle className="w-4 h-4" />
              Review
            </button>
          )}
        </div>
      ),
    },
  ];

  const handleReviewReport = (reportId: string) => {
    setReports(
      reports.map((r) => (r.id === reportId ? { ...r, status: 'Reviewed' as const } : r))
    );
  };

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-gray-900 mb-2">Reports Management</h1>
        <p className="text-gray-600">Review and manage reports submitted by teachers and volunteers</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 mb-1">Total Reports</p>
              <p className="text-2xl text-gray-900">{reports.length}</p>
            </div>
            <FileText className="w-8 h-8 text-blue-600" />
          </div>
        </div>
        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 mb-1">Submitted</p>
              <p className="text-2xl text-blue-800">{reports.filter((r) => r.status === 'Submitted').length}</p>
            </div>
            <FileText className="w-8 h-8 text-blue-600" />
          </div>
        </div>
        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 mb-1">Reviewed</p>
              <p className="text-2xl text-green-800">{reports.filter((r) => r.status === 'Reviewed').length}</p>
            </div>
            <CheckCircle className="w-8 h-8 text-green-600" />
          </div>
        </div>
      </div>

      <DataTable
        columns={columns}
        data={reports}
        searchable
        searchPlaceholder="Search reports..."
        emptyMessage="No reports found"
      />

      <Modal
        isOpen={isViewModalOpen}
        onClose={() => {
          setIsViewModalOpen(false);
          setSelectedReport(null);
        }}
        title="Assessment Report"
        size="xl"
      >
        {selectedReport && (
          <div className="space-y-4">
            {/* Report Header */}
            <div className="border-b border-gray-200 pb-4">
              <h3 className="text-gray-900 mb-2">{selectedReport.title}</h3>
              <div className="grid grid-cols-2 gap-2 text-sm text-gray-600">
                <div><span className="font-medium">Submitted by:</span> {selectedReport.submittedBy}</div>
                <div><span className="font-medium">Date:</span> {selectedReport.dateSubmitted}</div>
                <div><span className="font-medium">Role:</span> <span className="capitalize">{selectedReport.submittedByRole}</span></div>
                <div><span className="font-medium">Class:</span> {selectedReport.className || 'General'}</div>
              </div>
            </div>

            {/* Assessment Data Table */}
            {selectedReport.assessmentData && selectedReport.assessmentData.length > 0 ? (
              <div>
                <h4 className="text-gray-900 mb-3">Assessment Data</h4>
                <div className="overflow-x-auto border border-gray-200 rounded-lg">
                  <table className="w-full">
                    <thead className="bg-gray-50 border-b border-gray-200">
                      <tr>
                        <th className="px-4 py-3 text-left text-sm text-gray-700">Learner ID</th>
                        <th className="px-4 py-3 text-left text-sm text-gray-700">Learner Name</th>
                        <th className="px-4 py-3 text-center text-sm text-gray-700">Attendance Rate</th>
                        <th className="px-4 py-3 text-center text-sm text-gray-700">Pre-test Score</th>
                        <th className="px-4 py-3 text-center text-sm text-gray-700">Post-test Score</th>
                        <th className="px-4 py-3 text-center text-sm text-gray-700">Learning Progress</th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                      {selectedReport.assessmentData.map((assessment) => (
                        <tr key={assessment.learnerId} className="hover:bg-gray-50">
                          <td className="px-4 py-3 text-sm text-gray-900">{assessment.learnerId}</td>
                          <td className="px-4 py-3 text-sm text-gray-900">{assessment.learnerName}</td>
                          <td className="px-4 py-3 text-sm text-center text-gray-900">{assessment.attendanceRate}%</td>
                          <td className="px-4 py-3 text-sm text-center text-gray-900">{assessment.preTestScore}</td>
                          <td className="px-4 py-3 text-sm text-center text-gray-900">{assessment.postTestScore}</td>
                          <td className="px-4 py-3 text-sm text-center text-gray-900">{assessment.learningProgress.toFixed(1)}%</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            ) : (
              <div className="p-6 bg-gray-50 rounded-lg border border-gray-200 text-center">
                <p className="text-gray-500">No assessment data available for this report.</p>
              </div>
            )}

            {/* Action Buttons */}
            <div className="flex gap-3 pt-4 border-t border-gray-200">
              <button
                onClick={() => {
                  setIsViewModalOpen(false);
                  setSelectedReport(null);
                }}
                className="flex-1 px-6 py-3 border border-gray-300 rounded-lg hover:bg-gray-50"
              >
                Close
              </button>
              {selectedReport.status === 'Submitted' && (
                <button
                  onClick={() => {
                    handleReviewReport(selectedReport.id);
                    setIsViewModalOpen(false);
                    setSelectedReport(null);
                  }}
                  className="flex-1 px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700"
                >
                  Mark as Reviewed
                </button>
              )}
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}