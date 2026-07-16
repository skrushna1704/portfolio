"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { SITE } from "@/content/site";

/** Mailto-only contact for now — Formspree/Resend can be wired later via /api/contact. */
export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "ready">("idle");

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") || "");
    const email = String(data.get("email") || "");
    const message = String(data.get("message") || "");

    const subject = encodeURIComponent(`Portfolio note from ${name}`);
    const body = encodeURIComponent(`${message}\n\n— ${name} (${email})`);
    window.location.href = `mailto:${SITE.email}?subject=${subject}&body=${body}`;
    setStatus("ready");
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <div>
        <label htmlFor="name" className="mb-1.5 block text-sm text-muted-foreground">
          Name
        </label>
        <Input id="name" name="name" required autoComplete="name" />
      </div>
      <div>
        <label htmlFor="email" className="mb-1.5 block text-sm text-muted-foreground">
          Email
        </label>
        <Input id="email" name="email" type="email" required autoComplete="email" />
      </div>
      <div>
        <label htmlFor="message" className="mb-1.5 block text-sm text-muted-foreground">
          Message
        </label>
        <Textarea id="message" name="message" required />
      </div>
      <Button type="submit">Send via email</Button>
      <p className="text-xs text-muted-foreground">
        Opens your email app to message{" "}
        <a className="text-cyan hover:underline" href={`mailto:${SITE.email}`}>
          {SITE.email}
        </a>
        .
      </p>
      {status === "ready" ? (
        <p className="text-sm text-muted-foreground" role="status">
          If nothing opened, email me directly at {SITE.email}.
        </p>
      ) : null}
    </form>
  );
}
