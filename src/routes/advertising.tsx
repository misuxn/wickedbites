import { createFileRoute, Link } from "@tanstack/react-router";
import { PageShell } from "@/components/Layout";
import { Check } from "lucide-react";

export const Route = createFileRoute("/advertising")({
  component: Advertising,
  head: () => ({
    meta: [
      { title: "Advertising — Wicked Bites" },
      { name: "description", content: "Reach hungry New England audiences across TV and radio with Wicked Bites." },
    ],
  }),
});

const perks = [
  "Six-state New England TV reach on NESN",
  "Loyal radio audience on WRKO AM 680 Boston",
  "Authentic, unscripted restaurant features",
  "Social audience of 90K+ engaged foodies",
  "Custom features, sponsorships and on-location segments",
];

function Advertising() {
  return (
    <PageShell>
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-24 pb-16">
        <span className="text-primary uppercase tracking-widest font-semibold text-sm">Partner with us</span>
        <h1 className="font-display text-6xl md:text-8xl mt-3 max-w-4xl">
          Put your brand <span className="text-gradient">on the menu</span>.
        </h1>
        <p className="mt-6 max-w-2xl text-lg text-muted-foreground">
          From small local shops to national brands, Wicked Bites delivers your message to New England's most engaged food audience — across TV, radio and social.
        </p>
      </section>

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pb-24 grid gap-10 lg:grid-cols-2 items-center">
        <ul className="space-y-4">
          {perks.map((p) => (
            <li key={p} className="flex items-start gap-3 rounded-xl border border-border bg-card p-5">
              <span className="mt-0.5 inline-flex size-7 shrink-0 items-center justify-center rounded-full bg-gradient-primary">
                <Check className="size-4 text-primary-foreground" />
              </span>
              <span className="text-foreground">{p}</span>
            </li>
          ))}
        </ul>
        <div className="rounded-3xl border border-border bg-gradient-primary p-10 text-primary-foreground shadow-glow">
          <h3 className="font-display text-4xl">Ready to talk?</h3>
          <p className="mt-3 opacity-90">Get media kits, rates and custom integration ideas.</p>
          <Link to="/contact" className="inline-flex mt-6 rounded-full bg-background text-foreground px-6 py-3 font-bold uppercase tracking-wide hover:opacity-90 transition">
            Request Info
          </Link>
        </div>
      </section>
    </PageShell>
  );
}
