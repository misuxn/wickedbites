import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "@/components/Layout";
import { useState } from "react";
import { Mail, MapPin } from "lucide-react";

export const Route = createFileRoute("/contact")({
  component: Contact,
  head: () => ({
    meta: [
      { title: "Contact — Wicked Bites" },
      { name: "description", content: "Get in touch with Wicked Bites — suggestions, advertising and general inquiries." },
    ],
  }),
});

function Contact() {
  const [sent, setSent] = useState(false);
  return (
    <PageShell>
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-24 pb-16">
        <span className="text-primary uppercase tracking-widest font-semibold text-sm">Say hello</span>
        <h1 className="font-display text-6xl md:text-8xl mt-3">Contact Us</h1>
      </section>

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pb-24 grid gap-10 lg:grid-cols-5">
        <div className="lg:col-span-2 space-y-6">
          <div className="rounded-2xl border border-border bg-card p-6 flex items-start gap-4">
            <Mail className="size-6 text-primary shrink-0 mt-1" />
            <div>
              <h3 className="font-display text-xl">General & Advertising</h3>
              <p className="text-muted-foreground text-sm mt-1">Drop us a line via the form and we'll route it to the right team.</p>
            </div>
          </div>
          <div className="rounded-2xl border border-border bg-card p-6 flex items-start gap-4">
            <MapPin className="size-6 text-primary shrink-0 mt-1" />
            <div>
              <h3 className="font-display text-xl">Boston, MA</h3>
              <p className="text-muted-foreground text-sm mt-1">Broadcasting across all six New England states.</p>
            </div>
          </div>
        </div>

        <form
          onSubmit={(e) => { e.preventDefault(); setSent(true); }}
          className="lg:col-span-3 rounded-2xl border border-border bg-card p-8 space-y-5"
        >
          <div className="grid gap-5 sm:grid-cols-2">
            <Field label="Name" name="name" required />
            <Field label="Email" name="email" type="email" required />
          </div>
          <div>
            <label className="block text-sm font-semibold uppercase tracking-wide text-muted-foreground mb-2">Subject</label>
            <select className="w-full bg-background border border-border rounded-lg px-4 py-3 focus:border-primary outline-none">
              <option>General Information</option>
              <option>Suggestion</option>
              <option>Advertising Info</option>
              <option>Other</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-semibold uppercase tracking-wide text-muted-foreground mb-2">Message</label>
            <textarea required rows={6} className="w-full bg-background border border-border rounded-lg px-4 py-3 focus:border-primary outline-none resize-none" />
          </div>
          <button
            type="submit"
            className="w-full sm:w-auto rounded-full bg-gradient-primary px-8 py-3.5 font-bold uppercase tracking-wide text-primary-foreground shadow-glow hover:opacity-90 transition"
          >
            {sent ? "Message Sent ✓" : "Send Message"}
          </button>
        </form>
      </section>
    </PageShell>
  );
}

function Field({ label, name, type = "text", required }: { label: string; name: string; type?: string; required?: boolean }) {
  return (
    <div>
      <label className="block text-sm font-semibold uppercase tracking-wide text-muted-foreground mb-2">{label}</label>
      <input
        name={name}
        type={type}
        required={required}
        className="w-full bg-background border border-border rounded-lg px-4 py-3 focus:border-primary outline-none"
      />
    </div>
  );
}
