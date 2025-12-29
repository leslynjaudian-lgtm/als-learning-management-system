import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Users, Calendar, MapPin, User, Upload, FileText, CheckCircle } from 'lucide-react';
import { DataTable } from '../../components/DataTable';
import { StatusBadge } from '../../components/StatusBadge';
import { Modal } from '../../components/Modal';

export default function VolunteerClassDetails() {
  const { classId } = useParams();
  const [activeTab, setActiveTab] = useState<'learners' | 'attendance' | 'materials'>('learners');
  const [showMaterialModal, setShowMaterialModal] = useState(false);
  const [materialFile, setMaterialFile] = useState<File | null>(null);
  const [materialTitle, setMaterialTitle] = useState('');
  const [materialDescription, setMaterialDescription] = useState('');

  // Mock class data
  const classData = {
    id: classId,
    name: 'Basic Literacy - Barangay San Isidro',
    barangay: 'San Isidro',
    schedule: 'Monday & Wednesday, 2:00 PM - 4:00 PM',
    teacher: 'Maria Santos',
    learners: 25,
    status: 'active' as const,
    description: 'Basic literacy program focusing on reading, writing, and numeracy skills for adult learners.',
  };

  // Mock learners data
  const learners = [
    {
      id: '1',
      name: 'Ana Rodriguez',
      age: 28,
      gender: 'Female',
      attendanceRate: 95,
      status: 'active' as const,
    },
    {
      id: '2',
      name: 'Carlos Mendoza',
      age: 35,
      gender: 'Male',
      attendanceRate: 88,
      status: 'active' as const,
    },
    {
      id: '3',
      name: 'Elena Garcia',
      age: 42,
      gender: 'Female',
      attendanceRate: 92,
      status: 'active' as const,
    },
  ];

  // Mock attendance sessions
  const attendanceSessions = [
    {
      id: '1',
      date: 'Dec 16, 2025',
      present: 23,
      absent: 2,
      status: 'completed' as const,
    },
    {
      id: '2',
      date: 'Dec 13, 2025',
      present: 24,
      absent: 1,
      status: 'completed' as const,
    },
    {
      id: '3',
      date: 'Dec 11, 2025',
      present: 22,
      absent: 3,
      status: 'completed' as const,
    },
  ];

  // Mock learning materials
  const materials = [
    {
      id: '1',
      title: 'Reading Comprehension Exercises',
      type: 'PDF',
      uploadedBy: 'Maria Santos',
      uploadDate: 'Dec 15, 2025',
    },
    {
      id: '2',
      title: 'Basic Math Worksheets',
      type: 'PDF',
      uploadedBy: 'Volunteer',
      uploadDate: 'Dec 10, 2025',
    },
  ];

  const learnerColumns = [
    {
      header: 'Name',
      accessor: 'name' as const,
      render: (value: string) => (
        <div className="flex items-center gap-2">
          <User className="w-4 h-4 text-gray-400" />
          {value}
        </div>
      ),
    },
    {
      header: 'Age',
      accessor: 'age' as const,
    },
    {
      header: 'Gender',
      accessor: 'gender' as const,
    },
    {
      header: 'Attendance Rate',
      accessor: 'attendanceRate' as const,
      render: (value: number) => (
        <div className="flex items-center gap-2">
          <div className="flex-1 bg-gray-200 rounded-full h-2 max-w-[100px]">
            <div
              className="bg-green-600 h-2 rounded-full"
              style={{ width: `${value}%` }}
            />
          </div>
          <span className="text-sm">{value}%</span>
        </div>
      ),
    },
    {
      header: 'Status',
      accessor: 'status' as const,
      render: (value: 'active' | 'inactive' | 'completed') => (
        <StatusBadge status={value} />
      ),
    },
  ];

  const attendanceColumns = [
    {
      header: 'Date',
      accessor: 'date' as const,
      render: (value: string) => (
        <div className="flex items-center gap-2">
          <Calendar className="w-4 h-4 text-gray-400" />
          {value}
        </div>
      ),
    },
    {
      header: 'Present',
      accessor: 'present' as const,
      render: (value: number) => (
        <span className="text-green-600">{value}</span>
      ),
    },
    {
      header: 'Absent',
      accessor: 'absent' as const,
      render: (value: number) => (
        <span className="text-red-600">{value}</span>
      ),
    },
    {
      header: 'Attendance Rate',
      accessor: 'present' as const,
      render: (value: number, row: typeof attendanceSessions[0]) => {
        const total = row.present + row.absent;
        const rate = Math.round((value / total) * 100);
        return <span>{rate}%</span>;
      },
    },
    {
      header: 'Status',
      accessor: 'status' as const,
      render: (value: 'completed' | 'pending') => (
        <StatusBadge status={value} />
      ),
    },
  ];

  const materialColumns = [
    {
      header: 'Title',
      accessor: 'title' as const,
      render: (value: string) => (
        <div className="flex items-center gap-2">
          <FileText className="w-4 h-4 text-gray-400" />
          {value}
        </div>
      ),
    },
    {
      header: 'Type',
      accessor: 'type' as const,
    },
    {
      header: 'Uploaded By',
      accessor: 'uploadedBy' as const,
    },
    {
      header: 'Upload Date',
      accessor: 'uploadDate' as const,
    },
  ];

  const handleUploadMaterial = () => {
    // Handle material upload
    console.log('Uploading material:', { materialTitle, materialDescription, materialFile });
    setShowMaterialModal(false);
    setMaterialTitle('');
    setMaterialDescription('');
    setMaterialFile(null);
  };

  return (
    <div className="space-y-6">
      {/* Back Button */}
      <Link
        to="/volunteer/classes"
        className="inline-flex items-center gap-2 text-gray-600 hover:text-gray-900"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to Classes
      </Link>

      {/* Class Header */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <div className="flex items-start justify-between mb-4">
          <div>
            <h1 className="text-gray-900 mb-2">{classData.name}</h1>
            <StatusBadge status={classData.status} />
          </div>
        </div>
        <p className="text-gray-600 mb-6">{classData.description}</p>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="flex items-center gap-3">
            <MapPin className="w-5 h-5 text-gray-400" />
            <div>
              <p className="text-sm text-gray-600">Barangay</p>
              <p className="text-gray-900">{classData.barangay}</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Calendar className="w-5 h-5 text-gray-400" />
            <div>
              <p className="text-sm text-gray-600">Schedule</p>
              <p className="text-gray-900">{classData.schedule}</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <User className="w-5 h-5 text-gray-400" />
            <div>
              <p className="text-sm text-gray-600">Teacher</p>
              <p className="text-gray-900">{classData.teacher}</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Users className="w-5 h-5 text-gray-400" />
            <div>
              <p className="text-sm text-gray-600">Learners</p>
              <p className="text-gray-900">{classData.learners}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white rounded-lg border border-gray-200">
        <div className="border-b border-gray-200">
          <div className="flex">
            <button
              onClick={() => setActiveTab('learners')}
              className={`px-6 py-3 border-b-2 transition-colors ${
                activeTab === 'learners'
                  ? 'border-blue-600 text-blue-600'
                  : 'border-transparent text-gray-600 hover:text-gray-900'
              }`}
            >
              Learners
            </button>
            <button
              onClick={() => setActiveTab('attendance')}
              className={`px-6 py-3 border-b-2 transition-colors ${
                activeTab === 'attendance'
                  ? 'border-blue-600 text-blue-600'
                  : 'border-transparent text-gray-600 hover:text-gray-900'
              }`}
            >
              Attendance
            </button>
            <button
              onClick={() => setActiveTab('materials')}
              className={`px-6 py-3 border-b-2 transition-colors ${
                activeTab === 'materials'
                  ? 'border-blue-600 text-blue-600'
                  : 'border-transparent text-gray-600 hover:text-gray-900'
              }`}
            >
              Learning Materials
            </button>
          </div>
        </div>

        <div className="p-6">
          {activeTab === 'learners' && (
            <DataTable
              data={learners}
              columns={learnerColumns}
              emptyMessage="No learners found"
            />
          )}

          {activeTab === 'attendance' && (
            <DataTable
              data={attendanceSessions}
              columns={attendanceColumns}
              emptyMessage="No attendance records found"
            />
          )}

          {activeTab === 'materials' && (
            <div className="space-y-4">
              <div className="flex justify-end">
                <button
                  onClick={() => setShowMaterialModal(true)}
                  className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                >
                  <Upload className="w-4 h-4" />
                  Upload Material
                </button>
              </div>
              <DataTable
                data={materials}
                columns={materialColumns}
                emptyMessage="No learning materials found"
              />
            </div>
          )}
        </div>
      </div>

      {/* Upload Material Modal */}
      <Modal
        isOpen={showMaterialModal}
        onClose={() => setShowMaterialModal(false)}
        title="Upload Learning Material"
      >
        <div className="space-y-4">
          <div>
            <label className="block text-sm text-gray-700 mb-2">Title</label>
            <input
              type="text"
              value={materialTitle}
              onChange={(e) => setMaterialTitle(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="Enter material title"
            />
          </div>
          <div>
            <label className="block text-sm text-gray-700 mb-2">Description</label>
            <textarea
              value={materialDescription}
              onChange={(e) => setMaterialDescription(e.target.value)}
              rows={3}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="Enter material description"
            />
          </div>
          <div>
            <label className="block text-sm text-gray-700 mb-2">File</label>
            <input
              type="file"
              onChange={(e) => setMaterialFile(e.target.files?.[0] || null)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              accept=".pdf,.doc,.docx,.ppt,.pptx"
            />
          </div>
          <div className="flex justify-end gap-3 pt-4">
            <button
              onClick={() => setShowMaterialModal(false)}
              className="px-4 py-2 text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50"
            >
              Cancel
            </button>
            <button
              onClick={handleUploadMaterial}
              disabled={!materialTitle || !materialFile}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Upload
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
