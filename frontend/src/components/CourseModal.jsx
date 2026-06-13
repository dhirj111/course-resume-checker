import React from 'react';
import { X, Clock } from 'lucide-react';

const CourseModal = ({ course, onClose }) => {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg max-w-2xl w-full p-8 relative max-h-[90vh] overflow-y-auto">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-500 hover:text-gray-700"
        >
          <X className="w-6 h-6" />
        </button>

        <h2 className="text-3xl font-bold text-gray-800 mb-4">{course.name}</h2>

        <div className="flex items-center text-gray-600 mb-6">
          <Clock className="w-5 h-5 mr-2" />
          <span className="font-medium">{course.duration}</span>
        </div>

        <div className="mb-6">
          <h3 className="text-xl font-semibold text-gray-800 mb-2">Description</h3>
          <p className="text-gray-600 leading-relaxed">{course.description}</p>
        </div>

        <div>
          <h3 className="text-xl font-semibold text-gray-800 mb-3">Topics Covered</h3>
          <ul className="space-y-2">
            {course.topics.map((topic, index) => (
              <li key={index} className="flex items-center text-gray-700">
                <span className="w-2 h-2 bg-indigo-600 rounded-full mr-3"></span>
                {topic}
              </li>
            ))}
          </ul>
        </div>

        <button
          onClick={onClose}
          className="mt-8 w-full bg-indigo-600 text-white py-3 rounded-lg hover:bg-indigo-700 transition-colors font-medium"
        >
          Close
        </button>
      </div>
    </div>
  );
};

export default CourseModal;
