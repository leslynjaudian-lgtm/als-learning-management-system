import React from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, Users, CheckCircle, Clock, Bell } from 'lucide-react';
import { mockClasses, mockLearners, mockModules, mockLearnerProgress, mockVolunteers } from '../../data/mockData';

export default function VolunteerDashboard() {
  // For demo, using volunteer V001 (Ana Reyes)
  const volunteerId = 'V001';
  const volunteer = mockVolunteers.find((v) => v.id === volunteerId);
  const assignedClassIds = volunteer?.assignedClassIds || [];
  const assignedClasses = mockClasses.filter((c) => assignedClassIds.includes(c.id));
  const totalLearners = mockLearners.filter((l) => assignedClassIds.includes(l.classId || '')).length;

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

  // Mock data
  const stats = [
    {
      label: 'My Classes',
      value: assignedClasses.length.toString(),
      icon: BookOpen,
      color: 'bg-blue-100 text-blue-700',
    },
    {
      label: 'Total Learners',
      value: totalLearners.toString(),
      icon: Users,
      color: 'bg-green-100 text-green-700',
    },
    {
      label: 'Sessions This Month',
      value: '12',
      icon: CheckCircle,
      color: 'bg-purple-100 text-purple-700',
    },
    {
      label: 'Hours Volunteered',
      value: '36',
      icon: Clock,
      color: 'bg-orange-100 text-orange-700',
    },
  ];

  const upcomingClasses = assignedClasses.map((cls) => ({
    id: cls.id,
    name: cls.name,
    schedule: 'Monday & Wednesday, 2:00 PM - 4:00 PM',
    nextSession: 'Dec 23, 2025 - 2:00 PM',
    learners: cls.learnerCount,
  }));

  const recentActivities = [
    {
      id: '1',
      action: 'Submitted attendance',
      class: 'ALS Basic Literacy - Poblacion A',
      date: 'Dec 18, 2025',
      time: '4:15 PM',
    },
    {
      id: '2',
      action: 'Uploaded learning materials',
      class: 'ALS Basic Literacy - Poblacion A',
      date: 'Dec 17, 2025',
      time: '5:30 PM',
    },
    {
      id: '3',
      action: 'Submitted session report',
      class: 'ALS Senior High - Mapulog',
      date: 'Dec 16, 2025',
      time: '4:00 PM',
    },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-gray-900 mb-2">Welcome Back, Volunteer!</h1>
        <p className="text-gray-600">
          Here's an overview of your volunteer activities and upcoming sessions.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div key={stat.label} className="bg-white rounded-lg border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-4">
                <div className={`w-12 h-12 rounded-lg ${stat.color} flex items-center justify-center`}>
                  <Icon className="w-6 h-6" />
                </div>
              </div>
              <p className="text-3xl text-gray-900 mb-1">{stat.value}</p>
              <p className="text-gray-600">{stat.label}</p>
            </div>
          );
        })}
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

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Upcoming Classes */}
        <div className="bg-white rounded-lg border border-gray-200">
          <div className="px-6 py-4 border-b border-gray-200">
            <h2 className="text-gray-900">Upcoming Classes</h2>
          </div>
          <div className="p-6">
            {upcomingClasses.length > 0 ? (
              <div className="space-y-4">
                {upcomingClasses.map((cls) => (
                  <Link
                    key={cls.id}
                    to={`/volunteer/classes/${cls.id}`}
                    className="block p-4 border border-gray-200 rounded-lg hover:border-blue-300 hover:bg-blue-50 transition-colors"
                  >
                    <h3 className="text-gray-900 mb-2">{cls.name}</h3>
                    <div className="space-y-1 text-sm text-gray-600">
                      <p>{cls.schedule}</p>
                      <p className="text-blue-600">Next: {cls.nextSession}</p>
                      <p>{cls.learners} learners enrolled</p>
                    </div>
                  </Link>
                ))}
              </div>
            ) : (
              <div className="text-center py-8 text-gray-500">
                <BookOpen className="w-12 h-12 mx-auto mb-3 text-gray-300" />
                <p>No classes assigned yet</p>
              </div>
            )}
          </div>
        </div>

        {/* Recent Activities */}
        <div className="bg-white rounded-lg border border-gray-200">
          <div className="px-6 py-4 border-b border-gray-200">
            <h2 className="text-gray-900">Recent Activities</h2>
          </div>
          <div className="p-6">
            <div className="space-y-4">
              {recentActivities.map((activity) => (
                <div
                  key={activity.id}
                  className="flex items-start gap-3 pb-4 border-b border-gray-100 last:border-0 last:pb-0"
                >
                  <div className="w-2 h-2 bg-blue-600 rounded-full mt-2"></div>
                  <div className="flex-1 min-w-0">
                    <p className="text-gray-900">{activity.action}</p>
                    <p className="text-sm text-gray-600 truncate">{activity.class}</p>
                    <p className="text-xs text-gray-500 mt-1">
                      {activity.date} at {activity.time}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h2 className="text-gray-900 mb-4">Quick Actions</h2>
        <div className="flex flex-wrap gap-3">
          <Link
            to="/volunteer/classes"
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            View My Classes
          </Link>
          <Link
            to="/volunteer/reports"
            className="px-4 py-2 bg-white text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
          >
            Submit Report
          </Link>
          <Link
            to="/attendance-signing"
            className="px-4 py-2 bg-white text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
          >
            Open Attendance Signing
          </Link>
        </div>
      </div>
    </div>
  );
}