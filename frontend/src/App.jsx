import React from 'react';
import CourseList from './components/CourseList';
import ResumeChecker from './components/ResumeChecker';

const App = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">
            Learning Management System
          </h1>
          <p className="text-gray-600">Explore courses and check your resume score</p>
        </div>

        {/* Course Listing Section */}
        <CourseList />

        {/* Resume Score Checker Section */}
        <ResumeChecker />
      </div>
    </div>
  );
};

export default App;
