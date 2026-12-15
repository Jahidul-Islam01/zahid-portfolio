
"use client";

import { useState } from "react";

const formEndpoint = "https://formspree.io/f/xaejjjko";
const contactEmail = "engr.jahidulislam1@gmail.com";

const contactProfiles = [
  {
    label: "GitHub",
    prefix: "github.com/",
    name: "jahid",
    url: "https://github.com/Jahidul-Islam01",
    icon: "github",
  },
  {
    label: "LinkedIn",
    prefix: "linkedin.com/in/",
    name: "jahid",
    url: "https://www.linkedin.com/in/zahidul-islam-2010a6382",
    icon: "linkedin",
  },
];

function ContactIcon({ type }) {
  if (type === "email") {
    return (
      <svg
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="m3 7 9 6 9-6" />
      </svg>
    );
  }

  if (type === "github") {
    return (
      <svg
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.17 6.839 9.49.5.092.682-.217.682-.483 0-.237-.009-.866-.014-1.7-2.782.605-3.369-1.34-3.369-1.34-.455-1.157-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.004.071 1.532 1.03 1.532 1.03.893 1.53 2.341 1.088 2.91.832.091-.647.35-1.088.636-1.339-2.22-.253-4.555-1.11-4.555-4.943 0-1.092.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.56 9.56 0 0 1 12 6.82c.85.004 1.705.115 2.504.337 1.91-1.294 2.748-1.025 2.748-1.025.546 1.377.203 2.394.1 2.647.64.699 1.027 1.591 1.027 2.683 0 3.843-2.339 4.687-4.566 4.935.359.31.679.92.679 1.855 0 1.338-.012 2.418-.012 2.746 0 .268.18.58.688.481A10 10 0 0 0 22 12c0-5.523-4.477-10-10-10Z" />
      </svg>
    );
  }

  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M20.45 2H3.55C2.69 2 2 2.68 2 3.52v16.96c0 .84.69 1.52 1.55 1.52h16.9c.86 0 1.55-.68 1.55-1.52V3.52c0-.84-.69-1.52-1.55-1.52ZM7.93 18.75H4.98V9.2h2.95v9.55ZM6.45 7.89a1.71 1.71 0 1 1 0-3.42 1.71 1.71 0 0 1 0 3.42Zm12.3 10.86H15.8V14.1c0-1.11-.02-2.54-1.55-2.54-1.55 0-1.79 1.21-1.79 2.46v4.73H9.51V9.2h2.83v1.3h.04c.39-.75 1.36-1.55 2.79-1.55 2.98 0 3.53 1.96 3.53 4.51v5.29Z" />
    </svg>
  );
}

export default function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();

    if (isSubmitting) return;

    const formElement = event.currentTarget;
    const formData = new FormData(formElement);

    setIsSubmitting(true);
    setStatus("");
    setErrorMessage("");

    try {
      const response = await fetch(formEndpoint, {
        method: "POST",
        body: formData,
        headers: {
          Accept: "application/json",
        },
      });

      const result = await response
        .json()
        .catch(() => null);

      if (response.ok) {
        setStatus("success");
        formElement.reset();
      } else {
        const message =
          result?.errors?.[0]?.message ||
          "Message could not be sent. Please try again.";

        setErrorMessage(message);
        setStatus("error");
      }
    } catch (error) {
      setErrorMessage(
        "Connection failed. Please check your internet and try again."
      );
      setStatus("error");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <section
      id="contact"
      className="scroll-mt-24 bg-white py-16 sm:py-20"
    >
      <div className="site-container">

        {/* SECTION HEADING */}
        <div className="max-w-[650px]">
          <p className="text-[12px] font-bold uppercase tracking-[0.16em] text-[#008D99]">
            Get In Touch
          </p>

          <h2 className="mt-4 text-[32px] font-bold leading-[1.2] tracking-[-0.04em] text-[#142B49] sm:text-[38px] lg:text-[40px]">
            Let&apos;s Work Together
          </h2>

          <p className="mt-3 text-[14px] leading-[1.75] text-[#64748B] sm:text-[15px]">
            Have a project in mind or want to collaborate?
            Feel free to reach out. I&apos;d love to hear
            from you.
          </p>
        </div>

        {/* CONTACT LAYOUT */}
        <div className="mt-10 grid grid-cols-1 items-start gap-6 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-8">

          {/* LEFT: CONTACT CARDS */}
          <div className="flex flex-col gap-4">

            {/* Email Card */}
            <a
              href={`mailto:${contactEmail}`}
              className="group flex min-h-[88px] items-center gap-4 rounded-[18px] border border-[#DFE6EE] bg-white p-4 transition-all duration-200 hover:border-[#A9D7DA] hover:shadow-[0_6px_22px_rgba(20,43,73,0.05)] sm:p-5"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[14px] bg-[#EAF6F6] text-[#008D99]">
                <ContactIcon type="email" />
              </div>

              <div className="min-w-0">
                <p className="text-[12px] text-[#64748B]">
                  Email
                </p>

                <p className="mt-1 break-all text-[13px] font-semibold text-[#142B49] sm:text-[14px]">
                  {contactEmail}
                </p>
              </div>
            </a>

            {/* GitHub & LinkedIn Cards */}
            {contactProfiles.map((profile) => (
              <a
                key={profile.label}
                href={profile.url}
                target="_blank"
                rel="noopener noreferrer"
                title={`Open ${profile.label} profile`}
                className="group flex min-h-[88px] items-center gap-4 rounded-[18px] border border-[#DFE6EE] bg-white p-4 transition-all duration-200 hover:border-[#A9D7DA] hover:shadow-[0_6px_22px_rgba(20,43,73,0.05)] sm:p-5"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[14px] bg-[#EAF6F6] text-[#008D99]">
                  <ContactIcon type={profile.icon} />
                </div>

                <div className="min-w-0">
                  <p className="text-[12px] text-[#64748B]">
                    {profile.label}
                  </p>

                  <p className="mt-1 break-words text-[13px] font-semibold text-[#142B49] sm:text-[14px]">
                    <span>{profile.prefix}</span>
                    <span>{profile.name}</span>
                  </p>
                </div>

                <span
                  aria-hidden="true"
                  className="ml-auto shrink-0 text-[#A0AEBE] transition-colors group-hover:text-[#008D99]"
                >
                  ↗
                </span>
              </a>
            ))}
          </div>

          {/* RIGHT: CONTACT FORM */}
          <div className="w-full min-w-0 rounded-[20px] border border-[#DFE6EE] bg-white p-5 shadow-[0_10px_32px_rgba(20,43,73,0.04)] sm:p-6 lg:p-7">

            <h3 className="text-[18px] font-bold text-[#142B49]">
              Send a Message
            </h3>

            <p className="mt-1 text-[12px] leading-[1.6] text-[#64748B]">
              Tell me a little about your project or enquiry.
            </p>

            <form
              action={formEndpoint}
              method="POST"
              onSubmit={handleSubmit}
              className="mt-5 space-y-4"
            >

              {/* Name & Email */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">

                <div className="min-w-0">
                  <label
                    htmlFor="contact-name"
                    className="block text-[12px] font-medium text-[#526174]"
                  >
                    Name
                  </label>

                  <input
                    id="contact-name"
                    type="text"
                    name="name"
                    autoComplete="name"
                    placeholder="Your name"
                    required
                    className="mt-2 h-[44px] w-full min-w-0 rounded-xl border border-[#DFE6EE] bg-[#FAFBFD] px-4 text-[13px] text-[#142B49] outline-none transition-colors placeholder:text-[#94A3B8] focus:border-[#008D99]"
                  />
                </div>

                <div className="min-w-0">
                  <label
                    htmlFor="contact-email"
                    className="block text-[12px] font-medium text-[#526174]"
                  >
                    Email
                  </label>

                  <input
                    id="contact-email"
                    type="email"
                    name="email"
                    autoComplete="email"
                    placeholder="you@example.com"
                    required
                    className="mt-2 h-[44px] w-full min-w-0 rounded-xl border border-[#DFE6EE] bg-[#FAFBFD] px-4 text-[13px] text-[#142B49] outline-none transition-colors placeholder:text-[#94A3B8] focus:border-[#008D99]"
                  />
                </div>
              </div>

              {/* Message */}
              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-[12px] font-medium text-[#526174]"
                >
                  Message
                </label>

                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  placeholder="Tell me about your project..."
                  required
                  className="mt-2 block w-full min-w-0 resize-y rounded-xl border border-[#DFE6EE] bg-[#FAFBFD] px-4 py-3 text-[13px] leading-[1.7] text-[#142B49] outline-none transition-colors placeholder:text-[#94A3B8] focus:border-[#008D99]"
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="inline-flex h-[44px] items-center justify-center gap-3 rounded-full bg-[#09162E] px-6 text-[13px] font-semibold text-white transition-colors hover:bg-[#008D99] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isSubmitting ? "Sending..." : "Send Message"}

                {!isSubmitting && (
                  <svg
                    width="17"
                    height="17"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="m22 2-7 20-4-9-9-4Z" />
                    <path d="M22 2 11 13" />
                  </svg>
                )}
              </button>

              {/* Submission Feedback */}
              <div aria-live="polite" role="status">
                {status === "success" && (
                  <p className="text-[13px] font-medium text-[#008D99]">
                        Thank you for your message! I will be in touch soon.

                  </p>
                )}

                {status === "error" && (
                  <p className="text-[13px] font-medium text-red-600">
                    {errorMessage}
                  </p>
                )}
              </div>

            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
