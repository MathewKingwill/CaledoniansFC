"use client";

import { type FormEvent } from "react";
import SiteNav from "../components/SiteNav";
import SiteFooter from "../components/SiteFooter";

function Arrow() {
  return <span className="arrowIcon" aria-hidden="true" />;
}

export default function GetInvolvedPage() {
  function handleContactSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = String(form.get("name") || "");
    const email = String(form.get("email") || "");
    const message = String(form.get("message") || "");
    const subject = encodeURIComponent(`Caledonians FC enquiry from ${name}`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\n${message}`,
    );

    window.location.href =
      `mailto:caledoniansfootballclub@gmail.com?subject=${subject}&body=${body}`;
  }

  return (
    <main className="teamPage getInvolvedPage" id="top">
      <SiteNav />
      <section className="contactSection">
        <div className="contactHeading">
          <p className="eyebrow">Join the Caledonians family</p>
          <h1>Get in touch.</h1>
          <p>Players, supporters, partners and sponsors are always welcome.</p>
        </div>
        <form className="contactForm" onSubmit={handleContactSubmit}>
          <label>
            <span>Name</span>
            <input name="name" type="text" autoComplete="name" required />
          </label>
          <label>
            <span>Email</span>
            <input name="email" type="email" autoComplete="email" required />
          </label>
          <label>
            <span>Message</span>
            <textarea
              name="message"
              rows={6}
              placeholder="Tell us how you'd like to get involved..."
              required
            />
          </label>
          <button className="solidButton contactSubmit" type="submit">
            Send message <Arrow />
          </button>
        </form>
        <div className="contactDetails">
          <a href="mailto:caledoniansfootballclub@gmail.com">
            caledoniansfootballclub@gmail.com
          </a>
          <span>Austin, Texas</span>
        </div>
      </section>
      <SiteFooter />
    </main>
  );
}
