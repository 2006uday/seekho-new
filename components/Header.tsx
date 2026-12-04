"use client";

import Link from "next/link";
import { useState } from "react";

export default function Header() {
  const [open, setOpen] = useState(false);

  const close = () => setOpen(false);

  return (
    <header>
      <div className="wrap">
        <nav className="nav" aria-label="Main">
          <Link href="/" aria-label="Seekho Computer home" onClick={close}>
            <img src="/images/logo.png" alt="Seekho Computer" width={150} height={46} />
          </Link>
          <button
            type="button"
            className="menu-btn"
            aria-expanded={open}
            aria-controls="menu"
            onClick={() => setOpen((v) => !v)}
          >
            Menu
          </button>
          <ul id="menu" className={open ? "open" : undefined}>
            <li>
              <Link href="/#about" onClick={close}>
                About Us
              </Link>
            </li>
            <li>
              <Link href="/courses" onClick={close}>
                Courses
              </Link>
            </li>
            <li>
              <Link href="/#contact" onClick={close}>
                Contact
              </Link>
            </li>
            <li>
              <Link href="/#online" onClick={close}>
                Online Class
              </Link>
            </li>
            <li>
              <Link href="/#certificate" onClick={close}>
                Certificate
              </Link>
            </li>
            <li>
              <Link href="/#blog" onClick={close}>
                Blog
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
