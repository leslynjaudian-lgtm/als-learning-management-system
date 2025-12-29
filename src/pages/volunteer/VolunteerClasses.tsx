import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { BookOpen, Users } from 'lucide-react';
import { mockClasses } from '../../data/mockData';
import { Class } from '../../types';

export default function VolunteerClasses() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  
  // For demo, using volunteer V001 (Ana Reyes)
  const volunteerId = 'V001';
  const assignedClasses = mockClasses.filter((c) => c.volunteerIds?.includes(volunteerId));

  // Group classes by CLC Area
  const classesByClcArea = assignedClasses.reduce((acc, cls) => {
    if (!acc[cls.clcArea]) {
      acc[cls.clcArea] = [];
    }
    acc[cls.clcArea].push(cls);
    return acc;
  }, {} as Record<string, Class[]>);

  // Filter by search
  const filteredClasses = assignedClasses.filter(cls =>
    cls.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    cls.clcArea.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredClassesByClcArea = filteredClasses.reduce((acc, cls) => {
    if (!acc[cls.clcArea]) {
      acc[cls.clcArea] = [];
    }
    acc[cls.clcArea].push(cls);
    return acc;
  }, {} as Record<string, Class[]>);

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-gray-900 mb-2">Assigned Classes</h1>
        <p className="text-gray-600">View classes where you're assigned as a volunteer</p>
      </div>

      {/* Search Bar */}
      <div className="mb-6">
        <input
          type="text"
          placeholder="Search classes by name or CLC Area..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center">
              <BookOpen className="w-6 h-6 text-white" />
            </div>
            <div>
              <p className="text-sm text-blue-700">Total Classes</p>
              <p className="text-2xl text-blue-900">{assignedClasses.length}</p>
            </div>
          </div>
        </div>
        <div className="bg-green-50 border border-green-200 rounded-lg p-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-green-600 rounded-lg flex items-center justify-center">
              <Users className="w-6 h-6 text-white" />
            </div>
            <div>
              <p className="text-sm text-green-700">Total Learners</p>
              <p className="text-2xl text-green-900">
                {assignedClasses.reduce((sum, cls) => sum + cls.learnerCount, 0)}
              </p>
            </div>
          </div>
        </div>
        <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-purple-600 rounded-lg flex items-center justify-center">
              <BookOpen className="w-6 h-6 text-white" />
            </div>
            <div>
              <p className="text-sm text-purple-700">CLC Areas</p>
              <p className="text-2xl text-purple-900">{Object.keys(classesByClcArea).length}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Classes Grid - Grouped by CLC Area */}
      {Object.keys(filteredClassesByClcArea).length === 0 ? (
        <div className="bg-white border-2 border-dashed border-gray-300 rounded-lg p-12 text-center">
          <BookOpen className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <h3 className="text-gray-900 mb-2">No Classes Found</h3>
          <p className="text-gray-600">
            {searchQuery ? 'Try adjusting your search' : 'No classes assigned yet'}
          </p>
        </div>
      ) : (
        <div className="space-y-8">
          {Object.entries(filteredClassesByClcArea).map(([clcArea, areaClasses]) => (
            <div key={clcArea}>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
                  <BookOpen className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h2 className="text-gray-900">{clcArea}</h2>
                  <p className="text-sm text-gray-600">
                    {areaClasses.length} {areaClasses.length === 1 ? 'class' : 'classes'}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {areaClasses.map((cls) => (
                  <div
                    key={cls.id}
                    onClick={() => navigate(`/volunteer/classes/${cls.id}`)}
                    className="bg-white border-2 border-gray-200 rounded-lg p-6 hover:border-blue-500 hover:shadow-lg transition-all cursor-pointer group aspect-square flex flex-col justify-center items-center text-center"
                  >
                    <div className="w-14 h-14 bg-blue-100 rounded-full flex items-center justify-center mb-4 group-hover:bg-blue-600 transition-colors">
                      <BookOpen className="w-7 h-7 text-blue-600 group-hover:text-white transition-colors" />
                    </div>
                    <h3 className="text-gray-900 mb-2 line-clamp-2">{cls.name}</h3>
                    <p className="text-sm text-gray-600 mb-2">{cls.clcArea}</p>
                    <span className="text-xs px-3 py-1 bg-purple-100 text-purple-800 rounded-full mb-3">
                      {cls.educationalLevel}
                    </span>
                    <div className="mt-auto pt-4 border-t border-gray-200 w-full">
                      <p className="text-xs text-gray-500">
                        {cls.learnerCount} {cls.learnerCount === 1 ? 'Learner' : 'Learners'}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}