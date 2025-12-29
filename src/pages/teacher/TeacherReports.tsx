import React, { useState } from 'react';
import { DataTable, Column } from '../../components/DataTable';
import { StatusBadge } from '../../components/StatusBadge';
import { GenerateAssessmentReport } from '../../components/GenerateAssessmentReport';
import { mockReports, mockClasses } from '../../data/mockData';
import { Report } from '../../types';
import { FileBarChart } from 'lucide-react';

export default function TeacherReports() {
  const teacherId = 'T001';
  const teacherReports = mockReports.filter((r) => r.submittedById === teacherId);
  const assignedClasses = mockClasses.filter((c) => c.teacherId === teacherId);
  
  const [isGenerateModalOpen, setIsGenerateModalOpen] = useState(false);

  const columns: Column<Report>[] = [
    { key: 'title', header: 'Report Title' },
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
  ];

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-gray-900 mb-2">Assessment Reports</h1>
          <p className="text-gray-600">Generate and export assessment reports for importing</p>
        </div>
        <button
          onClick={() => setIsGenerateModalOpen(true)}
          className="px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 flex items-center gap-2"
        >
          <FileBarChart className="w-5 h-5" />
          Generate Assessment Report
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <p className="text-gray-600 mb-1">Total Reports</p>
          <p className="text-2xl text-gray-900">{teacherReports.length}</p>
        </div>
        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <p className="text-gray-600 mb-1">Submitted</p>
          <p className="text-2xl text-blue-800">{teacherReports.filter((r) => r.status === 'Submitted').length}</p>
        </div>
        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <p className="text-gray-600 mb-1">Reviewed</p>
          <p className="text-2xl text-green-800">{teacherReports.filter((r) => r.status === 'Reviewed').length}</p>
        </div>
      </div>

      <DataTable
        columns={columns}
        data={teacherReports}
        searchable
        searchPlaceholder="Search reports..."
        emptyMessage="No reports submitted"
      />

      <GenerateAssessmentReport
        isOpen={isGenerateModalOpen}
        onClose={() => setIsGenerateModalOpen(false)}
        teacherId={teacherId}
      />
    </div>
  );
}
