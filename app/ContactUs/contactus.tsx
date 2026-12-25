"use client";

import React from "react";

const field =
  "mt-2 w-full rounded-md border border-black/15 bg-white p-3 text-neutral-800 placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-red-600/40";

export default function ContactForm() {
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const subject = encodeURIComponent(`Website enquiry from ${data.get("name")}`);
    const email = data.get("email");
    const body = encodeURIComponent(`${data.get("message")}${email ? `\n\nReply to: ${email}` : ""}`);
    window.location.href = `mailto:support@nubiamining.com?subject=${subject}&body=${body}`;
  };

  return (
    <form className="mt-6 space-y-5" onSubmit={handleSubmit}>
      <label className="block text-sm font-semibold text-neutral-700">
        Name
        <input name="name" type="text" placeholder="Enter your name" required className={field} />
      </label>
      <label className="block text-sm font-semibold text-neutral-700">
        Email (optional)
        <input name="email" type="email" placeholder="Enter your email" className={field} />
      </label>
      <label className="block text-sm font-semibold text-neutral-700">
        Message
        <textarea name="message" placeholder="Write your message" required className={`${field} h-32 resize-none`} />
      </label>
      <button type="submit" className="w-full rounded-md bg-red-600/85 py-3 font-bold text-white transition-colors hover:bg-red-600">
        Open in Email App
      </button>
    </form>
  );
}
