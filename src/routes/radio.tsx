import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "@/components/Layout";
import { Radio as RadioIcon, Clock } from "lucide-react";

export const Route = createFileRoute("/radio")({
  component: RadioPage,
  head: () => ({
    meta: [
      { title: "Radio — Wicked Bites on WRKO AM 680" },
      { name: "description", content: "Listen to Wicked Bites Radio Saturdays 5–7pm and Sundays 10am–12pm on WRKO AM 680 Boston." },
    ],
  }),
});

function RadioPage() {
  return (
    <PageShell>
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-24 pb-16">
        <span className="text-primary uppercase tracking-widest font-semibold text-sm">On the air</span>
        <h1 className="font-display text-6xl md:text-8xl mt-3">Wicked Bites Radio</h1>
        <p className="mt-6 max-w-2xl text-lg text-muted-foreground">
          Two live shows every weekend on WRKO AM 680 Boston — talking food, restaurants, chefs and everything in between.
        </p>
      </section>

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pb-24 grid gap-6 md:grid-cols-2">
        {[
          { day: "Saturday", time: "5:00 PM — 7:00 PM" },
          { day: "Sunday", time: "10:00 AM — 12:00 PM" },
        ].map((s) => (
          <div key={s.day} className="relative overflow-hidden rounded-3xl border border-border bg-card p-10 shadow-card">
            <RadioIcon className="absolute -right-6 -top-6 size-40 text-primary/10" />
            <div className="text-primary font-bold uppercase tracking-widest text-sm">{s.day}</div>
            <h3 className="font-display text-5xl mt-2">{s.time}</h3>
            <div className="mt-6 flex items-center gap-2 text-muted-foreground">
              <Clock className="size-4" /> Live on WRKO AM 680 Boston
            </div>
            <a
              href="https://wrko.iheart.com/"
              target="_blank"
              rel="noreferrer"
              className="inline-flex mt-8 rounded-full bg-gradient-primary px-6 py-3 font-bold uppercase tracking-wide text-primary-foreground shadow-glow hover:opacity-90 transition"
            >
              Listen on WRKO
            </a>
          </div>
        ))}
      </section>
    </PageShell>
  );
}
