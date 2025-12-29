import { User, Learner, Class, Teacher, Volunteer, Module, Attendance, Report, LearnerProgress, StrandProgress, Announcement } from '../types';

// Mock users for login
export const mockUsers: User[] = [
  { id: '1', username: 'coordinator', name: 'Maria Santos', role: 'coordinator' },
  { id: '2', username: 'teacher1', name: 'Juan Dela Cruz', role: 'teacher' },
  { id: '3', username: 'volunteer1', name: 'Ana Reyes', role: 'volunteer' },
];

// Mock CLC Areas
export const clcAreas = ['Don Pedro', 'Linangkayan', 'Lubilan', 'Mapulog', 'Maputi', 'Mat-i', 'Patag', 'Poblacion', 'Tagbalogo', 'Tuboran'];

// Mock learners
export const mockLearners: Learner[] = [
  { id: 'L001', name: 'Pedro Martinez', clcArea: 'Poblacion', enrollmentStatus: 'Enrolled', classId: 'C001', progress: 75, educationalLevel: 'Elementary Level', firstName: 'Pedro', lastName: 'Martinez' },
  { id: 'L002', name: 'Maria Santos', clcArea: 'Poblacion', enrollmentStatus: 'Enrolled', classId: 'C001', progress: 60, educationalLevel: 'Elementary Level', firstName: 'Maria', lastName: 'Santos' },
  { id: 'L003', name: 'Juan Dela Cruz', clcArea: 'Maputi', enrollmentStatus: 'Enrolled', classId: 'C002', progress: 45, educationalLevel: 'Junior High School Level', firstName: 'Juan', lastName: 'Dela Cruz' },
  { id: 'L004', name: 'Ana Reyes', clcArea: 'Maputi', enrollmentStatus: 'Enrolled', classId: 'C002', progress: 85, educationalLevel: 'Junior High School Level', firstName: 'Ana', lastName: 'Reyes' },
  { id: 'L005', name: 'Carlos Mendoza', clcArea: 'Mapulog', enrollmentStatus: 'Enrolled', classId: 'C003', progress: 90, educationalLevel: 'Senior High School Level', firstName: 'Carlos', lastName: 'Mendoza' },
  { id: 'L006', name: 'Luna Ramirez', clcArea: 'Mapulog', enrollmentStatus: 'Enrolled', classId: 'C003', progress: 20, educationalLevel: 'Senior High School Level', firstName: 'Luna', lastName: 'Ramirez' },
  { id: 'L007', name: 'Diego Fernandez', clcArea: 'Don Pedro', enrollmentStatus: 'Enrolled', classId: 'C001', progress: 70, educationalLevel: 'Elementary Level', firstName: 'Diego', lastName: 'Fernandez' },
  { id: 'L008', name: 'Valentina Cruz', clcArea: 'Linangkayan', enrollmentStatus: 'Enrolled', classId: 'C002', progress: 55, educationalLevel: 'Junior High School Level', firstName: 'Valentina', lastName: 'Cruz' },
  { id: 'L009', name: 'Mateo Gonzales', clcArea: 'Lubilan', enrollmentStatus: 'Enrolled', classId: 'C003', progress: 80, educationalLevel: 'Senior High School Level', firstName: 'Mateo', lastName: 'Gonzales' },
  { id: 'L010', name: 'Camila Lopez', clcArea: 'Mat-i', enrollmentStatus: 'Enrolled', classId: 'C001', progress: 65, educationalLevel: 'Elementary Level', firstName: 'Camila', lastName: 'Lopez' },
  { id: 'L011', name: 'Gabriel Rivera', clcArea: 'Poblacion', enrollmentStatus: 'Enrolled', progress: 10, educationalLevel: 'Elementary Level', firstName: 'Gabriel', lastName: 'Rivera' },
  { id: 'L012', name: 'Emma Morales', clcArea: 'Maputi', enrollmentStatus: 'Enrolled', progress: 0, educationalLevel: 'Junior High School Level', firstName: 'Emma', lastName: 'Morales' },
  { id: 'L013', name: 'Sofia Torres', clcArea: 'Patag', enrollmentStatus: 'Enrolled', classId: 'C002', progress: 50, educationalLevel: 'Junior High School Level', firstName: 'Sofia', lastName: 'Torres' },
  { id: 'L014', name: 'Lucas Valdez', clcArea: 'Tagbalogo', enrollmentStatus: 'Enrolled', classId: 'C003', progress: 95, educationalLevel: 'Senior High School Level', firstName: 'Lucas', lastName: 'Valdez' },
  { id: 'L015', name: 'Isabella Ramos', clcArea: 'Tuboran', enrollmentStatus: 'Enrolled', classId: 'C001', progress: 40, educationalLevel: 'Elementary Level', firstName: 'Isabella', lastName: 'Ramos' },
];

// Mock teachers
export const mockTeachers: Teacher[] = [
  { id: 'T001', name: 'Juan Dela Cruz', assignedClassIds: ['C001', 'C002'], status: 'Active' },
  { id: 'T002', name: 'Rosa Villarosa', assignedClassIds: ['C003'], status: 'Active' },
  { id: 'T003', name: 'Roberto Aquino', assignedClassIds: [], status: 'Active' },
  { id: 'T004', name: 'Liza Marcos', assignedClassIds: [], status: 'Active' },
];

// Mock volunteers
export const mockVolunteers: Volunteer[] = [
  { id: 'V001', name: 'Ana Reyes', assignedClassIds: ['C001', 'C003'], status: 'Active' },
  { id: 'V002', name: 'Carlos Santos', assignedClassIds: ['C002'], status: 'Active' },
  { id: 'V003', name: 'Maria Lim', assignedClassIds: [], status: 'Active' },
  { id: 'V004', name: 'Jose Tan', assignedClassIds: [], status: 'Active' },
];

// Mock classes
export const mockClasses: Class[] = [
  {
    id: 'C001',
    name: 'ALS Basic Literacy - Poblacion A',
    clcArea: 'Poblacion',
    educationalLevel: 'Elementary Level',
    teacherId: 'T001',
    teacherName: 'Juan Dela Cruz',
    volunteerIds: ['V001'],
    volunteerNames: ['Ana Reyes'],
    learnerIds: ['L001', 'L002', 'L007', 'L010', 'L015'],
    learnerCount: 5,
  },
  {
    id: 'C002',
    name: 'ALS Junior High - Maputi',
    clcArea: 'Maputi',
    educationalLevel: 'Junior High School Level',
    teacherId: 'T001',
    teacherName: 'Juan Dela Cruz',
    volunteerIds: ['V002'],
    volunteerNames: ['Carlos Santos'],
    learnerIds: ['L003', 'L004', 'L008', 'L013'],
    learnerCount: 4,
  },
  {
    id: 'C003',
    name: 'ALS Senior High - Mapulog',
    clcArea: 'Mapulog',
    educationalLevel: 'Senior High School Level',
    teacherId: 'T002',
    teacherName: 'Rosa Villarosa',
    volunteerIds: ['V001'],
    volunteerNames: ['Ana Reyes'],
    learnerIds: ['L005', 'L006', 'L009', 'L014'],
    learnerCount: 4,
  },
];

// Mock modules
export const mockModules: Module[] = [
  // Communication Skills (English) - Class C001
  { id: 'M001', classId: 'C001', title: 'English Communication Pre-test', uploadedBy: 'Juan Dela Cruz', uploadedByRole: 'teacher', dateUploaded: '2025-01-15', status: 'Active', fileType: 'Pre-test', fileName: 'pretest-english.pdf', learningStrand: 'Communication Skills (English)' },
  { id: 'M002', classId: 'C001', title: 'Basic English Grammar', uploadedBy: 'Juan Dela Cruz', uploadedByRole: 'teacher', dateUploaded: '2025-01-16', status: 'Active', fileType: 'Module', fileName: 'english-grammar.pdf', learningStrand: 'Communication Skills (English)' },
  { id: 'M003', classId: 'C001', title: 'Reading and Comprehension', uploadedBy: 'Ana Reyes', uploadedByRole: 'volunteer', dateUploaded: '2025-01-18', status: 'Active', fileType: 'Module', fileName: 'reading-comp.pdf', learningStrand: 'Communication Skills (English)' },
  { id: 'M004', classId: 'C001', title: 'English Communication Post-test', uploadedBy: 'Juan Dela Cruz', uploadedByRole: 'teacher', dateUploaded: '2025-01-20', status: 'Active', fileType: 'Post-test', fileName: 'posttest-english.pdf', learningStrand: 'Communication Skills (English)' },
  
  // Communication Skills (Filipino) - Class C001
  { id: 'M005', classId: 'C001', title: 'Filipino Communication Pre-test', uploadedBy: 'Juan Dela Cruz', uploadedByRole: 'teacher', dateUploaded: '2025-01-15', status: 'Active', fileType: 'Pre-test', fileName: 'pretest-filipino.pdf', learningStrand: 'Communication Skills (Filipino)' },
  { id: 'M006', classId: 'C001', title: 'Alpabeto at Patinig', uploadedBy: 'Juan Dela Cruz', uploadedByRole: 'teacher', dateUploaded: '2025-01-17', status: 'Active', fileType: 'Module', fileName: 'alpabeto.pdf', learningStrand: 'Communication Skills (Filipino)' },
  { id: 'M007', classId: 'C001', title: 'Pagbasa at Pag-unawa', uploadedBy: 'Ana Reyes', uploadedByRole: 'volunteer', dateUploaded: '2025-01-19', status: 'Active', fileType: 'Module', fileName: 'pagbasa.pdf', learningStrand: 'Communication Skills (Filipino)' },
  
  // Mathematical and Problem-Solving Skills - Class C001
  { id: 'M008', classId: 'C001', title: 'Mathematics Pre-test', uploadedBy: 'Juan Dela Cruz', uploadedByRole: 'teacher', dateUploaded: '2025-01-15', status: 'Active', fileType: 'Pre-test', fileName: 'pretest-math.pdf', learningStrand: 'Mathematical and Problem-Solving Skills' },
  { id: 'M009', classId: 'C001', title: 'Basic Numeracy Skills', uploadedBy: 'Juan Dela Cruz', uploadedByRole: 'teacher', dateUploaded: '2025-01-20', status: 'Active', fileType: 'Module', fileName: 'numeracy-basics.pdf', learningStrand: 'Mathematical and Problem-Solving Skills' },
  { id: 'M010', classId: 'C001', title: 'Problem Solving Strategies', uploadedBy: 'Juan Dela Cruz', uploadedByRole: 'teacher', dateUploaded: '2025-01-22', status: 'Active', fileType: 'Module', fileName: 'problem-solving.pdf', learningStrand: 'Mathematical and Problem-Solving Skills' },
  { id: 'M011', classId: 'C001', title: 'Mathematics Post-test', uploadedBy: 'Juan Dela Cruz', uploadedByRole: 'teacher', dateUploaded: '2025-01-25', status: 'Active', fileType: 'Post-test', fileName: 'posttest-math.pdf', learningStrand: 'Mathematical and Problem-Solving Skills' },
  
  // Life and Career Skills - Class C001
  { id: 'M012', classId: 'C001', title: 'Life Skills Pre-test', uploadedBy: 'Juan Dela Cruz', uploadedByRole: 'teacher', dateUploaded: '2025-01-15', status: 'Active', fileType: 'Pre-test', fileName: 'pretest-life.pdf', learningStrand: 'Life and Career Skills' },
  { id: 'M013', classId: 'C001', title: 'Health and Hygiene', uploadedBy: 'Ana Reyes', uploadedByRole: 'volunteer', dateUploaded: '2025-01-18', status: 'Active', fileType: 'Module', fileName: 'health-hygiene.pdf', learningStrand: 'Life and Career Skills' },
  { id: 'M014', classId: 'C001', title: 'Financial Literacy', uploadedBy: 'Juan Dela Cruz', uploadedByRole: 'teacher', dateUploaded: '2025-01-21', status: 'Active', fileType: 'Module', fileName: 'financial-literacy.pdf', learningStrand: 'Life and Career Skills' },
  { id: 'M015', classId: 'C001', title: 'Life Skills Post-test', uploadedBy: 'Juan Dela Cruz', uploadedByRole: 'teacher', dateUploaded: '2025-01-28', status: 'Active', fileType: 'Post-test', fileName: 'posttest-life.pdf', learningStrand: 'Life and Career Skills' },
  
  // Scientific and Critical Thinking Skills - Class C001
  { id: 'M016', classId: 'C001', title: 'Science Pre-test', uploadedBy: 'Juan Dela Cruz', uploadedByRole: 'teacher', dateUploaded: '2025-01-16', status: 'Active', fileType: 'Pre-test', fileName: 'pretest-science.pdf', learningStrand: 'Scientific and Critical Thinking Skills' },
  { id: 'M017', classId: 'C001', title: 'Basic Scientific Method', uploadedBy: 'Juan Dela Cruz', uploadedByRole: 'teacher', dateUploaded: '2025-01-23', status: 'Active', fileType: 'Module', fileName: 'scientific-method.pdf', learningStrand: 'Scientific and Critical Thinking Skills' },
  
  // Understanding the Self and Society - Class C001
  { id: 'M018', classId: 'C001', title: 'Self and Society Pre-test', uploadedBy: 'Juan Dela Cruz', uploadedByRole: 'teacher', dateUploaded: '2025-01-17', status: 'Active', fileType: 'Pre-test', fileName: 'pretest-society.pdf', learningStrand: 'Understanding the Self and Society' },
  { id: 'M019', classId: 'C001', title: 'Philippine History and Culture', uploadedBy: 'Ana Reyes', uploadedByRole: 'volunteer', dateUploaded: '2025-01-24', status: 'Active', fileType: 'Module', fileName: 'ph-history.pdf', learningStrand: 'Understanding the Self and Society' },
];

// Mock attendance
export const mockAttendance: Attendance[] = [
  { id: 'A001', classId: 'C001', learnerId: 'L001', learnerName: 'Pedro Martinez', date: '2025-12-18', present: true, signedBy: 'Pedro Martinez' },
  { id: 'A002', classId: 'C001', learnerId: 'L002', learnerName: 'Sofia Garcia', date: '2025-12-18', present: true, signedBy: 'Sofia Garcia' },
  { id: 'A003', classId: 'C002', learnerId: 'L003', learnerName: 'Miguel Torres', date: '2025-12-18', present: true, signedBy: 'Miguel Torres' },
  { id: 'A004', classId: 'C002', learnerId: 'L004', learnerName: 'Isabella Santos', date: '2025-12-18', present: false },
];

// Mock reports
export const mockReports: Report[] = [
  {
    id: 'R001',
    title: 'Monthly Progress Report - Poblacion A',
    submittedBy: 'Juan Dela Cruz',
    submittedByRole: 'teacher',
    submittedById: 'T001',
    dateSubmitted: '2025-12-15',
    status: 'Submitted',
    content: 'All learners are showing good progress. Pedro Martinez is ready for A&E assessment.',
    classId: 'C001',
    className: 'ALS Basic Literacy - Poblacion A',
    assessmentData: [
      { learnerId: 'L001', learnerName: 'Pedro Martinez', attendanceRate: 95, preTestScore: 45, postTestScore: 82, learningProgress: 82.2 },
      { learnerId: 'L002', learnerName: 'Maria Santos', attendanceRate: 88, preTestScore: 52, postTestScore: 78, learningProgress: 50.0 },
      { learnerId: 'L003', learnerName: 'Sofia Rodriguez', attendanceRate: 92, preTestScore: 38, postTestScore: 75, learningProgress: 97.4 },
    ],
  },
  {
    id: 'R002',
    title: 'Volunteer Activity Report - Week 50',
    submittedBy: 'Ana Reyes',
    submittedByRole: 'volunteer',
    submittedById: 'V001',
    dateSubmitted: '2025-12-16',
    status: 'Reviewed',
    content: 'Conducted tutoring sessions for 3 learners. Need additional numeracy materials.',
    classId: 'C001',
    className: 'ALS Basic Literacy - Poblacion A',
  },
  {
    id: 'R003',
    title: 'Class Assessment Summary - Mapulog',
    submittedBy: 'Rosa Villarosa',
    submittedByRole: 'teacher',
    submittedById: 'T002',
    dateSubmitted: '2025-12-17',
    status: 'Submitted',
    content: 'Carlos Mendoza completed all modules and is ready for A&E certification.',
    classId: 'C003',
    className: 'ALS Basic Literacy - Mapulog',
    assessmentData: [
      { learnerId: 'L005', learnerName: 'Carlos Mendoza', attendanceRate: 98, preTestScore: 62, postTestScore: 95, learningProgress: 86.8 },
      { learnerId: 'L006', learnerName: 'Luna Ramirez', attendanceRate: 85, preTestScore: 48, postTestScore: 68, learningProgress: 38.5 },
    ],
  },
];

// Mock learner progress
export const mockLearnerProgress: LearnerProgress[] = [
  // L001 - Pedro Martinez progress
  { learnerId: 'L001', moduleId: 'M001', status: 'Completed', progress: 100, lastUpdated: '2025-12-20' }, // Pre-test completed
  { learnerId: 'L001', moduleId: 'M002', status: 'In Progress', progress: 50, lastUpdated: '2025-12-18' },
  { learnerId: 'L001', moduleId: 'M008', status: 'Completed', progress: 100, lastUpdated: '2025-12-19' }, // Pre-test completed
  { learnerId: 'L001', moduleId: 'M009', status: 'Completed', progress: 100, lastUpdated: '2025-12-20' },
  { learnerId: 'L001', moduleId: 'M010', status: 'Completed', progress: 100, lastUpdated: '2025-12-20' },
  { learnerId: 'L001', moduleId: 'M011', status: 'Completed', progress: 100, lastUpdated: '2025-12-21' }, // Post-test completed
  
  // L002 - Sofia Garcia progress
  { learnerId: 'L002', moduleId: 'M001', status: 'Completed', progress: 100, lastUpdated: '2025-12-21' }, // Pre-test completed
  { learnerId: 'L002', moduleId: 'M002', status: 'In Progress', progress: 20, lastUpdated: '2025-12-18' },
  { learnerId: 'L002', moduleId: 'M005', status: 'Completed', progress: 100, lastUpdated: '2025-12-20' }, // Pre-test completed
  
  // L003 - Miguel Torres progress
  { learnerId: 'L003', moduleId: 'M003', status: 'Completed', progress: 100, lastUpdated: '2025-12-15' },
];

// Mock learning strand progress
export const mockStrandProgress: StrandProgress[] = [
  {
    strand: 'Communication Skills (English)',
    progress: 75,
    status: 'In Progress',
    modules: 8,
    completedModules: 6,
  },
  {
    strand: 'Communication Skills (Filipino)',
    progress: 60,
    status: 'In Progress',
    modules: 8,
    completedModules: 5,
  },
  {
    strand: 'Scientific and Critical Thinking Skills',
    progress: 40,
    status: 'In Progress',
    modules: 10,
    completedModules: 4,
  },
  {
    strand: 'Mathematical and Problem-Solving Skills',
    progress: 85,
    status: 'In Progress',
    modules: 10,
    completedModules: 9,
  },
  {
    strand: 'Life and Career Skills',
    progress: 100,
    status: 'Completed',
    modules: 6,
    completedModules: 6,
  },
  {
    strand: 'Understanding the Self and Society',
    progress: 30,
    status: 'In Progress',
    modules: 7,
    completedModules: 2,
  },
  {
    strand: 'Digital Citizenship',
    progress: 0,
    status: 'Not Started',
    modules: 5,
    completedModules: 0,
  },
];

// Mock announcements
export const mockAnnouncements: Announcement[] = [
  {
    id: 'AN001',
    classId: 'C001',
    title: 'Welcome to ALS Basic Literacy!',
    message: 'Good day learners! Welcome to our ALS Basic Literacy class. Please make sure to complete all pre-tests before starting the modules. If you have any questions, feel free to ask during our sessions.',
    createdBy: 'Juan Dela Cruz',
    createdByRole: 'teacher',
    dateCreated: '2025-12-18',
    priority: 'important',
  },
  {
    id: 'AN002',
    classId: 'C001',
    title: 'New Learning Materials Available',
    message: 'New modules for Communication Skills (Filipino) have been uploaded. You can now access them from your learning materials section.',
    createdBy: 'Juan Dela Cruz',
    createdByRole: 'teacher',
    dateCreated: '2025-12-19',
    priority: 'normal',
  },
  {
    id: 'AN003',
    classId: 'C001',
    title: 'Reminder: Complete Your Pre-tests',
    message: 'Reminder to all learners: Please complete your pre-tests for all learning strands before proceeding to the modules. This helps us understand your current level.',
    createdBy: 'Ana Reyes',
    createdByRole: 'volunteer',
    dateCreated: '2025-12-20',
    priority: 'normal',
  },
  {
    id: 'AN004',
    classId: 'C001',
    title: 'Class Schedule Update',
    message: 'Our next class session will be on December 23, 2025 at 2:00 PM. Please arrive on time and bring your learning materials.',
    createdBy: 'Juan Dela Cruz',
    createdByRole: 'teacher',
    dateCreated: '2025-12-21',
    priority: 'urgent',
  },
  {
    id: 'AN005',
    classId: 'C002',
    title: 'Welcome to Junior High ALS',
    message: 'Welcome everyone! Let\'s work together to achieve your learning goals this school year.',
    createdBy: 'Juan Dela Cruz',
    createdByRole: 'teacher',
    dateCreated: '2025-12-18',
    priority: 'normal',
  },
];