"use client";

import { useEffect, useRef, useState } from "react";
import { COURSE_OPTIONS, SITE } from "@/lib/site";

interface ConsultationBarProps {
  defaultCourse?: string;
}

export default function ConsultationBar({ defaultCourse = "" }: ConsultationBarProps) {
  const [visible, setVisible] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [course, setCourse] = useState(defaultCourse);
  const shownOnceRef = useRef(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const nameInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setCourse(defaultCourse);
  }, [defaultCourse]);

  useEffect(() => {
    if (visible) {
      document.body.classList.add("bcon-open");
    } else {
      document.body.classList.remove("bcon-open");
    }
    return () => {
      document.body.classList.remove("bcon-open");
    };
  }, [visible]);

  const showBanner = () => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    setVisible(true);
  };

  const hideBanner = () => {
    setVisible(false);
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => {
      setVisible(true);
    }, 10000);
  };

  useEffect(() => {
    const onScroll = () => {
      if (shownOnceRef.current) return;
      if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 200
      ) {
        shownOnceRef.current = true;
        showBanner();
      }
    };

    const onOpenEvent = () => {
      shownOnceRef.current = true;
      showBanner();
      setTimeout(() => nameInputRef.current?.focus(), 50);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("open-consultation", onOpenEvent);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("open-consultation", onOpenEvent);
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
    setName("");
    setPhone("");
    setCourse(defaultCourse);
  };

  return (
    <>
      <aside
        id="bcon"
        className={`bcon${visible ? " show" : ""}`}
        aria-labelledby="bcon-h"
        aria-hidden={!visible}
      >
        <div className="bcon-in">
          <div className="bcon-txt">
            <h2 id="bcon-h">Ready to start? Book a free consultation</h2>
            <p>
              {submitted
                ? "Thank you! Our advisor will call you back shortly."
                : "Share your name and number. Our advisor calls you back."}
            </p>
          </div>
          <form id="bform" className="bform" onSubmit={handleSubmit}>
            <label className="sr" htmlFor="bName">
              Your name
            </label>
            <input
              ref={nameInputRef}
              id="bName"
              placeholder="Your name"
              autoComplete="name"
              required
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                if (submitted) setSubmitted(false);
              }}
            />
            <label className="sr" htmlFor="bPhone">
              Phone number
            </label>
            <input
              id="bPhone"
              placeholder="Phone number"
              inputMode="tel"
              autoComplete="tel"
              required
              value={phone}
              onChange={(e) => {
                setPhone(e.target.value);
                if (submitted) setSubmitted(false);
              }}
            />
            <label className="sr" htmlFor="bCourse">
              Course
            </label>
            <select
              id="bCourse"
              required
              value={course}
              onChange={(e) => setCourse(e.target.value)}
            >
              <option value="">Select course</option>
              {COURSE_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
            <button type="submit" className="btn btn-red" id="bsub">
              Submit
            </button>
          </form>
          <button
            type="button"
            id="btoggle"
            className="btoggle"
            aria-label="Hide consultation panel"
            onClick={hideBanner}
          >
            Hide
          </button>
        </div>
      </aside>

      <a
        className="wa-fab"
        href={`https://wa.me/${SITE.whatsapp}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Talk to us directly on WhatsApp"
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.49 0 .14 5.35.14 11.92c0 2.1.55 4.15 1.6 5.96L0 24l6.29-1.65a11.88 11.88 0 0 0 5.77 1.47h.01c6.57 0 11.92-5.35 11.92-11.92 0-3.18-1.24-6.17-3.47-8.42zm-8.46 18.33h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.73.98.99-3.64-.24-.37a9.86 9.86 0 0 1-1.52-5.27c0-5.45 4.44-9.89 9.9-9.89 2.64 0 5.13 1.03 7 2.9a9.83 9.83 0 0 1 2.9 7c0 5.45-4.44 9.88-9.9 9.88zm5.43-7.41c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.95 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.22 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35z" />
        </svg>
        <span>WhatsApp</span>
      </a>
    </>
  );
}
