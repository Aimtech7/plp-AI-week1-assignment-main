export interface Lesson {
  id: number;
  title: string;
  duration: string;
}

export interface Course {
  id: number;
  title: string;
  description: string;
  lessons: Lesson[];
  thumbnail: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  category: string;
  instructor: string;
  rating: number;
  enrolledStudents: number;
}

export interface CourseProgress {
  [courseId: number]: boolean;
}

export interface Certificate {
  courseId: number;
  courseName: string;
  completedDate: string;
  studentName: string;
  instructor: string;
  level: string;
}
