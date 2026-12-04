"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AVATARS, COURSE_OPTIONS, SITE, STATS, TESTIMONIALS } from "@/lib/site";
import ConsultationBar from "@/components/ConsultationBar";

export default function HomePageClient() {
  const [fName, setFName] = useState("");
  const [fPhone, setFPhone] = useState("");
  const [fCourse, setFCourse] = useState(COURSE_OPTIONS[0]);
  const [fBatch, setFBatch] = useState("Morning");
  const scrollerRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);
  const [counts, setCounts] = useState<number[]>(STATS.map((s) => s.n));

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || !("IntersectionObserver" in window)) return;

    const st = statsRef.current;
    if (st) {
      const ioStats = new IntersectionObserver(
        (entries) => {
          if (entries[0].isIntersecting) {
            const t0 = performance.now();
            const dur = 1400;
            const tick = (t: number) => {
              const p = Math.min((t - t0) / dur, 1);
              const eased = 1 - Math.pow(1 - p, 3);
              setCounts(STATS.map((s) => Math.round(s.n * eased)));
              if (p < 1) requestAnimationFrame(tick);
            };
            requestAnimationFrame(tick);
            ioStats.disconnect();
          }
        },
        { threshold: 0.4 }
      );
      ioStats.observe(st);
    }

    const sel =
      ".head,.course,.why-item,.step,.batch,.fee,.person,.post,.who,.faq details,.stat,.quote,.checks li,.vs div,.approach div,.three div,.pic,.included,.certimgs,.tip";
    const els = Array.from(document.querySelectorAll(sel));
    const ioReveal = new IntersectionObserver(
      (es) => {
        es.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            ioReveal.unobserve(e.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
    );
    els.forEach((el, i) => {
      el.classList.add("reveal");
      (el as HTMLElement).style.transitionDelay = (i % 4) * 90 + "ms";
      ioReveal.observe(el);
    });

    return () => {
      ioReveal.disconnect();
    };
  }, []);

  const scrollTestimonials = (dir: number) => {
    const sc = scrollerRef.current;
    if (!sc) return;
    sc.scrollBy({
      left: dir * Math.min(400, sc.clientWidth * 0.9),
      behavior: "smooth",
    });
  };

  const waMsg = `Hello, I am ${fName || "[name]"}. I am interested in the ${fCourse} course (${fBatch} batch). My phone number is ${fPhone || "[number]"}. Please contact me.`;
  const waHref = `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(waMsg)}`;

  return (
    <>
      <main id="main">
{/* HERO with background video */}
    <section className="hero vbg study">

      <div className="wrap">
        <div>
          <h1>Learn Computer Skills That <em>Get You Hired</em></h1>
          <p className="sub">Live online and offline courses in web development, Python, Tally, MS Office, and more, taught
            by experienced instructors.</p>
          <div className="actions">
            <a className="btn btn-red" href="#demo">Book a Free Demo Class</a>
            <Link className="btn btn-line" href="/courses">See All Courses</Link>
          </div>
          <div className="pills"><span>Beginner friendly</span><span>Live online &amp; offline classes</span><span>Practical
              projects</span><span>Certificate on completion</span></div>
        </div>
        <div className="hero-photo">
          <div className="frame"><img src="/images/founder.jpg" alt="Founder of Seekho Computer" width="700" height="700" />
          </div>
          <div className="tag">Founder &amp; Director<small>Seekho Computer</small></div>
        </div>
      </div>
    </section>

    {/* STATS */}
    <section className="stats" aria-label="Our numbers">
      <div className="wrap">
        <div className="grid" id="stats" ref={statsRef}>
          {STATS.map((s, idx) => (
            <div className="stat" key={s.label}>
              <b>
                <em style={{ fontStyle: "normal" }}>{counts[idx].toLocaleString("en-IN")}</em>
                <span>{s.suffix}</span>
              </b>
              <strong>{s.label}</strong>
              <small>{s.sub}</small>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* INTRO */}
    <section id="about">
      <div className="wrap">
        <div className="two">
          <div>
            <span className="eyebrow">About Us</span>
            <h2>Computer Training Institute for Beginners and Working Professionals</h2>
            <p className="lead">Whether you're starting from zero or upgrading your skills, we offer practical courses with
              hands-on projects and clear career outcomes.</p>
            <p className="lead">We started with a simple idea: computer skills should be easy to learn, whatever your age,
              background or language. Our classes are friendly, our batches are small, and our instructors explain
              things step by step until you are confident.</p>
            <ul className="dots blue">
              <li>Courses planned around skills that employers ask for</li>
              <li>Hands-on practice in every single class</li>
              <li>Online and offline options, so you can learn your way</li>
            </ul>
          </div>
          <div className="pic"><img className="photo" style={{objectPosition: "center 30%"}} src="/images/class-group.jpg"
              alt="Students learning with their instructor at a laptop" width="800" height="800" /></div>
        </div>
        <div className="who3">
          <div className="who"><img src="/images/student-red.jpg" style={{objectPosition: "center 12%"}} alt="Student" />
            <div>
              <h3>Students</h3>
              <p>Build a strong base in computers alongside your studies and get ready for your first job.</p>
            </div>
          </div>
          <div className="who"><img src="/images/instructor-blue.jpg" style={{objectPosition: "center 12%"}} alt="Job seeker" />
            <div>
              <h3>Job seekers</h3>
              <p>Learn the practical skills that offices and businesses look for, like Excel, Tally and web basics.</p>
            </div>
          </div>
          <div className="who"><img src="/images/professional.jpg" alt="Working professional" />
            <div>
              <h3>Working professionals</h3>
              <p>Upgrade your skills in evening or weekend batches that fit around your work.</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    {/* COURSES */}
    <section className="alt" id="courses">
      <div className="wrap">
        <div className="head">
          <span className="eyebrow">Our Courses</span>
          <h2>Courses Designed for Real Jobs</h2>
          <p className="lead">Pick a course, learn at your pace, and build projects you can show to employers. Every course
            can be taken online or at our institute.</p>
        </div>
        <div className="cards">
          <article className="course"><img src="/images/class-group.jpg" style={{objectPosition: "center 35%"}}
              alt="Basic Computer course" loading="lazy" />
            <div className="body">
              <h3>Basic Computer</h3>
              <p>Start here if you are new to computers. Learn to use a computer with confidence in everyday life and at
                work.</p>
              <h4>What you'll learn</h4>
              <ul className="dots blue">
                <li>Computer parts, Windows and files</li>
                <li>Typing practice and basic documents</li>
                <li>Internet, email and online safety</li>
                <li>Online forms and digital payments</li>
              </ul>
              <div className="meta"><span>3 months</span><span>No experience needed</span></div><a className="btn btn-dark"
                href="#contact">Enquire about this course</a>
            </div>
          </article>
          <article className="course"><img src="/images/office-excel.jpg" style={{objectPosition: "center 40%"}}
              alt="Student working in Excel" loading="lazy" />
            <div className="body">
              <h3>MS Office</h3>
              <p>The most-used office skills in one course. Create documents, work with data and present ideas clearly.
              </p>
              <h4>What you'll learn</h4>
              <ul className="dots blue">
                <li>Word: letters, reports and formatting</li>
                <li>Excel: formulas, tables and charts</li>
                <li>PowerPoint: clear, simple presentations</li>
                <li>Practice with real office tasks</li>
              </ul>
              <div className="meta"><span>Online &amp; Offline</span><span>Beginner</span></div><a className="btn btn-dark"
                href="#contact">Enquire about this course</a>
            </div>
          </article>
          <article className="course"><img src="/images/tally-accounts.jpg" style={{objectPosition: "center 30%"}}
              alt="Learner doing accounts with a calculator" loading="lazy" />
            <div className="body">
              <h3>Tally with GST</h3>
              <p>Learn accounting the practical way and be ready for accounts and billing jobs in shops and offices.</p>
              <h4>What you'll learn</h4>
              <ul className="dots blue">
                <li>Company setup, ledgers and vouchers</li>
                <li>Billing, inventory and stock</li>
                <li>GST entries and basic returns</li>
                <li>Reading reports and balance sheets</li>
              </ul>
              <div className="meta"><span>Online &amp; Offline</span><span>Job-focused</span></div><a className="btn btn-dark"
                href="#contact">Enquire about this course</a>
            </div>
          </article>
          <article className="course"><img src="/images/web-coding.jpg" style={{objectPosition: "center 45%"}}
              alt="Student writing website code" loading="lazy" />
            <div className="body">
              <h3>Web Development</h3>
              <p>Learn how websites are built and create your own, from a simple page to a full responsive site.</p>
              <h4>What you'll learn</h4>
              <ul className="dots blue">
                <li>HTML and CSS for layouts and design</li>
                <li>JavaScript basics for interactive pages</li>
                <li>Mobile-friendly, responsive websites</li>
                <li>Build and publish a portfolio project</li>
              </ul>
              <div className="meta"><span>Projects</span><span>Beginner to Advanced</span></div><a className="btn btn-dark"
                href="#contact">Enquire about this course</a>
            </div>
          </article>
          <article className="course"><img src="/images/course-python.svg" alt="Python Programming course" loading="lazy" />
            <div className="body">
              <h3>Python Programming</h3>
              <p>A friendly start to coding. Learn to think like a programmer and solve real problems with Python.</p>
              <h4>What you'll learn</h4>
              <ul className="dots blue">
                <li>Variables, loops and decisions</li>
                <li>Functions, lists and files</li>
                <li>Small projects like a quiz or calculator</li>
                <li>Problem-solving practice every week</li>
              </ul>
              <div className="meta"><span>Projects</span><span>Beginner</span></div><a className="btn btn-dark"
                href="#contact">Enquire about this course</a>
            </div>
          </article>
          <article className="course"><img src="/images/course-more.svg" alt="More courses and free guidance" loading="lazy" />
            <div className="body">
              <h3>And More</h3>
              <p>We offer other computer courses too. Not sure which one fits you? Tell us your goal and we'll suggest
                the best path.</p>
              <h4>How we help</h4>
              <ul className="dots blue">
                <li>Free course guidance call</li>
                <li>Help choosing the right level</li>
                <li>A learning plan that fits your time</li>
                <li>Ask about our other courses</li>
              </ul>
              <div className="meta"><span>Free guidance</span></div><a className="btn btn-dark" href="#contact">Talk to an
                advisor</a>
            </div>
          </article>
        </div>
      </div>
    </section>

    {/* WHY */}
    <section>
      <div className="wrap">
        <div className="two">
          <div className="pic"><img src="/images/why.svg" alt="Instructor helping students at a desk" loading="lazy"
              width="600" height="420" /></div>
          <div>
            <span className="eyebrow">Why Choose Us</span>
            <h2>Learn by Doing, Not Just Watching</h2>
            <p className="lead">Every course includes practice tasks, regular assessments, and personal support from your
              instructor.</p>
            <p className="lead">You will not sit and only listen. In every class you try things yourself, make mistakes
              safely, and get help right away, which is how computer skills really stick.</p>
          </div>
        </div>
        <div className="why-grid">
          <div className="why-item"><b>01</b>
            <h3>Practice tasks</h3>
            <p>Apply every topic right after you learn it, so you remember it.</p>
          </div>
          <div className="why-item"><b>02</b>
            <h3>Regular assessments</h3>
            <p>Short tests show exactly where you stand and what to improve.</p>
          </div>
          <div className="why-item"><b>03</b>
            <h3>Personal support</h3>
            <p>Ask your doubts any time and get clear, patient answers.</p>
          </div>
          <div className="why-item"><b>04</b>
            <h3>Small batches</h3>
            <p>Fewer students per batch means more attention for each of you.</p>
          </div>
          <div className="why-item"><b>05</b>
            <h3>Real projects</h3>
            <p>Finish with work you can show to employers or clients.</p>
          </div>
          <div className="why-item"><b>06</b>
            <h3>Career guidance</h3>
            <p>Advice on your resume, interviews and the next skill to learn.</p>
          </div>
        </div>
        <div className="vs">
          <div className="a">
            <h3>Just watching</h3>
            <p>You listen, nod and forget. When you sit at a computer alone, you are not sure where to start.</p>
          </div>
          <div className="b">
            <h3>Learning by doing</h3>
            <p>You practise in class, get feedback straight away and leave with skills you can actually use.</p>
          </div>
        </div>
      </div>
    </section>

    {/* ENROLL */}
    <section className="alt">
      <div className="wrap">
        <div className="head center">
          <span className="eyebrow">How to Enroll</span>
          <h2>Start Learning in Four Simple Steps</h2>
          <p className="lead">Choose a course, fill the enquiry form, attend a short counseling call, and begin your first
            class.</p>
        </div>
        <div className="steps">
          <div className="step"><img src="/images/step1.svg" alt="Choosing a course" loading="lazy" />
            <div className="t"><small>STEP 1</small>
              <h3>Choose a course</h3>
              <p>Browse the courses above and pick the one that matches your goal. Unsure? Skip to step 2 and we will
                help.</p>
            </div>
          </div>
          <div className="step"><img src="/images/enquiry-form.jpg" style={{objectPosition: "center 55%"}}
              alt="Filling the online enquiry form" loading="lazy" />
            <div className="t"><small>STEP 2</small>
              <h3>Fill the enquiry form</h3>
              <p>Share your name, phone number and course. It takes less than a minute.</p>
            </div>
          </div>
          <div className="step"><img src="/images/step3.svg" alt="Counseling call with an advisor" loading="lazy" />
            <div className="t"><small>STEP 3</small>
              <h3>Counseling call</h3>
              <p>A short, friendly call to understand your needs, explain fees and choose your batch.</p>
            </div>
          </div>
          <div className="step"><img src="/images/step4.svg" alt="Starting your first class" loading="lazy" />
            <div className="t"><small>STEP 4</small>
              <h3>Begin your first class</h3>
              <p>Join online or visit the institute and start learning from day one.</p>
            </div>
          </div>
        </div>
        <div className="after"><a className="btn btn-red" href="#contact">Fill the Enquiry Form</a></div>
      </div>
    </section>

    {/* TESTIMONIALS */}
    <section>
      <div className="wrap">
        <div className="head">
          <span className="eyebrow">Testimonials</span>
          <h2>What Our Students Say</h2>
          <p className="lead">Hear from students who learned new skills and moved forward in their careers.</p>
        </div>
        <div className="arrows"><button id="prev" type="button">Previous</button><button id="next"
            type="button">Next</button></div>
        <div className="scroller" id="scroller" tabIndex={0} aria-label="Student testimonials"></div>
        <p className="tnote">Swipe or use the buttons to read more student stories.</p>
      </div>
    </section>

    {/* FEES */}
    <section className="alt">
      <div className="wrap">
        <div className="head center">
          <span className="eyebrow">Fees</span>
          <h2>Affordable Fees with Flexible Payment Options</h2>
          <p className="lead">Clear pricing with installment plans and scholarships for eligible students.</p>
        </div>
        <div className="fees">
          <div className="fee"><img src="/images/fee-full.svg" alt="Pay in full" loading="lazy" />
            <div className="t">
              <h3>Pay in Full</h3>
              <p>One payment, simple and clear. The full course fee is told to you upfront, with no hidden charges.</p>
              <ul className="dots blue">
                <li>Fee shared before you enroll</li>
                <li>No hidden charges</li>
                <li>Certificate included</li>
              </ul>
            </div>
          </div>
          <div className="fee hl dark"><img src="/images/fee-emi.svg" alt="Pay in installments" loading="lazy" />
            <div className="t">
              <h3>Installments</h3>
              <p>Split the fee into easy parts so money never stops you from learning.</p>
              <ul className="dots">
                <li>Pay in simple monthly parts</li>
                <li>Start learning right away</li>
                <li>Same quality, same support</li>
              </ul>
            </div>
          </div>
          <div className="fee"><img src="/images/fee-scholar.svg" alt="Scholarships" loading="lazy" />
            <div className="t">
              <h3>Scholarships</h3>
              <p>We want talented students to learn, whatever their situation. Ask us if you may be eligible.</p>
              <ul className="dots blue">
                <li>For eligible students</li>
                <li>Ask your advisor to check</li>
                <li>Limited seats in each batch</li>
              </ul>
            </div>
          </div>
        </div>
        <div className="included">
          <h3>Included in every course fee</h3>
          <div className="incl"><span>Live classes</span><span>Class recordings</span><span>Practice
              tasks</span><span>Regular assessments</span><span>Instructor support</span><span>Practical
              exam</span><span>Certificate</span></div>
        </div>
        <p className="note">Ask a course advisor for the exact fee of your course. Fees can differ by course and batch.</p>
      </div>
    </section>

    {/* FAQ */}
    <section>
      <div className="wrap faqwrap">
        <div className="side">
          <span className="eyebrow">FAQ</span>
          <h2>Common Questions About Our Courses</h2>
          <p className="lead">Answers about fees, eligibility, certificates, classes, and batch timings.</p>
          <div className="pic" style={{marginTop: "28px"}}><img className="photo" style={{objectPosition: "center 35%"}}
              src="/images/faq-class.jpg" alt="Students and instructor smiling while learning at a laptop" loading="lazy"
              width="800" height="800" /></div>
          <p style={{marginTop: "22px", color: "var(--ink-2)"}}>Can't find your answer? <a href="#contact"
              style={{color: "var(--blue-dark)", fontWeight: "700"}}>Ask our advisor</a></p>
        </div>
        <div className="faq">
          <details>
            <summary>Do I need any computer knowledge to join?</summary>
            <p>No. Our beginner courses start from the very basics. If you already know some skills, we will help you
              join at the right level.</p>
          </details>
          <details>
            <summary>Who can join the courses?</summary>
            <p>Students, job seekers, homemakers and working professionals can all join. Any specific eligibility for a
              course is explained in your counseling call.</p>
          </details>
          <details>
            <summary>How much are the fees?</summary>
            <p>Fees depend on the course and batch. A course advisor will tell you the exact fee before you enroll, with
              no hidden charges.</p>
          </details>
          <details>
            <summary>Can I pay in installments?</summary>
            <p>Yes. We offer installment plans, and scholarships are available for eligible students.</p>
          </details>
          <details>
            <summary>Will I get a certificate?</summary>
            <p>Yes. When you finish the course and pass the practical exam, you receive a certificate that you can add
              to your resume and LinkedIn profile.</p>
          </details>
          <details>
            <summary>Are classes online or offline?</summary>
            <p>Both. You can attend live online classes from home or come to the institute. Online classes are recorded.
            </p>
          </details>
          <details>
            <summary>What if I miss a class?</summary>
            <p>Every online class is recorded, so you can watch it later. You can also ask your instructor for help on
              the topic.</p>
          </details>
          <details>
            <summary>What are the batch timings?</summary>
            <p>We run morning, evening and weekend batches. Our advisor will help you choose the one that suits your
              schedule.</p>
          </details>
          <details>
            <summary>Can I try a class before I enroll?</summary>
            <p>Yes. Book a free demo class to meet the instructor and see how we teach, with no commitment.</p>
          </details>
          <details>
            <summary>Will you help me find a job?</summary>
            <p>We guide you on your resume, interviews and which skills to build next. A job cannot be promised, but
              strong practical skills make a real difference.</p>
          </details>
        </div>
      </div>
    </section>

    {/* ONLINE */}
    <section className="alt" id="online">
      <div className="wrap">
        <div className="two">
          <div className="pic"><img className="photo" src="/images/online-class.jpg"
              alt="Student attending a live online class with an instructor on video" loading="lazy" width="800"
              height="800" /></div>
          <div>
            <span className="eyebrow">Online Class</span>
            <h2>Online Classes You Can Join from Anywhere</h2>
            <p className="lead">Attend live sessions from home. Every class is recorded, so you can review lessons anytime.
            </p>
            <ul className="dots blue">
              <li>Live interaction with your instructor, not just videos</li>
              <li>Ask questions and get answers during the class</li>
              <li>Watch the recording if you miss a session or want to revise</li>
              <li>Same courses, same certificate as our offline classes</li>
            </ul>
          </div>
        </div>
        <div className="three">
          <div><b>What you need</b>
            <h3>A phone or laptop</h3>
            <p>Any device with internet works. A laptop or computer is best for practice.</p>
          </div>
          <div><b>How it works</b>
            <h3>Join with one link</h3>
            <p>You receive a class link before each session. Just click it at class time.</p>
          </div>
          <div><b>After class</b>
            <h3>Revise anytime</h3>
            <p>Recordings and practice tasks are shared so you can learn at your own pace.</p>
          </div>
        </div>
      </div>
    </section>

    {/* CERTIFICATE */}
    <section id="certificate">
      <div className="wrap">
        <div className="two">
          <div>
            <span className="eyebrow">Certificate</span>
            <h2>Earn a Certificate That Shows Your Skills</h2>
            <p className="lead">Complete your course and practical exam to receive a certificate you can add to your resume
              and LinkedIn profile.</p>
            <p className="lead">Your certificate shows the course you completed, its duration and your grade, and it is
              signed by the institute director. It gives employers a clear proof of the skills you have learned.</p>
            <ul className="dots blue">
              <li>Course name, duration and grade on your certificate</li>
              <li>Registration number and certificate number for verification</li>
              <li>Issued by an ISO 9001:2015 certified institute</li>
            </ul>
          </div>
          <div className="certimgs"><img className="main" src="/images/cert.jpg"
              alt="Sample Seekho Computer certificate of achievement" loading="lazy" width="900" /><small>Sample
              certificate</small></div>
        </div>
        <div className="certrow">
          <div className="pic"><img src="/images/cert-steps.svg" alt="Three steps to earn your certificate" loading="lazy"
              width="600" height="420" /></div>
          <div>
            <h2 style={{fontSize: "clamp(24px,3vw,32px)"}}>How to earn your certificate</h2>
            <ul className="dots">
              <li><b>1. Complete your classes</b> and the practice tasks in your course.</li>
              <li><b>2. Pass the practical exam</b> to show what you can do on a computer.</li>
              <li><b>3. Receive your certificate</b> and add it to your resume and LinkedIn.</li>
            </ul>
          </div>
        </div>
        <div className="certrow">
          <div>
            <h2 style={{fontSize: "clamp(24px,3vw,32px)"}}>Make it count in your job search</h2>
            <p className="lead" style={{fontSize: "16.5px"}}>List your certificate under education or courses on your resume,
              share it on LinkedIn, and mention the projects you built. Together they show employers that you have both
              the knowledge and the practice.</p>
          </div>
          <div className="pic"><img className="photo" style={{objectPosition: "center 55%"}} src="/images/certificate-hold.jpg"
              alt="Student holding a course certificate" loading="lazy" width="800" height="800" /></div>
        </div>
      </div>
    </section>

    {/* INSTRUCTORS */}
    <section className="alt">
      <div className="wrap">
        <div className="head">
          <span className="eyebrow">Meet Our Instructors</span>
          <h2>Learn from Teachers Who Know the Field</h2>
          <p className="lead">Our instructors combine years of professional experience with a passion for teaching. They
            explain in simple language and stay with you until you understand.</p>
        </div>
        <div className="team">
          <div className="person"><img src="/images/founder.jpg" alt="Founder and Director" loading="lazy" />
            <div className="t">
              <div className="role">Founder &amp; Director</div>
              <h3>[Founder name]</h3>
              <p>Add a short line about experience and teaching focus.</p>
            </div>
          </div>
          <div className="person"><img src="/images/instructor-suit.jpg" alt="Instructor" loading="lazy" />
            <div className="t">
              <div className="role">Web Development &amp; Python</div>
              <h3>[Instructor name]</h3>
              <p>Add a short line about experience.</p>
            </div>
          </div>
          <div className="person"><img src="/images/instructor-black.jpg" alt="Instructor" loading="lazy" />
            <div className="t">
              <div className="role">Tally &amp; Accounting</div>
              <h3>[Instructor name]</h3>
              <p>Add a short line about experience.</p>
            </div>
          </div>
          <div className="person"><img src="/images/instructor-blue.jpg" alt="Instructor" loading="lazy" />
            <div className="t">
              <div className="role">MS Office &amp; Basic Computer</div>
              <h3>[Instructor name]</h3>
              <p>Add a short line about experience.</p>
            </div>
          </div>
        </div>
        <div className="approach">
          <div>
            <h3>Simple language</h3>
            <p>No heavy jargon. Every topic is explained in a way beginners understand.</p>
          </div>
          <div>
            <h3>Patient support</h3>
            <p>Ask as many questions as you need. There are no silly doubts here.</p>
          </div>
          <div>
            <h3>Industry experience</h3>
            <p>Lessons come from real work, so you learn what is actually used on the job.</p>
          </div>
        </div>
      </div>
    </section>

    {/* BATCHES */}
    <section>
      <div className="wrap">
        <div className="head center">
          <span className="eyebrow">Upcoming Batches</span>
          <h2>Reserve Your Seat in an Upcoming Batch</h2>
          <p className="lead">Choose a morning, evening, or weekend batch. Seats are limited, so enroll early.</p>
        </div>
        <div className="batches">
          <div className="batch"><img src="/images/batch-morning.svg" alt="Morning batch" loading="lazy" />
            <div className="t"><span className="time">Morning</span>
              <h3>Morning Batch</h3>
              <p>Great for students and job seekers who learn best early in the day, with a fresh mind and plenty of
                time to practise.</p><span className="seats">Limited seats</span><a className="btn btn-blue"
                href="#contact">Reserve a Seat</a>
            </div>
          </div>
          <div className="batch"><img src="/images/batch-evening.svg" alt="Evening batch" loading="lazy" />
            <div className="t"><span className="time">Evening</span>
              <h3>Evening Batch</h3>
              <p>Perfect for working professionals. Learn after office hours without missing a day of work.</p><span
                className="seats">Limited seats</span><a className="btn btn-blue" href="#contact">Reserve a Seat</a>
            </div>
          </div>
          <div className="batch"><img src="/images/batch-weekend.svg" alt="Weekend batch" loading="lazy" />
            <div className="t"><span className="time">Weekend</span>
              <h3>Weekend Batch</h3>
              <p>Learn on Saturdays and Sundays. A good fit if your weekdays are busy with work or college.</p><span
                className="seats">Limited seats</span><a className="btn btn-blue" href="#contact">Reserve a Seat</a>
            </div>
          </div>
        </div>
        <div className="tip">Not sure which batch suits you? Our advisor will check your schedule and suggest one. Exact
          start dates and timings are shared on the counseling call.</div>
      </div>
    </section>

    {/* BLOG */}
    <section className="alt" id="blog">
      <div className="wrap">
        <div className="head">
          <span className="eyebrow">Latest from Our Blog</span>
          <h2>Tips, Guides, and Career Advice</h2>
          <p className="lead">Read practical articles to help you learn faster and plan your career.</p>
        </div>
        <div className="posts">
          <article className="post"><img src="/images/blog1.svg" alt="" loading="lazy" />
            <div className="t"><small>Career</small>
              <h3>Which computer course is right for you?</h3>
              <p>A simple way to match a course with your goal and your time.</p><em>Article coming soon</em>
            </div>
          </article>
          <article className="post"><img src="/images/blog2.svg" alt="" loading="lazy" />
            <div className="t"><small>Tips</small>
              <h3>10 Excel shortcuts that save hours</h3>
              <p>Small habits that make everyday office work much faster.</p><em>Article coming soon</em>
            </div>
          </article>
          <article className="post"><img src="/images/blog3.svg" alt="" loading="lazy" />
            <div className="t"><small>Guide</small>
              <h3>How to start learning to code</h3>
              <p>A beginner's first steps, without the confusion.</p><em>Article coming soon</em>
            </div>
          </article>
          <article className="post"><img src="/images/blog4.svg" alt="" loading="lazy" />
            <div className="t"><small>Accounting</small>
              <h3>Tally and GST: what every beginner should know</h3>
              <p>The basics of billing and accounting explained simply.</p><em>Article coming soon</em>
            </div>
          </article>
          <article className="post"><img src="/images/blog5.svg" alt="" loading="lazy" />
            <div className="t"><small>Careers</small>
              <h3>How to write a resume with no experience</h3>
              <p>Show your skills, projects and certificates in the right way.</p><em>Article coming soon</em>
            </div>
          </article>
          <article className="post"><img src="/images/blog6.svg" alt="" loading="lazy" />
            <div className="t"><small>Learning</small>
              <h3>Learn faster: 7 habits of good students</h3>
              <p>Practical study habits that help you finish courses with confidence.</p><em>Article coming soon</em>
            </div>
          </article>
        </div>
      </div>
    </section>

    {/* DEMO */}
    <section className="demo" id="demo">
      <div className="wrap">
        <div className="box">
          <div className="txt">
            <span className="eyebrow" style={{color: "#FFE08A"}}>Free Demo Class</span>
            <h2>Try a Free Demo Class Before You Enroll</h2>
            <p className="lead">Meet the instructor and experience how our classes work, with no commitment.</p>
            <ul className="dots">
              <li>Meet your instructor and ask your questions</li>
              <li>See how a real class runs</li>
              <li>Get advice on the right course and batch</li>
              <li>No fees and no pressure to join</li>
            </ul>
            <p style={{marginTop: "28px"}}><a className="btn btn-red" href="#contact">Book My Free Demo</a></p>
          </div>
          <img src="/images/demo.svg" alt="Free demo class with an instructor" loading="lazy" />
        </div>
      </div>
    </section>

    {/* FINAL CTA / CONTACT with background video */}
    <section className="cta vbg study" id="contact">

      <div className="wrap">
        <div>
          <span className="eyebrow" style={{color: "#9DBFFF"}}>Contact</span>
          <h2>Start Your Learning Journey Today</h2>
          <p className="lead">Talk to a course advisor and find the right program for your goals. We will answer your
            questions about courses, fees and batches, with no pressure.</p>
          <div className="pic"><img src="/images/cta.svg" alt="Friendly course advisor ready to help" loading="lazy"
              width="600" height="420" /></div>
          <div className="contact-lines" id="contactLines">
            <div><b>Call:</b> {SITE.phoneText}</div>
            <div><b>Email:</b> {SITE.email}</div>
            <div><b>Visit:</b> {SITE.address}</div>
            <div><b>Timings:</b> {SITE.hours}</div>
          </div>
        </div>
        <form id="enq" onSubmit={(e) => e.preventDefault()}>
          <h3>Quick Enquiry</h3>
          <label>Your name<input id="fName" required placeholder="Full name" autoComplete="name" value={fName} onChange={(e) => setFName(e.target.value)} /></label>
          <label>Phone number<input id="fPhone" required inputMode="tel" placeholder="10-digit mobile number" autoComplete="tel" value={fPhone} onChange={(e) => setFPhone(e.target.value)} /></label>
          <label>Course you're interested in
            <select id="fCourse" value={fCourse} onChange={(e) => setFCourse(e.target.value)}>
              <option>Basic Computer</option>
              <option>MS Office</option>
              <option>Tally with GST</option>
              <option>Web Development</option>
              <option>Python Programming</option>
              <option>Not sure yet</option>
            </select>
          </label>
          <label>Preferred batch
            <select id="fBatch" value={fBatch} onChange={(e) => setFBatch(e.target.value)}>
              <option>Morning</option>
              <option>Evening</option>
              <option>Weekend</option>
              <option>Not sure yet</option>
            </select>
          </label>
          <a className="btn btn-red" id="wa" href={waHref} target="_blank" rel="noopener noreferrer">Send Enquiry on WhatsApp</a>
          <small>This opens WhatsApp with your details filled in.</small>
        </form>
      </div>
    </section>
      </main>
      <ConsultationBar />
    </>
  );
}
