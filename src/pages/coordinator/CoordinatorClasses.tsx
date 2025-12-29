import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { DataTable, Column } from '../../components/DataTable';
import { Modal } from '../../components/Modal';
import { mockClasses, mockTeachers, mockVolunteers, clcAreas } from '../../data/mockData';
import { Class } from '../../types';
import { Plus, Eye, Edit, BookOpen } from 'lucide-react';

export default function CoordinatorClasses() {
  const navigate = useNavigate();
  const [classes, setClasses] = useState(mockClasses);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [selectedClcArea, setSelectedClcArea] = useState<string>('');
  const [newClass, setNewClass] = useState({
    name: '',
    clcArea: '',
    educationalLevel: '' as any,
    teacherId: '',
  });

  const filteredClasses = selectedClcArea
    ? classes.filter((c) => c.clcArea === selectedClcArea)
    : classes;

  // Group classes by CLC Area
  const classesByClcArea = filteredClasses.reduce((acc, cls) => {
    if (!acc[cls.clcArea]) {
      acc[cls.clcArea] = [];
    }
    acc[cls.clcArea].push(cls);
    return acc;
  }, {} as Record<string, Class[]>);

  const columns: Column<Class>[] = [
    { key: 'name', header: 'Class Name' },
    { key: 'clcArea', header: 'CLC Area' },
    { 
      key: 'teacherName', 
      header: 'Assigned Teacher',
      render: (item) => item.teacherName || <span className="text-gray-400">Not assigned</span>
    },
    { 
      key: 'volunteerNames', 
      header: 'Volunteers',
      render: (item) => item.volunteerNames.length > 0 ? item.volunteerNames.join(', ') : <span className="text-gray-400">None</span>
    },
    { key: 'learnerCount', header: 'Learners' },
    {
      key: 'actions',
      header: 'Actions',
      render: (item) => (
        <div className="flex gap-2">
          <button
            onClick={() => navigate(`/coordinator/classes/${item.id}`)}
            className="px-3 py-1 bg-blue-600 text-white rounded-lg hover:bg-blue-700 flex items-center gap-1"
          >
            <Eye className="w-4 h-4" />
            View
          </button>
          <button className="px-3 py-1 bg-gray-600 text-white rounded-lg hover:bg-gray-700 flex items-center gap-1">
            <Edit className="w-4 h-4" />
            Edit
          </button>
        </div>
      ),
    },
  ];

  const handleAddClass = (e: React.FormEvent) => {
    e.preventDefault();
    const teacher = mockTeachers.find(t => t.id === newClass.teacherId);
    const newClassObj: Class = {
      id: `C${String(classes.length + 1).padStart(3, '0')}`,
      name: newClass.name,
      clcArea: newClass.clcArea,
      educationalLevel: newClass.educationalLevel,
      teacherId: newClass.teacherId || undefined,
      teacherName: teacher?.name || undefined,
      volunteerIds: [],
      volunteerNames: [],
      learnerIds: [],
      learnerCount: 0,
    };
    setClasses([...classes, newClassObj]);
    setIsAddModalOpen(false);
    setNewClass({ name: '', clcArea: '', educationalLevel: '' as any, teacherId: '' });
  };

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-gray-900 mb-2">Class Management</h1>
          <p className="text-gray-600">Manage all ALS classes across CLC Areas</p>
        </div>
        <button
          onClick={() => setIsAddModalOpen(true)}
          className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 flex items-center gap-2"
        >
          <Plus className="w-5 h-5" />
          Add Class
        </button>
      </div>

      <div className="mb-6 flex gap-4">
        <select
          value={selectedClcArea}
          onChange={(e) => setSelectedClcArea(e.target.value)}
          className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white"
        >
          <option value="">All CLC Areas</option>
          {clcAreas.map((clcArea) => (
            <option key={clcArea} value={clcArea}>
              {clcArea}
            </option>
          ))}
        </select>
      </div>

      {/* Square Card Layout Grouped by CLC Area */}
      <div className="space-y-8">
        {Object.entries(classesByClcArea).map(([clcArea, areaClasses]) => (
          <div key={clcArea}>
            <h2 className="text-gray-900 mb-4 flex items-center gap-2">
              <span className="w-2 h-8 bg-blue-600 rounded-full"></span>
              {clcArea}
              <span className="text-sm text-gray-500 ml-2">
                ({areaClasses.length} {areaClasses.length === 1 ? 'class' : 'classes'})
              </span>
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {areaClasses.map((cls) => (
                <div
                  key={cls.id}
                  onClick={() => navigate(`/coordinator/classes/${cls.id}`)}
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

      <Modal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        title="Add New Class"
      >
        <form onSubmit={handleAddClass} className="space-y-4">
          <div>
            <label className="block text-gray-700 mb-2">Class Name</label>
            <input
              type="text"
              value={newClass.name}
              onChange={(e) => setNewClass({ ...newClass, name: e.target.value })}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white"
              placeholder="e.g., ALS Basic Literacy - Poblacion A"
              required
            />
          </div>

          <div>
            <label className="block text-gray-700 mb-2">CLC Area</label>
            <select
              value={newClass.clcArea}
              onChange={(e) => setNewClass({ ...newClass, clcArea: e.target.value })}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white"
              required
            >
              <option value="">Select CLC Area</option>
              {clcAreas.map((clcArea) => (
                <option key={clcArea} value={clcArea}>
                  {clcArea}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-gray-700 mb-2">Educational Level</label>
            <select
              value={newClass.educationalLevel}
              onChange={(e) => setNewClass({ ...newClass, educationalLevel: e.target.value as any })}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white"
              required
            >
              <option value="">Select Educational Level</option>
              <option value="Elementary Level">Elementary Level</option>
              <option value="Junior High School Level">Junior High School Level</option>
              <option value="Senior High School Level">Senior High School Level</option>
            </select>
          </div>

          <div>
            <label className="block text-gray-700 mb-2">Assign Teacher (Optional)</label>
            <select
              value={newClass.teacherId}
              onChange={(e) => setNewClass({ ...newClass, teacherId: e.target.value })}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white"
            >
              <option value="">Select Teacher</option>
              {mockTeachers.map((teacher) => (
                <option key={teacher.id} value={teacher.id}>
                  {teacher.name}
                </option>
              ))}
            </select>
          </div>

          <div className="flex gap-3 pt-4">
            <button
              type="button"
              onClick={() => setIsAddModalOpen(false)}
              className="flex-1 px-6 py-3 border border-gray-300 rounded-lg hover:bg-gray-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
            >
              Add Class
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}