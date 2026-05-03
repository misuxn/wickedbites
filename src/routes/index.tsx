import { createFileRoute, Link } from "@tanstack/react-router";
import { PageShell } from "@/components/Layout";
import { Tv, Radio, Utensils, ArrowRight, PlayCircle } from "lucide-react";
import hero from "@/assets/hero.jpg";
import food1 from "@/assets/food1.jpg";
import food2 from "@/assets/food2.jpg";
import food3 from "@/assets/food3.jpg";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "Wicked Bites — America's Longest Running Restaurant Show" },
      {
        name: "description",
        content:
          "Wicked Bites takes you inside the best independent restaurants in New England. Watch on NESN and listen on WRKO AM 680 Boston.",
      },
    ],
  }),
});

function Index() {
  return (
    <PageShell>
      {/* HERO */}
      <section className="relative overflow-hidden">
        <img
          src={hero}
          alt="Sizzling burger cooked over open flame"
          width={1920}
          height={1280}
          className="absolute inset-0 h-full w-full object-cover opacity-60"
        />
        <div
          className="absolute inset-0"
          style={{ background: "var(--gradient-hero)" }}
        />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-32 md:py-48">
          <span className="inline-block px-4 py-1.5 rounded-full border border-primary/40 bg-primary/10 text-primary text-xs font-bold uppercase tracking-widest mb-6">
            Since 1977 · NESN · WRKO 680
          </span>
          <h1 className="font-display text-6xl md:text-8xl lg:text-9xl leading-none text-foreground max-w-4xl">
            A taste of <span className="text-gradient">New England</span>,
            unscripted.
          </h1>
          <p className="mt-6 max-w-xl text-lg text-muted-foreground">
            America's first and longest running restaurant show. Real spotlights of
            the great independent restaurants, owners, chefs, and food that make
            New England delicious.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              to="/shows"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-primary text-primary-foreground px-7 py-3.5 font-bold uppercase tracking-wide shadow-glow hover:opacity-90 transition"
            >
              <PlayCircle className="size-5" /> Watch Episodes
            </Link>
            <Link
              to="/radio"
              className="inline-flex items-center gap-2 rounded-full border border-border bg-card/50 backdrop-blur px-7 py-3.5 font-bold uppercase tracking-wide text-foreground hover:border-primary transition"
            >
              <Radio className="size-5" /> Listen Live
            </Link>
          </div>
        </div>
      </section>

      {/* AIR TIMES */}
      <section className="border-y border-border bg-card">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 grid gap-8 md:grid-cols-3">
          {[
            {
              icon: Tv,
              title: "TV Show",
              lines: ["Saturdays 8:30am", "Sundays 10pm", "on NESN"],
            },
            {
              icon: Radio,
              title: "Saturday Radio",
              lines: ["5pm — 7pm", "WRKO AM 680", "Boston"],
            },
            {
              icon: Radio,
              title: "Sunday Radio",
              lines: ["10am — 12pm", "WRKO AM 680", "Boston"],
            },
          ].map((c) => (
            <div key={c.title} className="flex items-start gap-5">
              <div className="size-14 shrink-0 rounded-2xl bg-gradient-primary flex items-center justify-center shadow-glow">
                <c.icon className="size-6 text-primary-foreground" />
              </div>
              <div>
                <h3 className="font-display text-2xl text-primary">{c.title}</h3>
                <div className="text-sm text-muted-foreground mt-1 space-y-0.5">
                  {c.lines.map((l) => (
                    <div key={l}>{l}</div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* WHAT IT IS */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-24 grid gap-12 lg:grid-cols-2 items-center">
        <div>
          <span className="text-primary font-semibold uppercase tracking-widest text-sm">
            About the show
          </span>
          <h2 className="font-display text-5xl md:text-6xl mt-3 mb-6">
            Not just for gourmets.
          </h2>
          <p className="text-muted-foreground text-lg leading-relaxed">
            Wicked Bites is a fun, entertaining look at the food industry — from
            small sandwich and pizza shops to gourmet restaurants and everything in
            between. Real, unscripted spotlights of the people behind the plates.
          </p>
          <p className="text-muted-foreground text-lg leading-relaxed mt-4">
            Hosts <span className="text-foreground font-semibold">Scott Whitley</span>,{" "}
            <span className="text-foreground font-semibold">Leigh Murphy</span>,{" "}
            <span className="text-foreground font-semibold">Steve D'Amato</span> and{" "}
            <span className="text-foreground font-semibold">Bianca Reyes</span> bring you
            inside New England's best kitchens.
          </p>
          <Link
            to="/about"
            className="inline-flex items-center gap-2 mt-8 text-primary font-bold uppercase tracking-wide hover:gap-3 transition-all"
          >
            Read our story <ArrowRight className="size-4" />
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <img src={food1} alt="Lobster roll" loading="lazy" width={1024} height={1024} className="rounded-2xl shadow-card aspect-square object-cover translate-y-8" />
          <img src={food2} alt="Wood-fired pizza" loading="lazy" width={1024} height={1024} className="rounded-2xl shadow-card aspect-square object-cover" />
          <img src={food3} alt="Chef plating" loading="lazy" width={1024} height={1024} className="rounded-2xl shadow-card aspect-square object-cover col-span-2" />
        </div>
      </section>

      {/* STATS */}
      <section className="bg-card border-y border-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 grid gap-8 sm:grid-cols-3 text-center">
          {[
            { n: "47+", l: "Years on air" },
            { n: "6", l: "New England states" },
            { n: "90K", l: "Followers" },
          ].map((s) => (
            <div key={s.l}>
              <div className="font-display text-6xl md:text-7xl text-gradient">{s.n}</div>
              <div className="mt-2 uppercase text-sm tracking-widest text-muted-foreground">{s.l}</div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-24 text-center">
        <Utensils className="size-10 text-primary mx-auto mb-6" />
        <h2 className="font-display text-5xl md:text-6xl">
          Got a restaurant we should bite?
        </h2>
        <p className="mt-4 text-muted-foreground text-lg max-w-2xl mx-auto">
          Suggest a spot, partner with the show, or say hello — we read every message.
        </p>
        <Link
          to="/contact"
          className="inline-flex items-center gap-2 mt-8 rounded-full bg-gradient-primary text-primary-foreground px-8 py-4 font-bold uppercase tracking-wide shadow-glow hover:opacity-90 transition"
        >
          Contact the Show <ArrowRight className="size-5" />
        </Link>
      </section>
    </PageShell>
  );
}
