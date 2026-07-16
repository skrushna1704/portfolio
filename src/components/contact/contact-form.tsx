"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { SITE } from "@/content/site";

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const payload = {
      name: String(data.get("name") || ""),
      email: String(data.get("email") || ""),
      message: String(data.get("message") || ""),
    };

    setStatus("loading");
    setMessage("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (res.ok) {
        setStatus("success");
        setMessage("Message sent. I’ll get back to you soon.");
        form.reset();
        return;
      }

      const subject = encodeURIComponent(`Portfolio note from ${payload.name}`);
      const body = encodeURIComponent(`${payload.message}\n\n— ${payload.name} (${payload.email})`);
      window.location.href = `mailto:${SITE.email}?subject=${subject}&body=${body}`;
      setStatus("error");
      setMessage("Form API unavailable — opened your email client instead.");
    } catch {
      const subject = encodeURIComponent(`Portfolio note from ${payload.name}`);
      const body = encodeURIComponent(`${payload.message}\n\n— ${payload.name} (${payload.email})`);
      window.location.href = `mailto:${SITE.email}?subject=${subject}&body=${body}`;
      setStatus("error");
      setMessage("Could not reach the server — opened your email client instead.");
    }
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
      <Button type="submit" disabled={status === "loading"}>
        {status === "loading" ? "Sending…" : "Send message"}
      </Button>
      {message ? (
        <p
          className={status === "success" ? "text-sm text-cyan" : "text-sm text-muted-foreground"}
          role="status"
        >
          {message}
        </p>
      ) : null}
    </form>
  );
}
