import React, { useState } from 'react';
import { User, LearningStrand } from '../../types';
import { mockLearners, mockStrandProgress, mockClasses, mockModules, mockLearnerProgress, mockAnnouncements } from '../../data/mockData';
import { BookOpen, LogOut, TrendingUp, GraduationCap, CheckCircle, Clock, ChevronRight, FileText, Users, ArrowLeft, PlayCircle, Edit, Megaphone, AlertCircle } from 'lucide-react';
import { ProgressBar } from '../../components/ProgressBar';
import { PhoneMockup } from '../../components/PhoneMockup';
import alsLogo from 'figma:asset/5e2d35f70ec0a59f1c78e669cafa82c7d754ae3c.png';

interface LearnerPortalProps {
  user: User;
  onLogout: () => void;
}

export default function LearnerPortal({ user, onLogout }: LearnerPortalProps) {
  const [selectedStrand, setSelectedStrand] = useState<LearningStrand | null>(null);
  const [showClassmates, setShowClassmates] = useState(false);
  const [showAnnouncements, setShowAnnouncements] = useState(false);
  
  // Get learner data
  const learner = mockLearners.find(l => l.id === user.id);
  const learnerClass = learner?.classId ? mockClasses.find(c => c.id === learner.classId) : null;
  
  // Get classmates
  const classmates = learner?.classId 
    ? mockLearners.filter(l => l.classId === learner.classId && l.id !== learner.id)
    : [];

  // Get modules for selected strand
  const strandModules = selectedStrand && learner?.classId
    ? mockModules.filter(m => m.classId === learner.classId && m.learningStrand === selectedStrand)
    : [];

  // Organize modules by type
  const preTests = strandModules.filter(m => m.fileType === 'Pre-test');
  const modules = strandModules.filter(m => m.fileType === 'Module');
  const postTests = strandModules.filter(m => m.fileType === 'Post-test');

  if (!learner) {
    return (
      <PhoneMockup>
        <div className="flex items-center justify-center h-full p-4">
          <div className="text-center">
            <h2 className="text-gray-900 mb-2">Learner not found</h2>
            <button onClick={onLogout} className="text-blue-600 hover:underline">
              Back to Login
            </button>
          </div>
        </div>
      </PhoneMockup>
    );
  }

  const getStrandIcon = (index: number) => {
    const icons = ['📘', '📗', '🔬', '🔢', '💼', '🌏', '💻'];
    return icons[index] || '📚';
  };

  // Show strand details view
  if (selectedStrand) {
    const strandInfo = mockStrandProgress.find(s => s.strand === selectedStrand);
    
    // Check completion status
    const preTestCompleted = preTests.every(pt => {
      const progress = mockLearnerProgress.find(p => p.moduleId === pt.id && p.learnerId === learner.id);
      return progress?.status === 'Completed';
    });
    
    const allModulesCompleted = modules.every(m => {
      const progress = mockLearnerProgress.find(p => p.moduleId === m.id && p.learnerId === learner.id);
      return progress?.status === 'Completed';
    });
    
    return (
      <PhoneMockup>
        <div className="bg-gradient-to-br from-blue-50 to-green-50 min-h-full">
          {/* Header */}
          <header className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-10">
            <div className="px-4 py-3">
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setSelectedStrand(null)}
                  className="flex items-center justify-center w-8 h-8 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <ArrowLeft className="w-5 h-5 text-gray-700" />
                </button>
                <div className="flex-1 min-w-0">
                  <h1 className="text-xs text-gray-900 line-clamp-2 leading-tight">{selectedStrand}</h1>
                  <p className="text-[10px] text-gray-600">
                    {strandInfo?.completedModules}/{strandInfo?.modules} materials • {strandInfo?.progress}%
                  </p>
                </div>
              </div>
            </div>
          </header>

          {/* Content */}
          <main className="px-4 py-4">
            {/* Progress Summary */}
            {strandInfo && (
              <div className="bg-white rounded-2xl shadow-sm p-4 border border-gray-200 mb-4">
                <div className="flex items-center gap-2 mb-3">
                  {strandInfo.status === 'Completed' && (
                    <CheckCircle className="w-5 h-5 text-green-600" />
                  )}
                  {strandInfo.status === 'In Progress' && (
                    <Clock className="w-5 h-5 text-yellow-600" />
                  )}
                  <span className={`text-sm ${
                    strandInfo.status === 'Completed' ? 'text-green-700' :
                    strandInfo.status === 'In Progress' ? 'text-yellow-700' :
                    'text-gray-600'
                  }`}>
                    {strandInfo.status}
                  </span>
                </div>
                <ProgressBar progress={strandInfo.progress} height="md" />
              </div>
            )}

            {/* Learning Flow */}
            <div className="space-y-4">
              {/* PRE-TEST SECTION */}
              {preTests.length > 0 && (
                <div className="bg-white rounded-2xl shadow-sm p-4 border border-gray-200">
                  <div className="flex items-center gap-2 mb-3">
                    <div className="w-8 h-8 bg-yellow-100 rounded-full flex items-center justify-center">
                      <span className="text-sm">1</span>
                    </div>
                    <h3 className="text-sm text-gray-900">Pre-Assessment</h3>
                    {preTestCompleted && (
                      <span className="ml-auto text-xs px-2 py-1 bg-green-100 text-green-700 rounded-full flex items-center gap-1">
                        <CheckCircle className="w-3 h-3" />
                        Done
                      </span>
                    )}
                  </div>
                  
                  <div className="space-y-2">
                    {preTests.map(module => {
                      const progress = mockLearnerProgress.find(p => p.moduleId === module.id && p.learnerId === learner.id);
                      const isDone = progress?.status === 'Completed';
                      
                      return (
                        <div 
                          key={module.id}
                          className={`border rounded-xl p-3 ${
                            isDone 
                              ? 'border-green-200 bg-green-50' 
                              : 'border-yellow-200 bg-yellow-50'
                          }`}
                        >
                          <div className="flex items-start gap-2.5">
                            <div className={`w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 ${
                              isDone ? 'bg-green-200' : 'bg-yellow-200'
                            }`}>
                              {isDone ? (
                                <CheckCircle className="w-5 h-5 text-green-700" />
                              ) : (
                                <Edit className="w-5 h-5 text-yellow-700" />
                              )}
                            </div>
                            <div className="flex-1 min-w-0">
                              <h4 className="text-xs text-gray-900 mb-1 leading-tight">{module.title}</h4>
                              <p className="text-[10px] text-gray-600 mb-1">
                                Prepared by {module.uploadedBy}
                              </p>
                              <p className="text-[10px] text-gray-500 mb-2">{module.dateUploaded}</p>
                              
                              {isDone ? (
                                <div>
                                  <div className="flex items-center gap-1.5 mb-2">
                                    <span className="text-xs text-green-700 font-medium">Done</span>
                                  </div>
                                  <button className="w-full px-3 py-2 bg-green-600 text-white text-xs rounded-lg hover:bg-green-700 transition-colors flex items-center justify-center gap-1.5">
                                    <CheckCircle className="w-3.5 h-3.5" />
                                    View Results
                                  </button>
                                </div>
                              ) : progress?.status === 'In Progress' ? (
                                <button className="w-full px-3 py-2 bg-yellow-600 text-white text-xs rounded-lg hover:bg-yellow-700 transition-colors flex items-center justify-center gap-1.5">
                                  <Edit className="w-3.5 h-3.5" />
                                  Continue Assessment
                                </button>
                              ) : (
                                <button className="w-full px-3 py-2 bg-yellow-600 text-white text-xs rounded-lg hover:bg-yellow-700 transition-colors flex items-center justify-center gap-1.5">
                                  <PlayCircle className="w-3.5 h-3.5" />
                                  Start Pre-Test
                                </button>
                              )}
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                  
                  {!preTestCompleted && modules.length > 0 && (
                    <div className="mt-3 p-2.5 bg-blue-50 border border-blue-200 rounded-lg">
                      <p className="text-[10px] text-blue-700 flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5" />
                        Complete the pre-test to unlock the learning modules
                      </p>
                    </div>
                  )}
                </div>
              )}

              {/* LEARNING MODULES SECTION */}
              {modules.length > 0 && (
                <div className={`bg-white rounded-2xl shadow-sm p-4 border border-gray-200 ${
                  preTests.length > 0 && !preTestCompleted ? 'opacity-60' : ''
                }`}>
                  <div className="flex items-center gap-2 mb-3">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                      preTests.length > 0 && !preTestCompleted 
                        ? 'bg-gray-200' 
                        : allModulesCompleted 
                        ? 'bg-green-100' 
                        : 'bg-blue-100'
                    }`}>
                      <span className="text-sm">{preTests.length > 0 ? '2' : '1'}</span>
                    </div>
                    <h3 className="text-sm text-gray-900">Learning Modules</h3>
                    {allModulesCompleted && (
                      <span className="ml-auto text-xs px-2 py-1 bg-green-100 text-green-700 rounded-full flex items-center gap-1">
                        <CheckCircle className="w-3 h-3" />
                        Done
                      </span>
                    )}
                    {preTests.length > 0 && !preTestCompleted && (
                      <span className="ml-auto text-xs px-2 py-1 bg-gray-200 text-gray-600 rounded-full">
                        Locked
                      </span>
                    )}
                  </div>
                  
                  {preTests.length > 0 && !preTestCompleted ? (
                    <div className="p-4 bg-gray-50 border border-gray-200 rounded-lg text-center">
                      <div className="w-12 h-12 bg-gray-200 rounded-full flex items-center justify-center mx-auto mb-2">
                        <BookOpen className="w-6 h-6 text-gray-500" />
                      </div>
                      <p className="text-xs text-gray-700 mb-1">Modules Locked</p>
                      <p className="text-[10px] text-gray-500">
                        Complete the pre-test first to access these modules
                      </p>
                    </div>
                  ) : (
                    <div className="space-y-2">
                      {modules.map((module, index) => {
                        const progress = mockLearnerProgress.find(p => p.moduleId === module.id && p.learnerId === learner.id);
                        const isDone = progress?.status === 'Completed';
                        
                        return (
                          <div 
                            key={module.id}
                            className={`border rounded-xl p-3 ${
                              isDone 
                                ? 'border-green-200 bg-green-50' 
                                : 'border-blue-200 bg-blue-50'
                            }`}
                          >
                            <div className="flex items-start gap-2.5">
                              <div className={`w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 ${
                                isDone ? 'bg-green-200' : 'bg-blue-200'
                              }`}>
                                {isDone ? (
                                  <CheckCircle className="w-5 h-5 text-green-700" />
                                ) : (
                                  <BookOpen className="w-5 h-5 text-blue-700" />
                                )}
                              </div>
                              <div className="flex-1 min-w-0">
                                <div className="flex items-start justify-between gap-2 mb-1">
                                  <h4 className="text-xs text-gray-900 leading-tight">{module.title}</h4>
                                  <span className="text-[10px] px-1.5 py-0.5 rounded bg-blue-200 text-blue-800 flex-shrink-0">
                                    {index + 1}/{modules.length}
                                  </span>
                                </div>
                                <p className="text-[10px] text-gray-600 mb-1">
                                  Prepared by {module.uploadedBy}
                                </p>
                                <p className="text-[10px] text-gray-500 mb-2">{module.dateUploaded}</p>
                                
                                {isDone ? (
                                  <div>
                                    <div className="flex items-center gap-1.5 mb-2">
                                      <span className="text-xs text-green-700 font-medium">Done</span>
                                    </div>
                                    <button className="w-full px-3 py-2 bg-green-600 text-white text-xs rounded-lg hover:bg-green-700 transition-colors flex items-center justify-center gap-1.5">
                                      <CheckCircle className="w-3.5 h-3.5" />
                                      Review Module
                                    </button>
                                  </div>
                                ) : progress?.status === 'In Progress' ? (
                                  <div>
                                    <div className="flex items-center gap-1.5 mb-1.5">
                                      <Clock className="w-3.5 h-3.5 text-yellow-600" />
                                      <span className="text-[10px] text-yellow-700">
                                        In Progress - {progress.progress}%
                                      </span>
                                    </div>
                                    <ProgressBar progress={progress.progress} height="sm" />
                                    <button className="mt-2 w-full px-3 py-2 bg-blue-600 text-white text-xs rounded-lg hover:bg-blue-700 transition-colors flex items-center justify-center gap-1.5">
                                      <PlayCircle className="w-3.5 h-3.5" />
                                      Continue Learning
                                    </button>
                                  </div>
                                ) : (
                                  <button className="w-full px-3 py-2 bg-blue-600 text-white text-xs rounded-lg hover:bg-blue-700 transition-colors flex items-center justify-center gap-1.5">
                                    <PlayCircle className="w-3.5 h-3.5" />
                                    Start Module
                                  </button>
                                )}
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}
                  
                  {preTestCompleted && !allModulesCompleted && postTests.length > 0 && (
                    <div className="mt-3 p-2.5 bg-blue-50 border border-blue-200 rounded-lg">
                      <p className="text-[10px] text-blue-700 flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5" />
                        Complete all modules to unlock the post-test
                      </p>
                    </div>
                  )}
                </div>
              )}

              {/* POST-TEST SECTION */}
              {postTests.length > 0 && (
                <div className={`bg-white rounded-2xl shadow-sm p-4 border border-gray-200 ${
                  (preTests.length > 0 && !preTestCompleted) || (modules.length > 0 && !allModulesCompleted) ? 'opacity-60' : ''
                }`}>
                  <div className="flex items-center gap-2 mb-3">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                      (preTests.length > 0 && !preTestCompleted) || (modules.length > 0 && !allModulesCompleted)
                        ? 'bg-gray-200'
                        : postTests.every(pt => mockLearnerProgress.find(p => p.moduleId === pt.id && p.learnerId === learner.id)?.status === 'Completed')
                        ? 'bg-green-100'
                        : 'bg-green-100'
                    }`}>
                      <span className="text-sm">{preTests.length > 0 && modules.length > 0 ? '3' : preTests.length > 0 || modules.length > 0 ? '2' : '1'}</span>
                    </div>
                    <h3 className="text-sm text-gray-900">Post-Assessment</h3>
                    {postTests.every(pt => mockLearnerProgress.find(p => p.moduleId === pt.id && p.learnerId === learner.id)?.status === 'Completed') && (
                      <span className="ml-auto text-xs px-2 py-1 bg-green-100 text-green-700 rounded-full flex items-center gap-1">
                        <CheckCircle className="w-3 h-3" />
                        Done
                      </span>
                    )}
                    {((preTests.length > 0 && !preTestCompleted) || (modules.length > 0 && !allModulesCompleted)) && (
                      <span className="ml-auto text-xs px-2 py-1 bg-gray-200 text-gray-600 rounded-full">
                        Locked
                      </span>
                    )}
                  </div>
                  
                  {((preTests.length > 0 && !preTestCompleted) || (modules.length > 0 && !allModulesCompleted)) ? (
                    <div className="p-4 bg-gray-50 border border-gray-200 rounded-lg text-center">
                      <div className="w-12 h-12 bg-gray-200 rounded-full flex items-center justify-center mx-auto mb-2">
                        <Edit className="w-6 h-6 text-gray-500" />
                      </div>
                      <p className="text-xs text-gray-700 mb-1">Post-Test Locked</p>
                      <p className="text-[10px] text-gray-500">
                        {preTests.length > 0 && !preTestCompleted 
                          ? 'Complete the pre-test first'
                          : 'Complete all modules first to access the post-test'}
                      </p>
                    </div>
                  ) : (
                    <div className="space-y-2">
                      {postTests.map(module => {
                        const progress = mockLearnerProgress.find(p => p.moduleId === module.id && p.learnerId === learner.id);
                        const isDone = progress?.status === 'Completed';
                        
                        return (
                          <div 
                            key={module.id}
                            className={`border rounded-xl p-3 ${
                              isDone 
                                ? 'border-green-200 bg-green-50' 
                                : 'border-green-200 bg-green-50'
                            }`}
                          >
                            <div className="flex items-start gap-2.5">
                              <div className="w-10 h-10 rounded-lg bg-green-200 flex items-center justify-center flex-shrink-0">
                                {isDone ? (
                                  <CheckCircle className="w-5 h-5 text-green-700" />
                                ) : (
                                  <Edit className="w-5 h-5 text-green-700" />
                                )}
                              </div>
                              <div className="flex-1 min-w-0">
                                <h4 className="text-xs text-gray-900 mb-1 leading-tight">{module.title}</h4>
                                <p className="text-[10px] text-gray-600 mb-1">
                                  Prepared by {module.uploadedBy}
                                </p>
                                <p className="text-[10px] text-gray-500 mb-2">{module.dateUploaded}</p>
                                
                                {isDone ? (
                                  <div>
                                    <div className="flex items-center gap-1.5 mb-2">
                                      <span className="text-xs text-green-700 font-medium">Done</span>
                                    </div>
                                    <button className="w-full px-3 py-2 bg-green-600 text-white text-xs rounded-lg hover:bg-green-700 transition-colors flex items-center justify-center gap-1.5">
                                      <CheckCircle className="w-3.5 h-3.5" />
                                      View Results
                                    </button>
                                  </div>
                                ) : progress?.status === 'In Progress' ? (
                                  <button className="w-full px-3 py-2 bg-green-600 text-white text-xs rounded-lg hover:bg-green-700 transition-colors flex items-center justify-center gap-1.5">
                                    <Edit className="w-3.5 h-3.5" />
                                    Continue Assessment
                                  </button>
                                ) : (
                                  <button 
                                    className="w-full px-3 py-2 bg-green-600 text-white text-xs rounded-lg hover:bg-green-700 transition-colors flex items-center justify-center gap-1.5"
                                  >
                                    <PlayCircle className="w-3.5 h-3.5" />
                                    Start Post-Test
                                  </button>
                                )}
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              )}

              {/* No Materials Message */}
              {preTests.length === 0 && modules.length === 0 && postTests.length === 0 && (
                <div className="bg-white rounded-2xl shadow-sm p-6 border border-gray-200 text-center">
                  <FileText className="w-12 h-12 mx-auto mb-3 text-gray-400" />
                  <p className="text-sm text-gray-900 mb-1">No materials yet</p>
                  <p className="text-xs text-gray-500">
                    Your teacher will upload learning materials soon
                  </p>
                </div>
              )}
            </div>

            {/* Classmates Section */}
            <div className="bg-white rounded-2xl shadow-sm p-4 border border-gray-200 mt-4">
              <button
                onClick={() => setShowClassmates(!showClassmates)}
                className="w-full flex items-center justify-between text-sm text-gray-900 mb-3"
              >
                <div className="flex items-center gap-2">
                  <Users className="w-4 h-4 text-blue-600" />
                  <span>My Classmates ({classmates.length})</span>
                </div>
                <ChevronRight className={`w-4 h-4 text-gray-400 transition-transform ${showClassmates ? 'rotate-90' : ''}`} />
              </button>

              {showClassmates && classmates.length > 0 && (
                <div className="space-y-2 pt-2 border-t border-gray-100">
                  {classmates.map(classmate => (
                    <div 
                      key={classmate.id}
                      className="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-50 transition-colors"
                    >
                      <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white text-xs flex-shrink-0">
                        {classmate.firstName?.[0] || classmate.name[0]}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-xs text-gray-900 truncate">{classmate.name}</p>
                        <p className="text-[10px] text-gray-600">Progress: {classmate.progress}%</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {showClassmates && classmates.length === 0 && (
                <div className="pt-2 border-t border-gray-100 text-center">
                  <p className="text-xs text-gray-500">No other classmates yet</p>
                </div>
              )}
            </div>

            {/* Announcements Section */}
            {learner.classId && (
              <div className="bg-white rounded-2xl shadow-sm p-4 border border-gray-200 mt-4">
                <button
                  onClick={() => setShowAnnouncements(!showAnnouncements)}
                  className="w-full flex items-center justify-between text-sm text-gray-900 mb-3"
                >
                  <div className="flex items-center gap-2">
                    <Megaphone className="w-4 h-4 text-blue-600" />
                    <span>Announcements</span>
                  </div>
                  <ChevronRight className={`w-4 h-4 text-gray-400 transition-transform ${showAnnouncements ? 'rotate-90' : ''}`} />
                </button>

                {showAnnouncements && (
                  <div className="space-y-2 pt-2 border-t border-gray-100">
                    {mockAnnouncements
                      .filter(a => a.classId === learner.classId)
                      .sort((a, b) => new Date(b.dateCreated).getTime() - new Date(a.dateCreated).getTime())
                      .slice(0, 3)
                      .map(announcement => (
                        <div 
                          key={announcement.id}
                          className={`border rounded-xl p-3 ${
                            announcement.priority === 'urgent' 
                              ? 'border-red-200 bg-red-50' 
                              : announcement.priority === 'important'
                              ? 'border-yellow-200 bg-yellow-50'
                              : 'border-blue-200 bg-blue-50'
                          }`}
                        >
                          <div className="flex items-start gap-2">
                            {announcement.priority === 'urgent' && (
                              <AlertCircle className="w-4 h-4 text-red-600 flex-shrink-0 mt-0.5" />
                            )}
                            {announcement.priority === 'important' && (
                              <Megaphone className="w-4 h-4 text-yellow-600 flex-shrink-0 mt-0.5" />
                            )}
                            {announcement.priority === 'normal' && (
                              <Megaphone className="w-4 h-4 text-blue-600 flex-shrink-0 mt-0.5" />
                            )}
                            <div className="flex-1 min-w-0">
                              <h4 className="text-xs text-gray-900 mb-1 leading-tight">{announcement.title}</h4>
                              <p className="text-[10px] text-gray-700 mb-2 line-clamp-2">{announcement.message}</p>
                              <div className="flex items-center gap-2 text-[9px] text-gray-500">
                                <span>By {announcement.createdBy}</span>
                                <span>•</span>
                                <span>{new Date(announcement.dateCreated).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</span>
                              </div>
                            </div>
                          </div>
                        </div>
                      ))
                    }
                    
                    {mockAnnouncements.filter(a => a.classId === learner.classId).length === 0 && (
                      <div className="text-center py-4 text-gray-500">
                        <Megaphone className="w-8 h-8 mx-auto mb-2 text-gray-300" />
                        <p className="text-xs">No announcements yet</p>
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}

            {/* Bottom Spacing */}
            <div className="h-6"></div>
          </main>
        </div>
      </PhoneMockup>
    );
  }

  // Main strands view
  return (
    <PhoneMockup>
      <div className="bg-gradient-to-br from-blue-50 to-green-50 min-h-full">
        {/* Header */}
        <header className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-10">
          <div className="px-4 py-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <img 
                  src={alsLogo} 
                  alt="ALS Logo" 
                  className="w-10 h-10 object-contain"
                />
                <div>
                  <h1 className="text-sm text-gray-900">ALS Learning Portal</h1>
                  <p className="text-xs text-gray-600">{user.name}</p>
                </div>
              </div>
              <button
                onClick={onLogout}
                className="flex items-center gap-1 px-2 py-1.5 text-xs text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <LogOut className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="px-4 py-4">
          {/* Class Info Card */}
          {learnerClass && (
            <div className="bg-white rounded-2xl shadow-sm p-4 border border-gray-200 mb-4">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <GraduationCap className="w-5 h-5 text-purple-600" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs text-gray-600">My Class</p>
                  <h2 className="text-sm text-gray-900 line-clamp-1">{learnerClass.name}</h2>
                </div>
              </div>
              <div className="flex gap-2 text-xs">
                <div className="flex-1 bg-blue-50 rounded-lg p-2">
                  <p className="text-[10px] text-blue-700">CLC Area</p>
                  <p className="text-blue-900 truncate">{learnerClass.clcArea}</p>
                </div>
                <div className="flex-1 bg-purple-50 rounded-lg p-2">
                  <p className="text-[10px] text-purple-700">Level</p>
                  <p className="text-purple-900 text-[10px] leading-tight">{learnerClass.educationalLevel}</p>
                </div>
              </div>
            </div>
          )}

          {/* Overall Progress */}
          <div className="bg-white rounded-2xl shadow-sm p-4 border border-gray-200 mb-4">
            <h3 className="text-sm text-gray-900 mb-3 flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-blue-600" />
              Overall Progress
            </h3>
            <div className="mb-3">
              <div className="flex justify-between text-xs mb-1.5">
                <span className="text-gray-700">Completion</span>
                <span className="text-gray-900">{learner.progress}%</span>
              </div>
              <ProgressBar progress={learner.progress} height="md" />
            </div>
            <div className="grid grid-cols-3 gap-2 text-xs">
              <div className="bg-green-50 rounded-lg p-2 text-center">
                <p className="text-lg text-green-900">
                  {mockStrandProgress.filter(s => s.status === 'Completed').length}
                </p>
                <p className="text-[10px] text-green-700">Done</p>
              </div>
              <div className="bg-yellow-50 rounded-lg p-2 text-center">
                <p className="text-lg text-yellow-900">
                  {mockStrandProgress.filter(s => s.status === 'In Progress').length}
                </p>
                <p className="text-[10px] text-yellow-700">In Progress</p>
              </div>
              <div className="bg-gray-50 rounded-lg p-2 text-center">
                <p className="text-lg text-gray-900">
                  {mockStrandProgress.filter(s => s.status === 'Not Started').length}
                </p>
                <p className="text-[10px] text-gray-700">Pending</p>
              </div>
            </div>
          </div>

          {/* Learning Strands */}
          <div className="bg-white rounded-2xl shadow-sm p-4 border border-gray-200 mb-4">
            <h3 className="text-sm text-gray-900 mb-3 flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-blue-600" />
              Learning Strands
            </h3>
            
            <div className="space-y-2">
              {mockStrandProgress.map((strand, index) => (
                <button 
                  key={strand.strand}
                  onClick={() => setSelectedStrand(strand.strand)}
                  className="w-full border border-gray-200 rounded-xl p-3 hover:border-blue-300 hover:shadow-sm transition-all text-left"
                >
                  <div className="flex items-center gap-2.5">
                    {/* Icon */}
                    <div className="text-2xl flex-shrink-0">{getStrandIcon(index)}</div>
                    
                    {/* Content */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2 mb-1.5">
                        <h4 className="text-xs text-gray-900 line-clamp-2 leading-tight">{strand.strand}</h4>
                        <ChevronRight className="w-4 h-4 text-gray-400 flex-shrink-0" />
                      </div>
                      
                      {/* Progress Info */}
                      <div className="flex items-center gap-2 mb-1.5">
                        {strand.status === 'Completed' && (
                          <CheckCircle className="w-3 h-3 text-green-600" />
                        )}
                        {strand.status === 'In Progress' && (
                          <Clock className="w-3 h-3 text-yellow-600" />
                        )}
                        <span className={`text-[10px] ${
                          strand.status === 'Completed' ? 'text-green-700' :
                          strand.status === 'In Progress' ? 'text-yellow-700' :
                          'text-gray-600'
                        }`}>
                          {strand.status}
                        </span>
                        <span className="text-[10px] text-gray-500">
                          • {strand.completedModules}/{strand.modules} materials
                        </span>
                      </div>
                      
                      {/* Progress Bar */}
                      <ProgressBar progress={strand.progress} height="sm" />
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Announcements Button */}
          {learner.classId && mockAnnouncements.filter(a => a.classId === learner.classId).length > 0 && (
            <button
              onClick={() => setShowAnnouncements(!showAnnouncements)}
              className="w-full bg-blue-600 text-white rounded-2xl p-4 shadow-sm hover:bg-blue-700 transition-colors flex items-center justify-between mb-4"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center">
                  <Megaphone className="w-5 h-5 text-white" />
                </div>
                <div className="text-left">
                  <p className="text-sm font-medium">View Announcements</p>
                  <p className="text-xs text-blue-100">
                    {mockAnnouncements.filter(a => a.classId === learner.classId).length} announcement{mockAnnouncements.filter(a => a.classId === learner.classId).length !== 1 ? 's' : ''}
                  </p>
                </div>
              </div>
              <ChevronRight className="w-5 h-5 text-white" />
            </button>
          )}

          {/* Announcements Modal/Overlay */}
          {showAnnouncements && learner.classId && (
            <div className="fixed inset-0 z-50 bg-black/50 flex items-end" onClick={() => setShowAnnouncements(false)}>
              <div 
                className="bg-white rounded-t-3xl w-full max-h-[80vh] overflow-y-auto" 
                onClick={(e) => e.stopPropagation()}
              >
                <div className="sticky top-0 bg-white border-b border-gray-200 px-4 py-4 rounded-t-3xl">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-base text-gray-900 font-medium">Announcements</h3>
                    <button
                      onClick={() => setShowAnnouncements(false)}
                      className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-100 transition-colors"
                    >
                      <span className="text-gray-500 text-xl">&times;</span>
                    </button>
                  </div>
                  <p className="text-xs text-gray-600">
                    {mockAnnouncements.filter(a => a.classId === learner.classId).length} announcement{mockAnnouncements.filter(a => a.classId === learner.classId).length !== 1 ? 's' : ''}
                  </p>
                </div>
                
                <div className="p-4 space-y-3">
                  {mockAnnouncements
                    .filter(a => a.classId === learner.classId)
                    .sort((a, b) => new Date(b.dateCreated).getTime() - new Date(a.dateCreated).getTime())
                    .map(announcement => (
                      <div 
                        key={announcement.id}
                        className={`border rounded-2xl p-4 ${
                          announcement.priority === 'urgent' 
                            ? 'border-red-200 bg-red-50' 
                            : announcement.priority === 'important'
                            ? 'border-yellow-200 bg-yellow-50'
                            : 'border-blue-200 bg-blue-50'
                        }`}
                      >
                        <div className="flex items-start gap-3">
                          {announcement.priority === 'urgent' && (
                            <div className="w-10 h-10 bg-red-200 rounded-full flex items-center justify-center flex-shrink-0">
                              <AlertCircle className="w-5 h-5 text-red-600" />
                            </div>
                          )}
                          {announcement.priority === 'important' && (
                            <div className="w-10 h-10 bg-yellow-200 rounded-full flex items-center justify-center flex-shrink-0">
                              <Megaphone className="w-5 h-5 text-yellow-600" />
                            </div>
                          )}
                          {announcement.priority === 'normal' && (
                            <div className="w-10 h-10 bg-blue-200 rounded-full flex items-center justify-center flex-shrink-0">
                              <Megaphone className="w-5 h-5 text-blue-600" />
                            </div>
                          )}
                          <div className="flex-1 min-w-0">
                            <div className="flex items-start justify-between gap-2 mb-1">
                              <h4 className="text-sm text-gray-900 font-medium">{announcement.title}</h4>
                              {announcement.priority === 'urgent' && (
                                <span className="px-2 py-0.5 bg-red-200 text-red-800 text-[10px] rounded-full flex-shrink-0">
                                  Urgent
                                </span>
                              )}
                              {announcement.priority === 'important' && (
                                <span className="px-2 py-0.5 bg-yellow-200 text-yellow-800 text-[10px] rounded-full flex-shrink-0">
                                  Important
                                </span>
                              )}
                            </div>
                            <p className="text-xs text-gray-700 mb-3 leading-relaxed">{announcement.message}</p>
                            <div className="flex items-center gap-2 text-[10px] text-gray-500">
                              <span>By {announcement.createdBy}</span>
                              <span>•</span>
                              <span>{new Date(announcement.dateCreated).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))
                  }
                </div>
              </div>
            </div>
          )}

          {/* Bottom Spacing */}
          <div className="h-6"></div>
        </main>
      </div>
    </PhoneMockup>
  );
}