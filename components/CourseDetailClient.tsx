"use client";

import { useEffect, useRef } from "react";
import { SITE } from "@/lib/site";
import ConsultationBar from "@/components/ConsultationBar";

interface CourseDetailClientProps {
  courseLabel: string;
  mainHtml: string;
}

export default function CourseDetailClient({
  courseLabel,
  mainHtml,
}: CourseDetailClientProps) {
  const mainRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = mainRef.current;
    if (!root) return;

    const nm = root.querySelector<HTMLInputElement>("#fName");
    const ph = root.querySelector<HTMLInputElement>("#fPhone");
    const sel = root.querySelector<HTMLSelectElement>("#fCourse");
    const batch = root.querySelector<HTMLSelectElement>("#fBatch");
    const wa = root.querySelector<HTMLAnchorElement>("#wa");
    const form = root.querySelector<HTMLFormElement>("#enq");

    const upd = () => {
      if (!nm || !ph || !sel || !batch || !wa) return;
      const msg = `Hello, I am ${nm.value || "[name]"}. I am interested in the ${sel.value} course (${batch.value} batch). My phone number is ${ph.value || "[number]"}. Please contact me.`;
      wa.href = `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(msg)}`;
    };

    if (nm && ph && sel && batch && wa) {
      [nm, ph, sel, batch].forEach((el) => {
        el.addEventListener("input", upd);
        el.addEventListener("change", upd);
      });
      upd();
    }

    const onSubmit = (e: Event) => e.preventDefault();
    form?.addEventListener("submit", onSubmit);

    return () => {
      if (nm && ph && sel && batch) {
        [nm, ph, sel, batch].forEach((el) => {
          el.removeEventListener("input", upd);
          el.removeEventListener("change", upd);
        });
      }
      form?.removeEventListener("submit", onSubmit);
    };
  }, [mainHtml]);

  return (
    <>
      <main
        id="main"
        ref={mainRef}
        dangerouslySetInnerHTML={{ __html: mainHtml }}
      />
      <ConsultationBar defaultCourse={courseLabel} />
    </>
  );
}
