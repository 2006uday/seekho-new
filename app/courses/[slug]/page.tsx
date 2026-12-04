import type { Metadata } from "next";
import { notFound } from "next/navigation";
import coursesData from "@/lib/courses-data.json";
import CourseDetailClient from "@/components/CourseDetailClient";

type CourseSlug = keyof typeof coursesData;

export function generateStaticParams() {
  return Object.keys(coursesData).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const course = coursesData[slug as CourseSlug];
  if (!course) return {};
  return {
    title: course.title,
    description: course.description,
  };
}

export default async function CourseDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const course = coursesData[slug as CourseSlug];
  if (!course) {
    notFound();
  }

  return (
    <CourseDetailClient
      courseLabel={course.courseLabel}
      mainHtml={course.mainHtml}
    />
  );
}
