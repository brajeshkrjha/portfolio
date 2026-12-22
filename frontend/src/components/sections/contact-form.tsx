"use client";

import { Send } from "lucide-react";
import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { site } from "@/content/site";

type Status = "idle" | "sending" | "sent" | "failed" | "handed-off";

const field = "mt-1.5 w-full rounded-md border border-muted/50 bg-bg px-3.5 py-2.5 text-base transition-colors hover:border-muted focus:border-flow";

export function ContactForm({ hasApi }: { hasApi: boolean }) {
  const [status, setStatus] = useState<Status>("idle");
  const [mailto, setMailto] = useState("");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;
    const email = `mailto:${site.email}?subject=${encodeURIComponent(`Message from ${data.name}`)}&body=${encodeURIComponent(data.message)}`;
    setMailto(email);
    if (!hasApi) {
      window.location.href = email;
      setStatus("handed-off");
      return;
    }
    setStatus("sending");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
        signal: AbortSignal.timeout(20000),
      });
      if (!response.ok) throw new Error(String(response.status));
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("failed");
    }
  }

  return (
    <form onSubmit={submit} className="panel relative space-y-5 p-5 md:p-7">
      <div className={hasApi ? "grid gap-5 sm:grid-cols-2" : ""}>
        <label className="block font-medium">Name<input name="name" required maxLength={100} autoComplete="name" className={field} /></label>
        {hasApi && <label className="block font-medium">Email<input name="email" type="email" required maxLength={254} autoComplete="email" className={field} /></label>}
      </div>
      <label className="block font-medium">Message<textarea name="message" required minLength={10} maxLength={5000} rows={6} className={field} /></label>
      {/* Bots fill this in. People never see it. */}
      <div aria-hidden="true" className="absolute -left-[9999px]"><label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
      <Button type="submit" disabled={status === "sending"}>{status === "sending" ? "Sending" : hasApi ? "Send message" : "Continue in your email app"} <Send aria-hidden="true" className="size-4" /></Button>
      <p role="status" className="empty:hidden">
        {status === "handed-off" && <>Your email app should open with the message ready to send. If it doesn&apos;t, <a href={mailto} className="font-medium text-ready underline">try again</a> or write to {site.email}.</>}
        {status === "sent" && "Message sent. I'll reply by email."}
        {status === "failed" && <>Your message didn&apos;t send. <a href={mailto} className="font-medium text-ready underline">Send it by email instead</a>, or try again.</>}
      </p>
    </form>
  );
}
