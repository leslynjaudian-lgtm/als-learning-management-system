import React, { useState } from 'react';
import { Check, UserCheck, Calendar } from 'lucide-react';
import { mockClasses, mockLearners } from '../data/mockData';
import alsLogo from 'figma:asset/5e2d35f70ec0a59f1c78e669cafa82c7d754ae3c.png';

export default function AttendanceSigningPage() {
  const [selectedClassId, setSelectedClassId] = useState('');
  const [learnerName, setLearnerName] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  // Get learners for the selected class
  const selectedClass = mockClasses.find(c => c.id === selectedClassId);
  const classLearners = selectedClass 
    ? mockLearners.filter(l => selectedClass.learnerIds.includes(l.id))
    : [];

  // Get today's date in a readable format
  const today = new Date().toLocaleDateString('en-PH', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  const handleNameClick = (name: string) => {
    setLearnerName(name);
    setError('');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!selectedClassId) {
      setError('Please select your class first');
      return;
    }
    
    if (!learnerName.trim()) {
      setError('Please enter or select your name');
      return;
    }

    // Verify learner exists in the selected class
    const learnerExists = classLearners.some(
      l => l.name.toLowerCase() === learnerName.trim().toLowerCase()
    );

    if (!learnerExists) {
      setError('Name not found in this class. Please check your spelling or select from the list.');
      return;
    }

    // In a real app, this would save to the database
    setSubmitted(true);
    setError('');
    
    // Auto-reset after 4 seconds for next learner
    setTimeout(() => {
      setSubmitted(false);
      setLearnerName('');
      setSelectedClassId('');
    }, 4000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-green-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-3xl p-8 md:p-12">
        {/* Header */}
        <div className="text-center mb-8">
          {/* ALS Official Logo */}
          <div className="flex justify-center mb-4">
            <img 
              src={alsLogo} 
              alt="Alternative Learning System Logo" 
              className="w-24 h-24 sm:w-28 sm:h-28 object-contain"
            />
          </div>
          <h1 className="text-gray-900 mb-3">Sign Your Attendance</h1>
          <div className="flex items-center justify-center gap-2 text-gray-600 mb-2">
            <Calendar className="w-5 h-5" />
            <p>{today}</p>
          </div>
          <p className="text-gray-600">Select your class and sign in for today</p>
        </div>

        {submitted ? (
          // Success State
          <div className="text-center py-12">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-green-100 rounded-full mb-6 animate-bounce">
              <Check className="w-10 h-10 text-accent" />
            </div>
            <h2 className="text-gray-900 mb-3">Attendance Signed Successfully!</h2>
            <p className="text-gray-600 mb-2">Thank you, <strong>{learnerName}</strong></p>
            <p className="text-gray-500">Have a great day of learning!</p>
          </div>
        ) : (
          // Form State
          <form onSubmit={handleSubmit} className="space-y-8">
            {/* Class Selection */}
            <div>
              <label htmlFor="classSelect" className="block text-gray-900 mb-3">
                Step 1: Select Your Class
              </label>
              <select
                id="classSelect"
                value={selectedClassId}
                onChange={(e) => {
                  setSelectedClassId(e.target.value);
                  setLearnerName('');
                  setError('');
                }}
                className="w-full px-6 py-5 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-accent focus:border-transparent bg-white appearance-none cursor-pointer hover:border-gray-400 transition-colors"
                required
              >
                <option value="">-- Choose Your Class --</option>
                {mockClasses.map(cls => (
                  <option key={cls.id} value={cls.id}>
                    {cls.name} ({cls.clcArea})
                  </option>
                ))}
              </select>
            </div>

            {/* Name Selection - Only show after class is selected */}
            {selectedClassId && (
              <>
                <div>
                  <label className="block text-gray-900 mb-3">
                    Step 2: Select or Type Your Name
                  </label>
                  
                  {/* Name Buttons Grid */}
                  {classLearners.length > 0 && (
                    <div className="mb-4">
                      <p className="text-sm text-gray-600 mb-3">Click your name:</p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {classLearners.map(learner => (
                          <button
                            key={learner.id}
                            type="button"
                            onClick={() => handleNameClick(learner.name)}
                            className={`px-6 py-4 rounded-lg border-2 transition-all hover:scale-105 ${
                              learnerName === learner.name
                                ? 'bg-accent text-white border-accent shadow-md'
                                : 'bg-white text-gray-900 border-gray-300 hover:border-accent'
                            }`}
                          >
                            {learner.name}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Manual Input */}
                  <div>
                    <p className="text-sm text-gray-600 mb-3">Or type your full name:</p>
                    <input
                      id="learnerName"
                      type="text"
                      value={learnerName}
                      onChange={(e) => {
                        setLearnerName(e.target.value);
                        setError('');
                      }}
                      className="w-full px-6 py-5 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-accent focus:border-transparent bg-white"
                      placeholder="Enter your full name"
                      autoComplete="off"
                    />
                  </div>
                </div>

                {/* Error Message */}
                {error && (
                  <div className="p-4 bg-red-50 border-2 border-red-200 rounded-lg">
                    <p className="text-red-800">{error}</p>
                  </div>
                )}

                {/* Submit Button */}
                <button
                  type="submit"
                  className="w-full py-6 bg-accent text-white rounded-lg hover:bg-green-700 transition-all transform hover:scale-105 shadow-lg"
                >
                  ✓ Sign My Attendance
                </button>
              </>
            )}
          </form>
        )}

        {/* Instructions Footer */}
        {!submitted && (
          <div className="mt-8 p-6 bg-blue-50 rounded-lg border-2 border-blue-200">
            <h3 className="text-blue-900 mb-2">Instructions:</h3>
            <ul className="text-sm text-blue-800 space-y-2">
              <li>1. First, select your class from the dropdown menu</li>
              <li>2. Then, click on your name from the list OR type it manually</li>
              <li>3. Finally, click the "Sign My Attendance" button</li>
              <li className="mt-3 pt-3 border-t border-blue-300">
                <strong>Note:</strong> Your name must match exactly as it appears in the class list.
              </li>
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}