import Link from "next/link";
import { SITE } from "@/lib/site";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="foot">
      <div className="wrap">
        <div className="fgrid">
          <div>
            <img src="/images/logo.png" alt="Seekho Computer" width={150} height={46} />
            <p>
              Practical computer training for beginners and working professionals, online and
              offline.
            </p>
          </div>
          <div>
            <h4>Pages</h4>
            <ul>
              <li>
                <Link href="/">Home</Link>
              </li>
              <li>
                <Link href="/courses">Courses</Link>
              </li>
              <li>
                <Link href="/#certificate">Certificate</Link>
              </li>
              <li>
                <Link href="/#blog">Blog</Link>
              </li>
            </ul>
          </div>
          <div>
            <h4>Courses</h4>
            <ul>
              <li>
                <Link href="/courses">Basic Computer</Link>
              </li>
              <li>
                <Link href="/courses/ms-office">MS Office</Link>
              </li>
              <li>
                <Link href="/courses/tally-gst">Tally with GST</Link>
              </li>
              <li>
                <Link href="/courses/web-development">Web Development</Link>
              </li>
              <li>
                <Link href="/courses/python-programming">Python Programming</Link>
              </li>
            </ul>
          </div>
          <div>
            <h4>Contact</h4>
            <ul>
              <li>{SITE.phoneText}</li>
              <li>{SITE.email}</li>
              <li>{SITE.address}</li>
              <li>{SITE.hours}</li>
            </ul>
          </div>
        </div>
        <div className="copy">© {year} Seekho Computer. All rights reserved.</div>
      </div>
    </footer>
  );
}
