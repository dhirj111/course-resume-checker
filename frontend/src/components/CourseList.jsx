import React, { useState } from 'react';
import { BookOpen, Clock } from 'lucide-react';
import CourseModal from './CourseModal';

const CourseList = () => {
  const [selectedCourse, setSelectedCourse] = useState(null);

  const courses = [
    {
      id: 1,
      name: 'Full Stack Web Development',
      duration: '12 weeks',
      description: 'Learn HTML, CSS, JavaScript, React, Node.js, and MongoDB to build complete web applications.',
      topics: ['Frontend Development', 'Backend APIs', 'Database Management', 'Deployment']
    },
    {
      id: 2,
      name: 'Data Science & Machine Learning',
      duration: '16 weeks',
      description: 'Master Python, statistics, machine learning algorithms, and data visualization techniques.',
      topics: ['Python Programming', 'ML Algorithms', 'Data Analysis', 'Neural Networks']
    },
    {
      id: 3,
      name: 'Mobile App Development',
      duration: '10 weeks',
      description: 'Build native mobile apps for iOS and Android using React Native and Flutter.',
      topics: ['React Native', 'Flutter', 'Mobile UI/UX', 'App Publishing']
    }
  ];

  return (
    <section className="mb-16">
      <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
        <BookOpen className="mr-2" />
        Available Courses
      </h2>
      <div className="grid md:grid-cols-3 gap-6">
        {courses.map(course => (
          <div key={course.id} className="bg-white rounded-lg shadow-md p-6 hover:shadow-xl transition-shadow">
            <h3 className="text-xl font-semibold text-gray-800 mb-3">{course.name}</h3>
            <div className="flex items-center text-gray-600 mb-4">
              <Clock className="w-4 h-4 mr-2" />
              <span>{course.duration}</span>
            </div>
            <button
              onClick={() => setSelectedCourse(course)}
              className="w-full bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-700 transition-colors"
            >
              View Details
            </button>
          </div>
        ))}
      </div>

      {selectedCourse && (
        <CourseModal course={selectedCourse} onClose={() => setSelectedCourse(null)} />
      )}
    </section>
  );
};

export default CourseList;
