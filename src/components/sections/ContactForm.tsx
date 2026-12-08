"use client";

import { useState } from "react";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { profile } from "@/data/profile";

const schema = z.object({
  name: z.string().trim().min(2, "Enter your name."),
  email: z.email("Enter a valid email address."),
  subject: z.string().trim().min(2, "Enter a subject."),
  message: z.string().trim().min(10, "Enter a message of at least 10 characters.").max(5000, "Keep the message under 5,000 characters."),
  company: z.string().max(0, "The message could not be sent."),
});

type Fields = "name" | "email" | "subject" | "message" | "company";
type Status = "idle" | "submitting" | "mailto" | "success" | "error";

export function ContactForm({ endpoint }: { endpoint: string }) {
  const [errors, setErrors] = useState<Partial<Record<Fields, string>>>({});
  const [status, setStatus] = useState<Status>("idle");
  const [errorMessage, setErrorMessage] = useState("");

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const values = {
      name: String(data.get("name") ?? ""),
      email: String(data.get("email") ?? ""),
      subject: String(data.get("subject") ?? ""),
      message: String(data.get("message") ?? ""),
      company: String(data.get("company") ?? ""),
    };
    const parsed = schema.safeParse(values);

    if (!parsed.success) {
      const fieldErrors = parsed.error.flatten().fieldErrors;
      if (fieldErrors.company?.[0]) {
        setErrors({});
        setStatus("error");
        setErrorMessage("The message could not be sent.");
        return;
      }
      setErrors({
        name: fieldErrors.name?.[0],
        email: fieldErrors.email?.[0],
        subject: fieldErrors.subject?.[0],
        message: fieldErrors.message?.[0],
      });
      setStatus("idle");
      setErrorMessage("");
      return;
    }

    setErrors({});
    const { name, email, subject, message } = parsed.data;

    if (!endpoint) {
      const body = `Name: ${name}\nEmail: ${email}\n\n${message}`;
      const href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      if (href.length > 1800) {
        setStatus("error");
        setErrorMessage(`This message is too long to open in an email app. Email ${profile.email} directly.`);
        return;
      }
      window.location.href = href;
      setStatus("mailto");
      return;
    }

    setStatus("submitting");
    setErrorMessage("");

    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ name, email, subject, message }),
      });

      if (!response.ok) {
        setStatus("error");
        setErrorMessage("The message was not sent. Please try again or use email.");
        return;
      }

      form.reset();
      setStatus("success");
    } catch {
      setStatus("error");
      setErrorMessage("The message was not sent. Please try again or use email.");
    }
  }

  const describedBy = (field: Fields, hintId?: string) => {
    const ids = [hintId, errors[field] ? `${field}-error` : ""].filter(Boolean);
    return ids.length > 0 ? ids.join(" ") : undefined;
  };

  return (
    <form className="space-y-5" onSubmit={onSubmit} noValidate>
      <div className="absolute -left-[9999px] h-0 w-0 overflow-hidden" aria-hidden="true">
        <label htmlFor="company">Company</label>
        <input id="company" name="company" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="space-y-2">
        <Label htmlFor="name">Full name</Label>
        <Input
          id="name"
          name="name"
          autoComplete="name"
          required
          aria-invalid={Boolean(errors.name)}
          aria-describedby={describedBy("name")}
        />
        {errors.name ? (
          <p id="name-error" className="text-sm text-danger" role="alert">
            {errors.name}
          </p>
        ) : null}
      </div>

      <div className="space-y-2">
        <Label htmlFor="email">Email</Label>
        <Input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          required
          aria-invalid={Boolean(errors.email)}
          aria-describedby={describedBy("email")}
        />
        {errors.email ? (
          <p id="email-error" className="text-sm text-danger" role="alert">
            {errors.email}
          </p>
        ) : null}
      </div>

      <div className="space-y-2">
        <Label htmlFor="subject">Subject</Label>
        <Input
          id="subject"
          name="subject"
          required
          aria-invalid={Boolean(errors.subject)}
          aria-describedby={describedBy("subject")}
        />
        {errors.subject ? (
          <p id="subject-error" className="text-sm text-danger" role="alert">
            {errors.subject}
          </p>
        ) : null}
      </div>

      <div className="space-y-2">
        <Label htmlFor="message">Message</Label>
        <Textarea
          id="message"
          name="message"
          required
          aria-invalid={Boolean(errors.message)}
          aria-describedby={describedBy("message")}
        />
        {errors.message ? (
          <p id="message-error" className="text-sm text-danger" role="alert">
            {errors.message}
          </p>
        ) : null}
      </div>

      <Button type="submit" disabled={status === "submitting"} aria-busy={status === "submitting"}>
        {status === "submitting" ? "Sending…" : endpoint ? "Send message" : "Compose email"}
      </Button>

      <div aria-live="polite">
        {status === "mailto" ? (
          <p className="text-sm text-muted">
            Your email app should open with this message addressed to {profile.email}. If it does not, send the email directly.
          </p>
        ) : null}
        {status === "success" ? <p className="text-sm text-foreground">Your message was sent.</p> : null}
        {status === "error" ? (
          <p className="text-sm text-danger" role="alert">
            {errorMessage}
          </p>
        ) : null}
      </div>
    </form>
  );
}
