import { useState, useEffect } from 'react';
import { Course } from './types';
import { courses } from './data/courses';
import { getProgress, markCourseComplete } from './utils/storage';
import { CourseList } from './components/CourseList';
import { CourseDetail } from './components/CourseDetail';

function App() {
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);
  const [completedCourses, setCompletedCourses] = useState<Set<number>>(new Set());

  useEffect(() => {
    const progress = getProgress();
    const completed = new Set(
      Object.entries(progress)
        .filter(([, isComplete]) => isComplete)
        .map(([id]) => Number(id))
    );
    setCompletedCourses(completed);
  }, []);

  const handleSelectCourse = (course: Course) => {
    setSelectedCourse(course);
  };

  const handleBack = () => {
    setSelectedCourse(null);
  };

  const handleComplete = () => {
    if (selectedCourse) {
      markCourseComplete(selectedCourse.id);
      setCompletedCourses((prev) => new Set(prev).add(selectedCourse.id));
    }
  };

  if (selectedCourse) {
    return (
      <CourseDetail
        course={selectedCourse}
        isCompleted={completedCourses.has(selectedCourse.id)}
        onBack={handleBack}
        onComplete={handleComplete}
      />
    );
  }

  return (
    <CourseList
      courses={courses}
      completedCourses={completedCourses}
      onSelectCourse={handleSelectCourse}
    />
  );
}

export default App;
