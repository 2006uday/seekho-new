"use client";

import { useState } from "react";
import Link from "next/link";
import ConsultationBar from "@/components/ConsultationBar";

const COURSE_CARDS = [
  {
    slug: "basic-computer",
    href: "/courses/ms-office",
    title: "Basic Computer",
    searchName: "basic computer",
    tags: ["beginner", "online", "offline"],
    img: "/images/course-basic.svg",
    alt: "Basic Computer course for complete beginners",
    objectPosition: "center",
    description:
      "Start here if you are new to computers. Learn to use a computer with confidence in everyday life and at work.",
    duration: "3 months",
    isDurationPh: false,
    mode: "Online and offline",
    prereq: "None. Just bring curiosity.",
  },
  {
    slug: "ms-office",
    href: "/courses/ms-office",
    title: "MS Office",
    searchName: "ms office",
    tags: ["beginner", "online", "offline"],
    img: "/images/office-excel.jpg",
    alt: "Student practising Excel spreadsheets",
    objectPosition: "center 40%",
    description:
      "The most-used office skills in one course. Create documents, work with data and present ideas clearly.",
    duration: "[X] months",
    isDurationPh: true,
    mode: "Online and offline",
    prereq: "Basic computer skills. Or complete the Basic Computer course first.",
  },
  {
    slug: "tally-gst",
    href: "/courses/tally-gst",
    title: "Tally with GST",
    searchName: "tally with gst",
    tags: ["job", "online", "offline"],
    img: "/images/tally-accounts.jpg",
    alt: "Learner recording accounts with a calculator",
    objectPosition: "center 30%",
    description:
      "Learn accounting the practical way and get ready for accounts and billing jobs in shops and offices.",
    duration: "[X] months",
    isDurationPh: true,
    mode: "Online and offline",
    prereq: "Basic computer skills. No accounting knowledge is needed.",
  },
  {
    slug: "web-development",
    href: "/courses/web-development",
    title: "Web Development",
    searchName: "web development",
    tags: ["job", "online", "offline"],
    img: "/images/web-coding.jpg",
    alt: "Student writing website code on a laptop",
    objectPosition: "center 45%",
    description:
      "Learn how websites are built and create your own, from a simple page to a full responsive site.",
    duration: "[X] months",
    isDurationPh: true,
    mode: "Online and offline",
    prereq: "Basic computer skills and a laptop for practice.",
  },
  {
    slug: "python-programming",
    href: "/courses/python-programming",
    title: "Python Programming",
    searchName: "python programming",
    tags: ["beginner", "job", "online", "offline"],
    img: "/images/course-python.svg",
    alt: "Python code shown on a screen",
    objectPosition: "center",
    description:
      "A friendly start to coding. Learn to think like a programmer and solve real problems with Python.",
    duration: "[X] months",
    isDurationPh: true,
    mode: "Online and offline",
    prereq: "Basic computer skills. No coding experience is needed.",
  },
];

const FILTERS = [
  { tag: "beginner", label: "Beginner" },
  { tag: "job", label: "Job-focused" },
  { tag: "online", label: "Online" },
  { tag: "offline", label: "Offline" },
];

const FAQS = [
  {
    q: "What are the fees?",
    a: "Fees depend on the course and batch. A course advisor tells you the exact fee before you enroll, and there are no hidden charges. Installment plans and scholarships for eligible students are also available.",
  },
  {
    q: "Do I need any computer knowledge to join?",
    a: "No. Our beginner courses start from the basics. If you already know some skills, we help you join at the right level after a short counseling call.",
  },
  {
    q: "Can I try a class before I enroll?",
    a: "Yes. Book a free demo class to meet the instructor and see how we teach. There is no commitment and no fee for the demo.",
  },
  {
    q: "Are classes online or offline?",
    a: "Both. You can attend live online classes from home or come to the institute. Every online class is recorded, so you can review lessons anytime.",
  },
  {
    q: "What are the batch timings?",
    a: "We run morning, evening and weekend batches. Your advisor helps you choose the batch that fits your schedule, and the exact start dates are shared on the counseling call.",
  },
  {
    q: "Will I get a certificate?",
    a: "Yes. When you finish the course and pass the practical exam, you receive a certificate. It shows the course name, duration and grade, and you can add it to your resume and LinkedIn profile.",
  },
];

export default function CoursesListClient() {
  const [query, setQuery] = useState("");
  const [activeTag, setActiveTag] = useState("");

  const qNorm = query.trim().toLowerCase();
  const visibleCards = COURSE_CARDS.filter((c) => {
    const matchesText =
      !qNorm ||
      c.searchName.includes(qNorm) ||
      c.description.toLowerCase().includes(qNorm);
    const matchesTag = !activeTag || c.tags.includes(activeTag);
    return matchesText && matchesTag;
  });

  return (
    <>
      <main id="main">
        <section className="hero">
          <div className="wrap hero-grid">
            <div>
              <nav className="crumbs" aria-label="Breadcrumb">
                <ol>
                  <li>
                    <Link href="/">Home</Link>
                  </li>
                  <li aria-current="page">Courses</li>
                </ol>
              </nav>
              <p className="eyebrow">All courses</p>
              <h1>Computer Courses for Beginners and Working Professionals</h1>
              <p className="intro">
                Choose from 5 practical courses in Basic Computer, MS Office, Tally with GST, Web
                Development and Python. Learn online or offline, see the full syllabus and fee for
                each course, then enroll after a free counseling call. Last updated 30 November
                2026.
              </p>
              <form className="search" role="search" onSubmit={(e) => e.preventDefault()}>
                <label htmlFor="q">Search courses</label>
                <input
                  id="q"
                  type="search"
                  placeholder="Search, for example: Tally, Excel, Python"
                  autoComplete="off"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                />
              </form>
            </div>
            <div className="hero-art">
              <img
                src="/images/courses-hero.svg"
                alt="Seekho Computer courses: Basic Computer, MS Office, Tally with GST, Web Development, and Python"
                width={700}
                height={470}
              />
            </div>
          </div>
        </section>

        <section className="band doodle" id="courses-list" aria-labelledby="list-h">
          <div className="wrap">
            <h2 id="list-h">Browse all courses</h2>
            <div className="chips" role="group" aria-label="Filter courses">
              {FILTERS.map((f) => {
                const pressed = activeTag === f.tag;
                return (
                  <button
                    key={f.tag}
                    type="button"
                    className="chip"
                    data-tag={f.tag}
                    aria-pressed={pressed}
                    onClick={() => setActiveTag(pressed ? "" : f.tag)}
                  >
                    {f.label}
                  </button>
                );
              })}
            </div>

            {visibleCards.length === 0 ? (
              <p className="none" id="none">
                No course matches your search. Try another word or ask an advisor.
              </p>
            ) : null}

            <div className="cards">
              {visibleCards.map((c) => (
                <article
                  className="card"
                  key={c.slug}
                  data-name={c.searchName}
                  data-tags={c.tags.join(" ")}
                >
                  <img
                    src={c.img}
                    alt={c.alt}
                    width={800}
                    height={560}
                    loading="lazy"
                    style={{ objectPosition: c.objectPosition }}
                  />
                  <div className="body">
                    <h3>{c.title}</h3>
                    <p>{c.description}</p>
                    <ul className="facts">
                      <li>
                        <strong>Duration:</strong>{" "}
                        {c.isDurationPh ? <span className="ph">{c.duration}</span> : c.duration}
                      </li>
                      <li>
                        <strong>Mode:</strong> {c.mode}
                      </li>
                      <li>
                        <strong>Starting fee:</strong> <span className="ph">[fee]</span>
                      </li>
                    </ul>
                    <details className="qf">
                      <summary>Quick facts</summary>
                      <ul className="ticks small">
                        <li>
                          <strong>Prerequisites:</strong> {c.prereq}
                        </li>
                        <li>
                          <strong>Hours:</strong> <span className="ph">[X] hours of classes</span>
                        </li>
                        <li>
                          <strong>Batches:</strong> Morning, evening or weekend
                        </li>
                      </ul>
                    </details>
                    <Link className="btn btn-dark" href={c.href}>
                      View details<span className="sr"> about {c.title}</span>
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="band alt" id="faq-list" aria-labelledby="faq-h-list">
          <div className="wrap">
            <h2 id="faq-h-list">Common questions about our courses</h2>
            <p className="lead">
              Answers about fees, eligibility, certificates, classes and batch timings.
            </p>
            {FAQS.map((item) => (
              <div className="qa" key={item.q}>
                <h4>{item.q}</h4>
                <p>{item.a}</p>
              </div>
            ))}
          </div>
        </section>
      </main>
      <ConsultationBar />
    </>
  );
}
