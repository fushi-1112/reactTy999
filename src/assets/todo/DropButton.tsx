"use client";
// Update the import path to the correct location of CounterStore
import useCourseStore from "../CounterStore";

interface DropButtonProps {
  id: number;
}

export default function DropButton({ id }: DropButtonProps) {
  const dropCourse = useCourseStore((state) => state.dropCourse);

  return (
    <button
      onClick={() => dropCourse(id)}
      className="text-red-500 hover:text-red-700"
    >
      ถอน
    </button>
  );
}
