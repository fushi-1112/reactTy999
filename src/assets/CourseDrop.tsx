"use client";
import useCourseStore from "../assets/CounterStore";

export default function CourseDrop() {
  const dropped = useCourseStore((state) => state.dropped);

  return (
    <div className="mt-6">
      <h2 className="font-bold text-lg mb-2">รายวิชาที่ถอนแล้ว</h2>
      {dropped.length === 0 ? (
        <p className="text-gray-500">ยังไม่มีวิชาที่ถอน</p>
      ) : (
        <ul className="space-y-1">
          {dropped.map((c) => (
            <li key={c.id} className="border p-2 rounded bg-red-50">
              {c.code} - {c.nameTH} ({c.credit} หน่วยกิต)
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
