import { useState } from 'react';
import { Course } from '../types';
import { ArrowLeft, CheckCircle, Clock, Star, Users, Award } from 'lucide-react';
import { Certificate } from './Certificate';

interface CourseDetailProps {
  course: Course;
  isCompleted: boolean;
  onBack: () => void;
  onComplete: () => void;
}

export const CourseDetail = ({ course, isCompleted, onBack, onComplete }: CourseDetailProps) => {
  const [showCertificate, setShowCertificate] = useState(false);
  const [justCompleted, setJustCompleted] = useState(false);

  const totalDuration = course.lessons.reduce((acc, lesson) => {
    const minutes = parseInt(lesson.duration);
    return acc + minutes;
  }, 0);

  const hours = Math.floor(totalDuration / 60);
  const minutes = totalDuration % 60;

  const getLevelColor = (level: string) => {
    switch (level) {
      case 'Beginner':
        return 'bg-green-100 text-green-700';
      case 'Intermediate':
        return 'bg-orange-100 text-orange-700';
      case 'Advanced':
        return 'bg-red-100 text-red-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50 py-12 px-4">
      <div className="max-w-5xl mx-auto">
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-blue-600 hover:text-blue-700 mb-8 transition-colors font-medium"
        >
          <ArrowLeft size={20} />
          <span>Back to Courses</span>
        </button>

        <div className="bg-white rounded-lg shadow-lg overflow-hidden">
          <div className="bg-gradient-to-r from-blue-600 to-indigo-600 p-8 text-white">
            <div className="flex items-start justify-between mb-4">
              <div className="text-6xl">{course.thumbnail}</div>
              {isCompleted && (
                <div className="flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full">
                  <CheckCircle size={20} />
                  <span className="font-medium">Completed</span>
                </div>
              )}
            </div>

            <div className="flex items-center gap-2 mb-4">
              <span className={`text-sm font-semibold px-3 py-1 rounded ${getLevelColor(course.level)} bg-opacity-90`}>
                {course.level}
              </span>
              <span className="text-sm bg-white/20 px-3 py-1 rounded">{course.category}</span>
            </div>

            <h1 className="text-3xl font-bold mb-3">{course.title}</h1>
            <p className="text-blue-100 text-lg mb-6">{course.description}</p>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
              <div className="flex items-center gap-2">
                <Star className="fill-yellow-400 text-yellow-400" size={18} />
                <div>
                  <div className="font-bold">{course.rating}</div>
                  <div className="text-blue-200 text-xs">Rating</div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Users size={18} />
                <div>
                  <div className="font-bold">{course.enrolledStudents.toLocaleString()}</div>
                  <div className="text-blue-200 text-xs">Students</div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Clock size={18} />
                <div>
                  <div className="font-bold">{hours}h {minutes}m</div>
                  <div className="text-blue-200 text-xs">Duration</div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Award size={18} />
                <div>
                  <div className="font-bold">{course.lessons.length}</div>
                  <div className="text-blue-200 text-xs">Lessons</div>
                </div>
              </div>
            </div>
          </div>

          <div className="p-8">
            <div className="mb-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-2">Instructor</h3>
              <p className="text-gray-600">{course.instructor}</p>
            </div>

            <h2 className="text-2xl font-bold text-gray-800 mb-6">Course Content</h2>

            <div className="space-y-3 mb-8">
              {course.lessons.map((lesson, index) => (
                <div
                  key={lesson.id}
                  className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors border border-gray-200"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-600 to-indigo-600 text-white flex items-center justify-center font-bold flex-shrink-0">
                      {index + 1}
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-800">{lesson.title}</h3>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 text-gray-500 text-sm">
                    <Clock size={16} />
                    <span>{lesson.duration}</span>
                  </div>
                </div>
              ))}
            </div>

            <div className="space-y-4">
              <button
                onClick={() => {
                  onComplete();
                  setJustCompleted(true);
                  setTimeout(() => setShowCertificate(true), 500);
                }}
                disabled={isCompleted}
                className={`w-full py-4 rounded-lg font-semibold text-lg transition-all duration-300 ${
                  isCompleted
                    ? 'bg-gray-200 text-gray-500 cursor-not-allowed'
                    : 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white hover:from-blue-700 hover:to-indigo-700 hover:shadow-lg transform hover:-translate-y-0.5'
                }`}
              >
                {isCompleted ? 'Course Completed!' : 'Mark as Completed'}
              </button>

              {isCompleted && (
                <button
                  onClick={() => setShowCertificate(true)}
                  className="w-full py-4 rounded-lg font-semibold text-lg bg-gradient-to-r from-green-600 to-emerald-600 text-white hover:from-green-700 hover:to-emerald-700 transition-all duration-300 hover:shadow-lg transform hover:-translate-y-0.5 flex items-center justify-center gap-2"
                >
                  <Award size={20} />
                  View Certificate
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {showCertificate && (
        <Certificate course={course} onClose={() => setShowCertificate(false)} />
      )}

      {justCompleted && !showCertificate && (
        <div className="fixed inset-0 flex items-center justify-center pointer-events-none z-50">
          <div className="bg-white rounded-full p-8 shadow-2xl animate-bounce">
            <CheckCircle size={80} className="text-green-500" />
          </div>
        </div>
      )}
    </div>
  );
};
