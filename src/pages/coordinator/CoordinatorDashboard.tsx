import React from 'react';
import { DashboardCard } from '../../components/DashboardCard';
import { Users, BookOpen, UserCheck, UserPlus, FileText, Award } from 'lucide-react';
import { mockLearners, mockClasses, mockTeachers, mockVolunteers, mockReports } from '../../data/mockData';

export default function CoordinatorDashboard() {
  const totalLearners = mockLearners.length;
  const totalClasses = mockClasses.length;
  const totalTeachers = mockTeachers.length;
  const totalVolunteers = mockVolunteers.length;
  const submittedReports = mockReports.filter(r => r.status === 'Submitted').length;
  const enrolledLearners = mockLearners.filter(l => l.enrollmentStatus === 'Enrolled').length;

  // Count classes by CLC Area
  const classesByClcArea = mockClasses.reduce((acc, cls) => {
    acc[cls.clcArea] = (acc[cls.clcArea] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-gray-900 mb-2">Coordinator Dashboard</h1>
        <p className="text-gray-600">Overview of ALS Learning Management System</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        <DashboardCard
          title="Total Learners"
          value={totalLearners}
          icon={<Users className="w-8 h-8" />}
          color="blue"
        />
        <DashboardCard
          title="Total Classes"
          value={totalClasses}
          icon={<BookOpen className="w-8 h-8" />}
          color="green"
        />
        <DashboardCard
          title="Teachers"
          value={totalTeachers}
          icon={<UserCheck className="w-8 h-8" />}
          color="purple"
        />
        <DashboardCard
          title="Volunteers"
          value={totalVolunteers}
          icon={<UserPlus className="w-8 h-8" />}
          color="yellow"
        />
        <DashboardCard
          title="Submitted Reports"
          value={submittedReports}
          icon={<FileText className="w-8 h-8" />}
          color="yellow"
        />
        <DashboardCard
          title="Enrolled Learners"
          value={enrolledLearners}
          icon={<Users className="w-8 h-8" />}
          color="green"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <h2 className="text-gray-900 mb-4">Classes by CLC Area</h2>
          <div className="space-y-3">
            {Object.entries(classesByClcArea).map(([clcArea, count]) => (
              <div key={clcArea} className="flex items-center justify-between">
                <span className="text-gray-700">{clcArea}</span>
                <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full">
                  {count} {count === 1 ? 'class' : 'classes'}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <h2 className="text-gray-900 mb-4">Recent Activity</h2>
          <div className="space-y-3">
            {mockReports.slice(0, 5).map((report) => (
              <div key={report.id} className="border-l-4 border-blue-500 pl-4 py-2">
                <p className="text-gray-900">{report.title}</p>
                <p className="text-sm text-gray-600">
                  Submitted by {report.submittedBy} • {report.dateSubmitted}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}