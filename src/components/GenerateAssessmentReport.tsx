import React, { useState } from 'react';
import { Modal } from './Modal';
import { mockLearners, mockClasses } from '../data/mockData';
import { LearnerAssessment } from '../types';

interface GenerateAssessmentReportProps {
  isOpen: boolean;
  onClose: () => void;
  teacherId: string;
}

export function GenerateAssessmentReport({ isOpen, onClose, teacherId }: GenerateAssessmentReportProps) {
  const assignedClasses = mockClasses.filter((c) => c.teacherId === teacherId);
  const [selectedClassId, setSelectedClassId] = useState('');
  const [assessmentData, setAssessmentData] = useState<LearnerAssessment[]>([]);
  const [isGenerated, setIsGenerated] = useState(false);

  const handleGenerateReport = () => {
    if (!selectedClassId) return;

    // Get learners in the selected class
    const classLearners = mockLearners.filter((l) => l.classId === selectedClassId);

    // Generate mock assessment data
    const generatedData: LearnerAssessment[] = classLearners.map((learner) => {
      const preTestScore = Math.floor(Math.random() * 40) + 30; // 30-70
      const postTestScore = Math.floor(Math.random() * 30) + preTestScore + 10; // preTest + 10-40
      const improvement = postTestScore - preTestScore;
      const maxImprovement = 100 - preTestScore;
      const learningProgress = (improvement / maxImprovement) * 100;

      return {
        learnerId: learner.id,
        learnerName: learner.name,
        attendanceRate: Math.floor(Math.random() * 20) + 80, // 80-100%
        preTestScore: preTestScore,
        postTestScore: Math.min(postTestScore, 100),
        learningProgress: Math.min(learningProgress, 100),
      };
    });

    setAssessmentData(generatedData);
    setIsGenerated(true);
  };

  const handleExport = () => {
    if (!selectedClassId || assessmentData.length === 0) return;

    const selectedClass = assignedClasses.find((c) => c.id === selectedClassId);
    const csvHeaders = 'Learner ID,Learner Name,Attendance Rate (%),Pre-test Score,Post-test Score,Learning Progress (%)';
    const csvRows = assessmentData.map((row) =>
      `${row.learnerId},${row.learnerName},${row.attendanceRate},${row.preTestScore},${row.postTestScore},${row.learningProgress.toFixed(1)}`
    );
    const csvContent = [csvHeaders, ...csvRows].join('\n');

    // Create download
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `assessment_report_${selectedClass?.name.replace(/\s+/g, '_')}_${new Date().toISOString().split('T')[0]}.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.URL.revokeObjectURL(url);
  };

  const handleClose = () => {
    setSelectedClassId('');
    setAssessmentData([]);
    setIsGenerated(false);
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={handleClose} title="Generate Assessment Report" size="xl">
      <div className="space-y-4">
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <p className="text-sm text-blue-900">
            <strong>Note:</strong> This report is for import purposes only. It displays assessment data in a clean, structured format suitable for data importing.
          </p>
        </div>

        <div>
          <label className="block text-gray-700 mb-2">Select Class</label>
          <select
            value={selectedClassId}
            onChange={(e) => {
              setSelectedClassId(e.target.value);
              setIsGenerated(false);
              setAssessmentData([]);
            }}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white"
          >
            <option value="">Choose a class</option>
            {assignedClasses.map((cls) => (
              <option key={cls.id} value={cls.id}>
                {cls.name} - {cls.clcArea}
              </option>
            ))}
          </select>
        </div>

        {!isGenerated && selectedClassId && (
          <button
            onClick={handleGenerateReport}
            className="w-full px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            Generate Assessment Data
          </button>
        )}

        {isGenerated && assessmentData.length > 0 && (
          <div>
            <div className="flex items-center justify-between mb-3">
              <h4 className="text-gray-900">Assessment Data</h4>
              <button
                onClick={handleExport}
                className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 text-sm"
              >
                Export as CSV
              </button>
            </div>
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
                  {assessmentData.map((assessment) => (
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
        )}

        <div className="flex gap-3 pt-4 border-t border-gray-200">
          <button
            onClick={handleClose}
            className="flex-1 px-6 py-3 border border-gray-300 rounded-lg hover:bg-gray-50"
          >
            Close
          </button>
        </div>
      </div>
    </Modal>
  );
}
