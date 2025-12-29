import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import LoginPage from './pages/LoginPage';
import CoordinatorLayout from './pages/coordinator/CoordinatorLayout';
import CoordinatorDashboard from './pages/coordinator/CoordinatorDashboard';
import CoordinatorClasses from './pages/coordinator/CoordinatorClasses';
import CoordinatorClassDetails from './pages/coordinator/CoordinatorClassDetails';
import CoordinatorLearners from './pages/coordinator/CoordinatorLearners';
import CoordinatorTeachers from './pages/coordinator/CoordinatorTeachers';
import CoordinatorVolunteers from './pages/coordinator/CoordinatorVolunteers';
import CoordinatorReports from './pages/coordinator/CoordinatorReports';
import CoordinatorAssessment from './pages/coordinator/CoordinatorAssessment';
import TeacherLayout from './pages/teacher/TeacherLayout';
import TeacherDashboard from './pages/teacher/TeacherDashboard';
import TeacherClasses from './pages/teacher/TeacherClasses';
import TeacherClassDetails from './pages/teacher/TeacherClassDetails';
import TeacherLearners from './pages/teacher/TeacherLearners';
import TeacherReports from './pages/teacher/TeacherReports';
import TeacherAssessment from './pages/teacher/TeacherAssessment';
import VolunteerLayout from './pages/volunteer/VolunteerLayout';
import VolunteerDashboard from './pages/volunteer/VolunteerDashboard';
import VolunteerClasses from './pages/volunteer/VolunteerClasses';
import VolunteerClassDetails from './pages/volunteer/VolunteerClassDetails';
import VolunteerReports from './pages/volunteer/VolunteerReports';
import LearnerPortal from './pages/learner/LearnerPortal';
import AttendanceSigningPage from './pages/AttendanceSigningPage';

export type UserRole = 'coordinator' | 'teacher' | 'volunteer' | 'learner' | null;

export interface User {
  id: string;
  username?: string;
  name: string;
  role: UserRole;
  classId?: string;
}

function App() {
  const [currentUser, setCurrentUser] = useState<User | null>(null);

  const handleLogin = (user: User) => {
    setCurrentUser(user);
  };

  const handleLogout = () => {
    setCurrentUser(null);
  };

  return (
    <Router>
      <Routes>
        <Route path="/login" element={
          currentUser ? <Navigate to={`/${currentUser.role}`} /> : <LoginPage onLogin={handleLogin} />
        } />
        
        <Route path="/attendance-signing" element={<AttendanceSigningPage />} />

        {/* Learner Route */}
        <Route path="/learner" element={
          currentUser?.role === 'learner' ? 
          <LearnerPortal user={currentUser} onLogout={handleLogout} /> : 
          <Navigate to="/login" />
        } />

        {/* Coordinator Routes */}
        <Route path="/coordinator" element={
          currentUser?.role === 'coordinator' ? 
          <CoordinatorLayout user={currentUser} onLogout={handleLogout} /> : 
          <Navigate to="/login" />
        }>
          <Route index element={<CoordinatorDashboard />} />
          <Route path="classes" element={<CoordinatorClasses />} />
          <Route path="classes/:classId" element={<CoordinatorClassDetails />} />
          <Route path="learners" element={<CoordinatorLearners />} />
          <Route path="teachers" element={<CoordinatorTeachers />} />
          <Route path="volunteers" element={<CoordinatorVolunteers />} />
          <Route path="reports" element={<CoordinatorReports />} />
          <Route path="assessment" element={<CoordinatorAssessment />} />
        </Route>

        {/* Teacher Routes */}
        <Route path="/teacher" element={
          currentUser?.role === 'teacher' ? 
          <TeacherLayout user={currentUser} onLogout={handleLogout} /> : 
          <Navigate to="/login" />
        }>
          <Route index element={<TeacherDashboard />} />
          <Route path="classes" element={<TeacherClasses />} />
          <Route path="classes/:classId" element={<TeacherClassDetails />} />
          <Route path="learners" element={<TeacherLearners />} />
          <Route path="reports" element={<TeacherReports />} />
          <Route path="assessment" element={<TeacherAssessment />} />
        </Route>

        {/* Volunteer Routes */}
        <Route path="/volunteer" element={
          currentUser?.role === 'volunteer' ? 
          <VolunteerLayout user={currentUser} onLogout={handleLogout} /> : 
          <Navigate to="/login" />
        }>
          <Route index element={<VolunteerDashboard />} />
          <Route path="classes" element={<VolunteerClasses />} />
          <Route path="classes/:classId" element={<VolunteerClassDetails />} />
          <Route path="reports" element={<VolunteerReports />} />
        </Route>

        <Route path="/" element={<Navigate to="/login" />} />
      </Routes>
    </Router>
  );
}

export default App;