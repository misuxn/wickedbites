import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "@/components/Layout";
import food3 from "@/assets/food3.jpg";

export const Route = createFileRoute("/about")({
  component: About,
  head: () => ({
    meta: [
      { title: "About — Wicked Bites" },
      { name: "description", content: "Wicked Bites is the first and longest running restaurant show in America, beginning in 1977 as the Pat Whitley Restaurant Show on Boston radio." },
    ],
  }),
});

function About() {
  return (
    <PageShell>
      <section className="relative">
        <img src={food3} alt="" loading="lazy" className="absolute inset-0 h-80 w-full object-cover opacity-30" />
        <div className="relative mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 pt-32 pb-16">
          <span className="text-primary uppercase tracking-widest font-semibold text-sm">About Us</span>
          <h1 className="font-display text-6xl md:text-8xl mt-3">Not just for gourmets.</h1>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-16 space-y-8 text-lg leading-relaxed text-muted-foreground">
        <p>
          <strong className="text-foreground">Wicked Bites</strong> is the first and longest running restaurant show in America. Beginning in 1977 as the Pat Whitley Restaurant Show on Boston radio, today Wicked Bites airs on TV three times a week on the New England Sports Network (NESN) and hosts two radio shows on WRKO AM 680.
        </p>
        <p>
          On the TV show, host <strong className="text-foreground">Scott Whitley</strong> and <strong className="text-foreground">Leigh Murphy</strong>, along with <strong className="text-foreground">Steve D'Amato</strong> and <strong className="text-foreground">Bianca Reyes</strong>, bring you directly inside the best restaurants they can find. Real unscripted spotlights of great independent local restaurants, owners, chefs, and of course their food.
        </p>
        <p>
          The most delicious half hour there is. Saturday mornings are for Wicked Bites — spend yours with us, every Saturday morning at 9:30 on NESN.
        </p>

        <div className="grid sm:grid-cols-2 gap-6 pt-8">
          <div className="rounded-2xl border border-border bg-card p-6">
            <h3 className="font-display text-2xl text-primary">Where to watch</h3>
            <p className="mt-2 text-base">Broadcast in all six New England states — plus throughout the nation on cable sports packages.</p>
          </div>
          <div className="rounded-2xl border border-border bg-card p-6">
            <h3 className="font-display text-2xl text-primary">Where to listen</h3>
            <p className="mt-2 text-base">Saturdays 5–7pm and Sundays 10am–12pm on WRKO AM 680 Boston.</p>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
