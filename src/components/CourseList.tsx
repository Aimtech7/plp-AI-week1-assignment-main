import { useState } from 'react';
import { Course } from '../types';
import { CourseCard } from './CourseCard';
import { Certificate } from './Certificate';
import { BookOpen, Search, Filter, Award, Trophy } from 'lucide-react';

interface CourseListProps {
  courses: Course[];
  completedCourses: Set<number>;
  onSelectCourse: (course: Course) => void;
}

export const CourseList = ({ courses, completedCourses, onSelectCourse }: CourseListProps) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedLevel, setSelectedLevel] = useState<string>('All');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [showCertificates, setShowCertificates] = useState(false);
  const [selectedCertCourse, setSelectedCertCourse] = useState<Course | null>(null);

  const categories = ['All', ...Array.from(new Set(courses.map(c => c.category)))];
  const levels = ['All', 'Beginner', 'Intermediate', 'Advanced'];

  const filteredCourses = courses.filter(course => {
    const matchesSearch = course.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          course.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesLevel = selectedLevel === 'All' || course.level === selectedLevel;
    const matchesCategory = selectedCategory === 'All' || course.category === selectedCategory;
    return matchesSearch && matchesLevel && matchesCategory;
  });

  const completedCount = courses.filter(c => completedCourses.has(c.id)).length;
  const progressPercentage = Math.round((completedCount / courses.length) * 100);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50 py-12 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-3 mb-4">
            <BookOpen size={40} className="text-blue-600" />
            <h1 className="text-4xl font-bold text-gray-800">E-Learning Platform</h1>
          </div>
          <p className="text-gray-600 text-lg mb-6">
            Expand your skills with expert-led courses
          </p>

          <div className="max-w-2xl mx-auto space-y-4">
            <div className="bg-white rounded-lg shadow-md p-4">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <Award className="text-blue-600" size={24} />
                  <span className="font-semibold text-gray-800">Your Progress</span>
                </div>
                <span className="text-2xl font-bold text-blue-600">{progressPercentage}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                <div
                  className="bg-gradient-to-r from-blue-600 to-indigo-600 h-full transition-all duration-500"
                  style={{ width: `${progressPercentage}%` }}
                />
              </div>
              <p className="text-sm text-gray-600 mt-2">
                {completedCount} of {courses.length} courses completed
              </p>
            </div>

            {completedCount > 0 && (
              <button
                onClick={() => setShowCertificates(!showCertificates)}
                className="w-full bg-gradient-to-r from-green-600 to-emerald-600 text-white rounded-lg shadow-md p-4 hover:from-green-700 hover:to-emerald-700 transition-all duration-300 flex items-center justify-center gap-2 font-semibold"
              >
                <Trophy size={24} />
                View My Certificates ({completedCount})
              </button>
            )}
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
              <input
                type="text"
                placeholder="Search courses..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div className="flex gap-4">
              <div className="relative">
                <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                <select
                  value={selectedLevel}
                  onChange={(e) => setSelectedLevel(e.target.value)}
                  className="pl-10 pr-8 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 appearance-none bg-white cursor-pointer"
                >
                  {levels.map(level => (
                    <option key={level} value={level}>{level}</option>
                  ))}
                </select>
              </div>

              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 appearance-none bg-white cursor-pointer"
              >
                {categories.map(category => (
                  <option key={category} value={category}>{category}</option>
                ))}
              </select>
            </div>
          </div>

          {filteredCourses.length === 0 && (
            <p className="text-center text-gray-500 mt-4">No courses found matching your criteria.</p>
          )}
        </div>

        {showCertificates ? (
          <div>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-800">My Certificates</h2>
              <button
                onClick={() => setShowCertificates(false)}
                className="text-blue-600 hover:text-blue-700 font-medium"
              >
                Back to Courses
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {courses.filter(c => completedCourses.has(c.id)).map((course) => (
                <div
                  key={course.id}
                  className="bg-white rounded-lg shadow-md p-6 cursor-pointer transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
                  onClick={() => setSelectedCertCourse(course)}
                >
                  <div className="flex items-center justify-center mb-4">
                    <div className="p-4 bg-gradient-to-br from-green-100 to-emerald-100 rounded-full">
                      <Trophy size={48} className="text-green-600" />
                    </div>
                  </div>
                  <h3 className="text-lg font-bold text-gray-800 text-center mb-2">{course.title}</h3>
                  <p className="text-sm text-gray-600 text-center mb-4">{course.instructor}</p>
                  <button className="w-full py-2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg font-medium hover:from-blue-700 hover:to-indigo-700 transition-all">
                    View Certificate
                  </button>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredCourses.map((course) => (
              <CourseCard
                key={course.id}
                course={course}
                isCompleted={completedCourses.has(course.id)}
                onClick={() => onSelectCourse(course)}
              />
            ))}
          </div>
        )}
      </div>

      {selectedCertCourse && (
        <Certificate
          course={selectedCertCourse}
          onClose={() => setSelectedCertCourse(null)}
        />
      )}
    </div>
  );
};
