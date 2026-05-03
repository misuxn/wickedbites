import { createFileRoute, Link } from "@tanstack/react-router";
import { PageShell } from "@/components/Layout";
import { PlayCircle } from "lucide-react";
import food1 from "@/assets/food1.jpg";
import food2 from "@/assets/food2.jpg";
import food3 from "@/assets/food3.jpg";
import hero from "@/assets/hero.jpg";

export const Route = createFileRoute("/shows")({
  component: Shows,
  head: () => ({
    meta: [
      { title: "TV Shows — Wicked Bites on NESN" },
      { name: "description", content: "Watch Wicked Bites full episodes and features. Saturdays 8:30am and Sundays 10pm on NESN." },
    ],
  }),
});

const episodes = [
  { title: "Boston's Best Lobster Rolls", category: "Feature", img: food1 },
  { title: "Wood-Fired Pizza Tour", category: "Full Episode", img: food2 },
  { title: "Inside the Steakhouse", category: "Feature", img: food3 },
  { title: "Burger Showdown", category: "Full Episode", img: hero },
  { title: "Coastal Maine Eats", category: "Full Episode", img: food1 },
  { title: "Chef's Table Specials", category: "Feature", img: food3 },
];

function Shows() {
  return (
    <PageShell>
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-24 pb-12">
        <span className="text-primary uppercase tracking-widest font-semibold text-sm">On NESN</span>
        <h1 className="font-display text-6xl md:text-8xl mt-3">TV Shows</h1>
        <p className="mt-6 max-w-2xl text-lg text-muted-foreground">
          Watch full episodes and short features from Wicked Bites. New episodes Saturday mornings at 8:30am and again Sunday nights at 10pm on NESN.
        </p>
      </section>

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pb-24">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {episodes.map((e) => (
            <article key={e.title} className="group relative overflow-hidden rounded-2xl border border-border bg-card shadow-card">
              <div className="aspect-video overflow-hidden">
                <img src={e.img} alt={e.title} loading="lazy" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent opacity-90" />
              <div className="absolute inset-x-0 bottom-0 p-5">
                <span className="text-xs font-bold uppercase tracking-widest text-primary">{e.category}</span>
                <h3 className="font-display text-2xl mt-1">{e.title}</h3>
              </div>
              <PlayCircle className="absolute top-4 right-4 size-10 text-primary opacity-0 group-hover:opacity-100 transition-opacity" />
            </article>
          ))}
        </div>
        <div className="mt-12 text-center">
          <Link to="/contact" className="inline-flex rounded-full bg-gradient-primary px-7 py-3.5 font-bold uppercase tracking-wide text-primary-foreground shadow-glow hover:opacity-90 transition">
            Suggest an Episode
          </Link>
        </div>
      </section>
    </PageShell>
  );
}
