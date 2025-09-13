"use client";
import { useState } from "react";
import useCourseStore from "../assets/CounterStore";

export default function CourseForm() {
  const addCourse = useCourseStore((state) => state.addCourse);

  const [form, setForm] = useState({
    code: "",
    nameTH: "",
    nameEN: "",
    credit: 0,
    teacher: "",
    grade: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.code || !form.nameTH) return;
    addCourse({ ...form, credit: Number(form.credit) });
    setForm({
      code: "",
      nameTH: "",
      nameEN: "",
      credit: 0,
      teacher: "",
      grade: "",
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-2 border p-4 rounded">
      <input name="code" value={form.code} onChange={handleChange} placeholder="รหัสวิชา" className="border p-1 w-full" />
      <input name="nameTH" value={form.nameTH} onChange={handleChange} placeholder="ชื่อวิชา" className="border p-1 w-full" />
      <input name="credit" type="number" value={form.credit} onChange={handleChange} placeholder="หน่วยกิต" className="border p-1 w-full" />
      <input name="teacher" value={form.teacher} onChange={handleChange} placeholder="อาจารย์ผู้สอน" className="border p-1 w-full" />
      <input name="grade" value={form.grade} onChange={handleChange} placeholder="เกรด (A-F)" className="border p-1 w-full" />
      <button type="submit" className="bg-green-500 text-white px-4 py-2 rounded">เพิ่มรายวิชา</button>
    </form>
  );
}
