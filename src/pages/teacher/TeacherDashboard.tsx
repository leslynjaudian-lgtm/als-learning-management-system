import React from 'react';
import { DashboardCard } from '../../components/DashboardCard';
import { BookOpen, Users, FileText, Bell, CheckCircle } from 'lucide-react';
import { mockClasses, mockLearners, mockReports, mockModules, mockLearnerProgress } from '../../data/mockData';

export default function TeacherDashboard() {
  // For demo, using teacher T001 (Juan Dela Cruz)
  const teacherId = 'T001';
  const assignedClasses = mockClasses.filter((c) => c.teacherId === teacherId);
  const assignedClassIds = assignedClasses.map((c) => c.id);
  const totalLearners = mockLearners.filter((l) => assignedClassIds.includes(l.classId || '')).length;
  const submittedReports = mockReports.filter((r) => r.submittedById === teacherId && r.status === 'Submitted').length;

  // Get notifications for completed assessments
  const getAssessmentNotifications = () => {
    const notifications: Array<{
      id: string;
      learnerName: string;
      assessmentTitle: string;
      strand: string;
      completedDate: string;
      className: string;
    }> = [];

    // Get all learners in assigned classes
    const classLearners = mockLearners.filter((l) => assignedClassIds.includes(l.classId || ''));

    classLearners.forEach((learner) => {
      // Find completed pre-tests and post-tests
      const completedAssessments = mockLearnerProgress.filter(
        (p) => p.learnerId === learner.id && p.status === 'Completed'
      );

      completedAssessments.forEach((progress) => {
        const module = mockModules.find((m) => m.id === progress.moduleId);
        if (module && (module.fileType === 'Pre-test' || module.fileType === 'Post-test')) {
          const learnerClass = mockClasses.find((c) => c.id === learner.classId);
          notifications.push({
            id: `${learner.id}-${module.id}`,
            learnerName: learner.name,
            assessmentTitle: module.title,
            strand: module.learningStrand || 'General',
            completedDate: progress.lastUpdated,
            className: learnerClass?.name || 'Unknown Class',
          });
        }
      });
    });

    // Sort by date (most recent first)
    return notifications.sort((a, b) => new Date(b.completedDate).getTime() - new Date(a.completedDate).getTime());
  };

  const notifications = getAssessmentNotifications();

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-gray-900 mb-2">Teacher Dashboard</h1>
        <p className="text-gray-600">Welcome back! Here's an overview of your classes.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <DashboardCard
          title="Assigned Classes"
          value={assignedClasses.length}
          icon={<BookOpen className="w-8 h-8" />}
          color="blue"
        />
        <DashboardCard
          title="Total Learners"
          value={totalLearners}
          icon={<Users className="w-8 h-8" />}
          color="green"
        />
        <DashboardCard
          title="Submitted Reports"
          value={submittedReports}
          icon={<FileText className="w-8 h-8" />}
          color="yellow"
        />
      </div>

      {/* Assessment Notifications */}
      {notifications.length > 0 && (
        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <div className="flex items-center gap-2 mb-4">
            <Bell className="w-5 h-5 text-blue-600" />
            <h2 className="text-gray-900">Assessment Notifications</h2>
            <span className="ml-auto bg-blue-100 text-blue-700 px-2 py-1 rounded-full text-sm">
              {notifications.length} {notifications.length === 1 ? 'update' : 'updates'}
            </span>
          </div>
          <div className="space-y-3 max-h-96 overflow-y-auto">
            {notifications.map((notification) => (
              <div
                key={notification.id}
                className="border-l-4 border-green-500 bg-green-50 pl-4 py-3 rounded-r-lg"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <CheckCircle className="w-4 h-4 text-green-600" />
                      <p className="text-gray-900">
                        <span className="font-medium">{notification.learnerName}</span> 
                        <span className="text-green-700"> completed an assessment</span>
                      </p>
                    </div>
                    <p className="text-sm text-gray-700 mb-1">{notification.assessmentTitle}</p>
                    <p className="text-xs text-gray-600">
                      {notification.strand} • {notification.className}
                    </p>
                  </div>
                  <span className="text-xs text-gray-500 whitespace-nowrap">
                    {new Date(notification.completedDate).toLocaleDateString('en-US', {
                      month: 'short',
                      day: 'numeric',
                    })}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {notifications.length === 0 && (
        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <div className="flex items-center gap-2 mb-4">
            <Bell className="w-5 h-5 text-gray-400" />
            <h2 className="text-gray-900">Assessment Notifications</h2>
          </div>
          <div className="text-center py-8">
            <Bell className="w-12 h-12 text-gray-300 mx-auto mb-3" />
            <p className="text-gray-600">No new assessment completions</p>
            <p className="text-sm text-gray-500 mt-1">
              You'll be notified when learners complete their pre-tests and post-tests
            </p>
          </div>
        </div>
      )}
    </div>
  );
}