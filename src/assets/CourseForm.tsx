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
      <input name="nameTH" value={form.nameTH} onChange={handleChange} placeholder="ชื่อวิชา(TH)" className="border p-1 w-full" />
      <input name="nameEN" value={form.nameEN} onChange={handleChange} placeholder="ชื่อวิชา(EN)" className="border p-1 w-full" />
      <input name="credit" type="number" value={form.credit} onChange={handleChange} placeholder="หน่วยกิต" className="border p-1 w-full" />
      <input name="teacher" value={form.teacher} onChange={handleChange} placeholder="อาจารย์ผู้สอน" className="border p-1 w-full" />
      <select
        name="grade"
        value={form.grade}
        onChange={(e) => setForm({ ...form, grade: e.target.value })}
        className="border p-1 w-full"
      >
        <option value="">เลือกเกรด</option>
        <option value="A">A</option>
        <option value="B+">B+</option>
        <option value="B">B</option>
        <option value="C+">C+</option>
        <option value="C">C</option>
        <option value="D+">D+</option>
        <option value="D">D</option>
        <option value="F">F</option>
      </select>
<button type="submit" className="bg-green-500 text-white px-4 py-2 rounded">เพิ่มรายวิชา</button>
    </form>
  );
}
