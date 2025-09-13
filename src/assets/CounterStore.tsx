import { create } from "zustand";

export interface Course {
  id: number;
  code: string;
  nameTH: string;
  nameEN: string;
  credit: number;
  teacher: string;
  grade: string;
}

interface CourseState {
  courses: Course[];
  dropped: Course[];
  gpa: number;

  addCourse: (course: Omit<Course, "id">) => void;
  dropCourse: (id: number) => void;
  calculateGPA: () => void;
}

const gradeMap: Record<string, number> = {
  A: 4,
  B: 3,
  C: 2,
  D: 1,
  F: 0,
};

const useCourseStore = create<CourseState>((set) => ({
  courses: [],
  dropped: [],
  gpa: 0,

  addCourse: (course) =>
    set((state) => ({
      courses: [...state.courses, { id: Date.now(), ...course }],
    })),

  dropCourse: (id) =>
    set((state) => {
      const course = state.courses.find((c) => c.id === id);
      if (!course) return state;
      return {
        courses: state.courses.filter((c) => c.id !== id),
        dropped: [...state.dropped, course],
      };
    }),

  calculateGPA: () =>
    set((state) => {
      if (state.courses.length === 0) return { gpa: 0 };

      let totalCredits = 0;
      let totalPoints = 0;

      state.courses.forEach((course) => {
        if (course.grade in gradeMap) {
          totalCredits += course.credit;
          totalPoints += gradeMap[course.grade] * course.credit;
        }
      });

      const gpa =
        totalCredits > 0 ? parseFloat((totalPoints / totalCredits).toFixed(2)) : 0;

      return { gpa };
    }),
}));

export default useCourseStore;
