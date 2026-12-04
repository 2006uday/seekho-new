import type { Metadata } from "next";
import CoursesListClient from "@/components/CoursesListClient";

export const metadata: Metadata = {
  title: "Computer Courses in Basic Computer, MS Office, Tally, Web & Python",
  description:
    "Explore practical online and offline computer courses at Seekho Computer. Compare duration, syllabus, fees and batch timings.",
};

export default function CoursesPage() {
  return <CoursesListClient />;
}
