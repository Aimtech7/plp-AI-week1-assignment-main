import { CourseProgress } from '../types';

const STORAGE_KEY = 'course_progress';

export const getProgress = (): CourseProgress => {
  const stored = localStorage.getItem(STORAGE_KEY);
  return stored ? JSON.parse(stored) : {};
};

export const saveProgress = (progress: CourseProgress): void => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
};

export const markCourseComplete = (courseId: number): void => {
  const progress = getProgress();
  progress[courseId] = true;
  saveProgress(progress);
};

export const isCourseComplete = (courseId: number): boolean => {
  const progress = getProgress();
  return progress[courseId] || false;
};
