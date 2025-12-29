export type UserRole = 'coordinator' | 'teacher' | 'volunteer' | 'learner';

export type EducationalLevel = 'Elementary Level' | 'Junior High School Level' | 'Senior High School Level';

export type LearningStrand = 
  | 'Communication Skills (English)'
  | 'Communication Skills (Filipino)'
  | 'Scientific and Critical Thinking Skills'
  | 'Mathematical and Problem-Solving Skills'
  | 'Life and Career Skills'
  | 'Understanding the Self and Society'
  | 'Digital Citizenship';

export interface StrandProgress {
  strand: LearningStrand;
  progress: number;
  status: 'Not Started' | 'In Progress' | 'Completed';
  modules: number;
  completedModules: number;
}

export interface User {
  id: string;
  username?: string; // Optional for learners
  name: string;
  role: UserRole;
  classId?: string; // For learners
}

export interface Learner {
  id: string;
  name: string;
  clcArea: string;
  enrollmentStatus: 'Pending' | 'Enrolled' | 'Completed';
  classId?: string;
  progress: number;
  educationalLevel?: EducationalLevel;
  // AF2 Form Fields
  dateOfRegistration?: string;
  lrnNumber?: string;
  lastName?: string;
  firstName?: string;
  middleName?: string;
  extensionName?: string;
  birthDate?: string;
  birthPlace?: string;
  age?: number;
  sex?: 'Male' | 'Female';
  civilStatus?: string;
  occupation?: string;
  religion?: string;
  ethnicGroup?: string;
  houseNumber?: string;
  street?: string;
  purok?: string;
  sitio?: string;
  barangay?: string;
  municipality?: string;
  province?: string;
  region?: string;
  fatherName?: string;
  motherName?: string;
  guardianName?: string;
  contactNumber?: string;
  lastGradeCompleted?: string;
  lastSchoolAttended?: string;
  schoolYear?: string;
  schoolAddress?: string;
}

export interface Class {
  id: string;
  name: string;
  clcArea: string;
  educationalLevel: EducationalLevel;
  teacherId?: string;
  teacherName?: string;
  volunteerIds: string[];
  volunteerNames: string[];
  learnerIds: string[];
  learnerCount: number;
}

export interface Teacher {
  id: string;
  name: string;
  assignedClassIds: string[];
  status: 'Active' | 'Inactive';
}

export interface Volunteer {
  id: string;
  name: string;
  assignedClassIds: string[];
  status: 'Active' | 'Inactive';
}

export interface Module {
  id: string;
  classId: string;
  title: string;
  uploadedBy: string;
  uploadedByRole: UserRole;
  dateUploaded: string;
  status: 'Active' | 'Completed';
  fileType: 'Pre-test' | 'Module' | 'Post-test';
  fileName: string;
  learningStrand?: LearningStrand;
}

export interface Attendance {
  id: string;
  classId: string;
  learnerId: string;
  learnerName: string;
  date: string;
  present: boolean;
  signedBy?: string;
}

export interface Report {
  id: string;
  title: string;
  submittedBy: string;
  submittedByRole: UserRole;
  submittedById: string;
  dateSubmitted: string;
  status: 'Pending' | 'Reviewed' | 'Submitted';
  content: string;
  classId?: string;
  className?: string;
  assessmentData?: LearnerAssessment[];
}

export interface LearnerAssessment {
  learnerId: string;
  learnerName: string;
  attendanceRate: number; // percentage
  preTestScore: number; // 0-100
  postTestScore: number; // 0-100
  learningProgress: number; // calculated percentage
}

export interface LearnerProgress {
  learnerId: string;
  moduleId: string;
  status: 'Not Started' | 'In Progress' | 'Completed';
  progress: number;
  lastUpdated: string;
}

export interface Announcement {
  id: string;
  classId: string;
  title: string;
  message: string;
  createdBy: string;
  createdByRole: 'teacher' | 'volunteer';
  dateCreated: string;
  priority?: 'normal' | 'important' | 'urgent';
}