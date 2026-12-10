import data from '../content/courses.json';

export const courses = data.courses;
export const coursePath = (course) => `/courses/${course.id}`;
