import type { CourseLesson, HskLevel } from '../types';
import { COURSE_LESSONS_1 } from './courseLessons_1';
import { COURSE_LESSONS_2 } from './courseLessons_2';
import { COURSE_LESSONS_3 } from './courseLessons_3';
import { COURSE_LESSONS_4 } from './courseLessons_4';
import { COURSE_LESSONS_56 } from './courseLessons_56';
import { COURSE_LESSONS_79 } from './courseLessons_79';

export {
  COURSE_LESSONS_1,
  COURSE_LESSONS_2,
  COURSE_LESSONS_3,
  COURSE_LESSONS_4,
  COURSE_LESSONS_56,
  COURSE_LESSONS_79,
};

export const COURSE_LESSONS: CourseLesson[] = [
  ...COURSE_LESSONS_1,
  ...COURSE_LESSONS_2,
  ...COURSE_LESSONS_3,
  ...COURSE_LESSONS_4,
  ...COURSE_LESSONS_56,
  ...COURSE_LESSONS_79,
];

export function getCourseLessonsByLevel(level: HskLevel): CourseLesson[] {
  return COURSE_LESSONS.filter((l) => l.level === level).sort(
    (a, b) => a.lessonNumber - b.lessonNumber,
  );
}

export function getCourseLessonById(id: string): CourseLesson | undefined {
  return COURSE_LESSONS.find((l) => l.id === id);
}
