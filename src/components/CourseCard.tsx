import { Course } from '../types';
import { CheckCircle, Star, Users } from 'lucide-react';

interface CourseCardProps {
  course: Course;
  isCompleted: boolean;
  onClick: () => void;
}

export const CourseCard = ({ course, isCompleted, onClick }: CourseCardProps) => {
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
    <div
      onClick={onClick}
      className="bg-white rounded-lg shadow-md p-6 cursor-pointer transition-all duration-300 hover:shadow-xl hover:-translate-y-1 relative"
    >
      {isCompleted && (
        <div className="absolute top-4 right-4 bg-green-100 text-green-700 p-2 rounded-full">
          <CheckCircle size={20} />
        </div>
      )}

      <div className="text-5xl mb-4">{course.thumbnail}</div>

      <div className="flex items-center gap-2 mb-3">
        <span className={`text-xs font-semibold px-2 py-1 rounded ${getLevelColor(course.level)}`}>
          {course.level}
        </span>
        <span className="text-xs text-gray-500">{course.category}</span>
      </div>

      <h3 className="text-xl font-bold text-gray-800 mb-2">{course.title}</h3>
      <p className="text-gray-600 text-sm leading-relaxed mb-4">{course.description}</p>

      <div className="flex items-center justify-between text-sm text-gray-600 mb-3">
        <div className="flex items-center gap-1">
          <Star size={16} className="fill-yellow-400 text-yellow-400" />
          <span className="font-semibold">{course.rating}</span>
        </div>
        <div className="flex items-center gap-1">
          <Users size={16} />
          <span>{course.enrolledStudents.toLocaleString()}</span>
        </div>
      </div>

      <div className="text-sm text-gray-500 border-t pt-3">
        <span className="font-medium">{course.lessons.length} lessons</span> • {course.instructor}
      </div>
    </div>
  );
};
