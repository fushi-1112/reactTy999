"use client";
import CourseForm from "./assets/Component/CourseForm";
import CourseList from "./assets/Component/CourseList";
import CourseDrop from "../src/assets/CourseDrop";
import useCourseStore from "./assets/Component/CounterStore";

export default function Home() {
  const calculateGPA = useCourseStore((state) => state.calculateGPA);
  const gpa = useCourseStore((state) => state.gpa);

  return (
    <main className="max-w-2xl mx-auto mt-10 space-y-6">
      <h1 className="text-2xl font-bold">ระบบถอนรายวิชา</h1>

      <CourseForm />
      <CourseList />
      <CourseDrop />

      <div className="mt-4 p-2 border rounded bg-gray-50">
        <button
          onClick={calculateGPA}
          className="bg-blue-500 text-white px-4 py-2 rounded"
        >
          คำนวณ GPA
        </button>
        <p className="mt-2">
          GPA รวม: <span className="font-bold">{gpa}</span>
        </p>
      </div>
    </main>
  );
}
