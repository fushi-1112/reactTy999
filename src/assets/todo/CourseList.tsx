"use client";
// Update the import path to the correct location of your store file
import useCourseStore from "../CounterStore";
import DropButton from "./DropButton";

export default function CourseList() {
  const courses = useCourseStore((state) => state.courses);

  return (
    <div className="mt-4">
      <h2 className="font-bold text-lg mb-2">รายวิชาที่ลงทะเบียน</h2>
      {courses.length === 0 ? (
        <p className="text-gray-500">ยังไม่มีรายวิชา</p>
      ) : (
        <ul className="space-y-2">
          {courses.map((c) => (
            <li key={c.id} className="flex justify-between items-center border p-2 rounded">
              <span>
                {c.code} - {c.nameTH} ({c.credit} หน่วยกิต) - เกรด {c.grade}
              </span>
              <DropButton id={c.id} />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
