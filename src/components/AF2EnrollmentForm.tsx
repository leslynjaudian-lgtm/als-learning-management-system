import React, { useState } from 'react';
import { Learner, EducationalLevel } from '../types';
import { clcAreas } from '../data/mockData';

interface AF2EnrollmentFormProps {
  onSubmit: (learner: Partial<Learner>) => void;
  onCancel: () => void;
}

export function AF2EnrollmentForm({ onSubmit, onCancel }: AF2EnrollmentFormProps) {
  const [formData, setFormData] = useState<Partial<Learner>>({
    dateOfRegistration: new Date().toISOString().split('T')[0],
    enrollmentStatus: 'Enrolled',
  });

  const handleChange = (field: keyof Learner, value: any) => {
    setFormData(prev => ({
      ...prev,
      [field]: value,
      // Auto-generate full name from parts
      ...(field === 'firstName' || field === 'lastName' || field === 'middleName' || field === 'extensionName' 
        ? { 
            name: `${field === 'firstName' ? value : prev.firstName || ''} ${field === 'middleName' ? value : prev.middleName || ''} ${field === 'lastName' ? value : prev.lastName || ''} ${field === 'extensionName' ? value : prev.extensionName || ''}`.trim().replace(/\s+/g, ' ')
          }
        : {}),
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6 max-h-[70vh] overflow-y-auto px-2">
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-4">
        <h3 className="text-sm font-semibold text-blue-900 mb-1">Modified ALS Enrollment Form (AF2)</h3>
        <p className="text-xs text-blue-700">Learner's Basic Profile</p>
      </div>

      {/* Date of Registration & LRN */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-gray-700 mb-2 text-sm">Date of Registration *</label>
          <input
            type="date"
            value={formData.dateOfRegistration || ''}
            onChange={(e) => handleChange('dateOfRegistration', e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white"
            required
          />
        </div>
        <div>
          <label className="block text-gray-700 mb-2 text-sm">Learner Reference Number (LRN)</label>
          <input
            type="text"
            value={formData.lrnNumber || ''}
            onChange={(e) => handleChange('lrnNumber', e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white"
            placeholder="12-digit LRN"
            maxLength={12}
          />
        </div>
      </div>

      {/* Personal Information */}
      <div className="border-t pt-4">
        <h3 className="text-gray-900 mb-4">Personal Information</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
          <div>
            <label className="block text-gray-700 mb-2 text-sm">Last Name *</label>
            <input
              type="text"
              value={formData.lastName || ''}
              onChange={(e) => handleChange('lastName', e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white"
              required
            />
          </div>
          <div>
            <label className="block text-gray-700 mb-2 text-sm">First Name *</label>
            <input
              type="text"
              value={formData.firstName || ''}
              onChange={(e) => handleChange('firstName', e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white"
              required
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
          <div>
            <label className="block text-gray-700 mb-2 text-sm">Middle Name</label>
            <input
              type="text"
              value={formData.middleName || ''}
              onChange={(e) => handleChange('middleName', e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white"
            />
          </div>
          <div>
            <label className="block text-gray-700 mb-2 text-sm">Extension Name (Jr., Sr., III)</label>
            <input
              type="text"
              value={formData.extensionName || ''}
              onChange={(e) => handleChange('extensionName', e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white"
              placeholder="Jr., Sr., III, etc."
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
          <div>
            <label className="block text-gray-700 mb-2 text-sm">Birth Date *</label>
            <input
              type="date"
              value={formData.birthDate || ''}
              onChange={(e) => handleChange('birthDate', e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white"
              required
            />
          </div>
          <div>
            <label className="block text-gray-700 mb-2 text-sm">Age *</label>
            <input
              type="number"
              value={formData.age || ''}
              onChange={(e) => handleChange('age', parseInt(e.target.value))}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white"
              min="1"
              max="100"
              required
            />
          </div>
          <div>
            <label className="block text-gray-700 mb-2 text-sm">Sex *</label>
            <select
              value={formData.sex || ''}
              onChange={(e) => handleChange('sex', e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white"
              required
            >
              <option value="">Select</option>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
            </select>
          </div>
        </div>

        <div className="mb-4">
          <label className="block text-gray-700 mb-2 text-sm">Place of Birth *</label>
          <input
            type="text"
            value={formData.birthPlace || ''}
            onChange={(e) => handleChange('birthPlace', e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white"
            required
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-gray-700 mb-2 text-sm">Civil Status</label>
            <select
              value={formData.civilStatus || ''}
              onChange={(e) => handleChange('civilStatus', e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white"
            >
              <option value="">Select</option>
              <option value="Single">Single</option>
              <option value="Married">Married</option>
              <option value="Widowed">Widowed</option>
              <option value="Separated">Separated</option>
            </select>
          </div>
          <div>
            <label className="block text-gray-700 mb-2 text-sm">Occupation</label>
            <input
              type="text"
              value={formData.occupation || ''}
              onChange={(e) => handleChange('occupation', e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white"
            />
          </div>
          <div>
            <label className="block text-gray-700 mb-2 text-sm">Religion</label>
            <input
              type="text"
              value={formData.religion || ''}
              onChange={(e) => handleChange('religion', e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white"
            />
          </div>
        </div>
      </div>

      {/* Address Information */}
      <div className="border-t pt-4">
        <h3 className="text-gray-900 mb-4">Address Information</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
          <div>
            <label className="block text-gray-700 mb-2 text-sm">House Number</label>
            <input
              type="text"
              value={formData.houseNumber || ''}
              onChange={(e) => handleChange('houseNumber', e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white"
            />
          </div>
          <div>
            <label className="block text-gray-700 mb-2 text-sm">Street</label>
            <input
              type="text"
              value={formData.street || ''}
              onChange={(e) => handleChange('street', e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white"
            />
          </div>
          <div>
            <label className="block text-gray-700 mb-2 text-sm">Purok</label>
            <input
              type="text"
              value={formData.purok || ''}
              onChange={(e) => handleChange('purok', e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white"
            />
          </div>
          <div>
            <label className="block text-gray-700 mb-2 text-sm">Sitio</label>
            <input
              type="text"
              value={formData.sitio || ''}
              onChange={(e) => handleChange('sitio', e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
          <div>
            <label className="block text-gray-700 mb-2 text-sm">Barangay *</label>
            <input
              type="text"
              value={formData.barangay || ''}
              onChange={(e) => handleChange('barangay', e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white"
              required
            />
          </div>
          <div>
            <label className="block text-gray-700 mb-2 text-sm">Municipality/City *</label>
            <input
              type="text"
              value={formData.municipality || ''}
              onChange={(e) => handleChange('municipality', e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white"
              required
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-gray-700 mb-2 text-sm">Province *</label>
            <input
              type="text"
              value={formData.province || ''}
              onChange={(e) => handleChange('province', e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white"
              required
            />
          </div>
          <div>
            <label className="block text-gray-700 mb-2 text-sm">Region *</label>
            <input
              type="text"
              value={formData.region || ''}
              onChange={(e) => handleChange('region', e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white"
              placeholder="e.g., Region III"
              required
            />
          </div>
        </div>
      </div>

      {/* Family Information */}
      <div className="border-t pt-4">
        <h3 className="text-gray-900 mb-4">Family Information</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
          <div>
            <label className="block text-gray-700 mb-2 text-sm">Father's Name</label>
            <input
              type="text"
              value={formData.fatherName || ''}
              onChange={(e) => handleChange('fatherName', e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white"
            />
          </div>
          <div>
            <label className="block text-gray-700 mb-2 text-sm">Mother's Name</label>
            <input
              type="text"
              value={formData.motherName || ''}
              onChange={(e) => handleChange('motherName', e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-gray-700 mb-2 text-sm">Guardian's Name (if applicable)</label>
            <input
              type="text"
              value={formData.guardianName || ''}
              onChange={(e) => handleChange('guardianName', e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white"
            />
          </div>
          <div>
            <label className="block text-gray-700 mb-2 text-sm">Contact Number</label>
            <input
              type="tel"
              value={formData.contactNumber || ''}
              onChange={(e) => handleChange('contactNumber', e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white"
              placeholder="09XX-XXX-XXXX"
            />
          </div>
        </div>
      </div>

      {/* Educational Background */}
      <div className="border-t pt-4">
        <h3 className="text-gray-900 mb-4">Educational Background</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
          <div>
            <label className="block text-gray-700 mb-2 text-sm">Last Grade/Year Completed</label>
            <input
              type="text"
              value={formData.lastGradeCompleted || ''}
              onChange={(e) => handleChange('lastGradeCompleted', e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white"
            />
          </div>
          <div>
            <label className="block text-gray-700 mb-2 text-sm">School Year</label>
            <input
              type="text"
              value={formData.schoolYear || ''}
              onChange={(e) => handleChange('schoolYear', e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white"
              placeholder="e.g., 2020-2021"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-gray-700 mb-2 text-sm">Last School Attended</label>
            <input
              type="text"
              value={formData.lastSchoolAttended || ''}
              onChange={(e) => handleChange('lastSchoolAttended', e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white"
            />
          </div>
          <div>
            <label className="block text-gray-700 mb-2 text-sm">School Address</label>
            <input
              type="text"
              value={formData.schoolAddress || ''}
              onChange={(e) => handleChange('schoolAddress', e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white"
            />
          </div>
        </div>
      </div>

      {/* ALS Program Information */}
      <div className="border-t pt-4">
        <h3 className="text-gray-900 mb-4">ALS Program Information</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-gray-700 mb-2 text-sm">Educational Level *</label>
            <select
              value={formData.educationalLevel || ''}
              onChange={(e) => handleChange('educationalLevel', e.target.value as EducationalLevel)}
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
            <label className="block text-gray-700 mb-2 text-sm">CLC Area *</label>
            <select
              value={formData.clcArea || ''}
              onChange={(e) => handleChange('clcArea', e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white"
              required
            >
              <option value="">Select CLC Area</option>
              {clcAreas.map((area) => (
                <option key={area} value={area}>{area}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Form Actions */}
      <div className="flex gap-3 pt-4 border-t sticky bottom-0 bg-white pb-2">
        <button
          type="button"
          onClick={onCancel}
          className="flex-1 px-6 py-3 border border-gray-300 rounded-lg hover:bg-gray-50"
        >
          Cancel
        </button>
        <button
          type="submit"
          className="flex-1 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
        >
          Enroll Learner
        </button>
      </div>
    </form>
  );
}
