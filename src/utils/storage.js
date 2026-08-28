import { courses } from '../data/coursesData';

const ENROLLED_KEY = 'edulearn_enrolled_courses';

/**
 * Get raw enrolled data from localStorage
 */
export const getRawEnrolled = () => {
  try {
    const data = localStorage.getItem(ENROLLED_KEY);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error("Failed to parse enrolled courses from localStorage", error);
    return [];
  }
};

/**
 * Save raw enrolled array to localStorage
 */
export const saveRawEnrolled = (enrolledList) => {
  try {
    localStorage.setItem(ENROLLED_KEY, JSON.stringify(enrolledList));
    // Dispatch event so other components or tabs can listen if needed
    window.dispatchEvent(new Event('storage'));
  } catch (error) {
    console.error("Failed to save enrolled courses to localStorage", error);
  }
};

/**
 * Get full enrolled course details with current progress
 */
export const getEnrolledCourses = () => {
  const raw = getRawEnrolled();
  return raw
    .map(item => {
      const course = courses.find(c => c.id === item.courseId);
      if (!course) return null;
      return {
        ...course,
        progress: item.progress ?? 0,
        enrolledAt: item.enrolledAt || new Date().toISOString()
      };
    })
    .filter(Boolean);
};

/**
 * Check if a course is enrolled by ID
 */
export const isCourseEnrolled = (courseId) => {
  const raw = getRawEnrolled();
  return raw.some(item => Number(item.courseId) === Number(courseId));
};

/**
 * Enroll in a course
 */
export const enrollCourse = (courseId) => {
  const raw = getRawEnrolled();
  const numericId = Number(courseId);
  if (!raw.some(item => Number(item.courseId) === numericId)) {
    const updated = [
      ...raw,
      {
        courseId: numericId,
        progress: 0,
        enrolledAt: new Date().toISOString()
      }
    ];
    saveRawEnrolled(updated);
    return true;
  }
  return false;
};

/**
 * Unenroll / Remove course
 */
export const unenrollCourse = (courseId) => {
  const raw = getRawEnrolled();
  const numericId = Number(courseId);
  const updated = raw.filter(item => Number(item.courseId) !== numericId);
  saveRawEnrolled(updated);
};

/**
 * Update progress percentage (0, 25, 50, 75, 100)
 */
export const updateProgress = (courseId, progress) => {
  const raw = getRawEnrolled();
  const numericId = Number(courseId);
  const updated = raw.map(item => {
    if (Number(item.courseId) === numericId) {
      return { ...item, progress: Number(progress) };
    }
    return item;
  });
  saveRawEnrolled(updated);
};
