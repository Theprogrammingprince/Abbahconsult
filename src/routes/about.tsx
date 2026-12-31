import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Brain, Compass, Network, Target, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About | Abbah Consulting" },
      {
        name: "description",
        content:
          "Founded August 2025. Meet the team behind Abbah Consulting: economics, UX, and systems engineering working as one strategic brain.",
      },
      { property: "og:title", content: "About Abbah Consulting" },
      {
        property: "og:description",
        content:
          "Three founders. Three disciplines. One firm built for Nigerian MSMEs and startups.",
      },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <>
      {/* HERO */}
      <section className="relative bg-hero">
        <div className="absolute inset-0 grid-lines opacity-60 pointer-events-none" />
        <div className="relative mx-auto max-w-7xl px-6 lg:px-10 pt-24 pb-20 lg:pt-32">
          <div className="text-xs uppercase tracking-widest text-gold">About us</div>
          <h1 className="mt-3 font-display text-5xl lg:text-7xl max-w-4xl text-balance">
            A consulting firm built the way our clients wish consulting firms were built.
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-muted-foreground">
            Founded in August 2025, Abbah Consulting exists because Nigerian founders deserve advisory partners
            who actually understand their world, not slide-deck tourists.
          </p>
        </div>
      </section>

      {/* ORIGIN */}
      <section className="mx-auto max-w-7xl px-6 lg:px-10 py-24">
        <div className="grid lg:grid-cols-12 gap-12">
          <div className="lg:col-span-4">
            <div className="text-xs uppercase tracking-widest text-gold">The origin</div>
            <h2 className="mt-3 font-display text-3xl lg:text-4xl">Why we exist.</h2>
          </div>
          <div className="lg:col-span-8 space-y-5 text-lg text-muted-foreground text-pretty">
            <p>
              Walk into most consulting engagements in Nigeria and you'll meet someone who has read the playbook,
              but never had to run a business under load-shedding, FX shocks, and customers who pay in tranches.
            </p>
            <p>
              We started Abbah Consulting because we kept seeing the same gap: ambitious operators with real businesses,
              and advisors handing them generic frameworks built for someone else's market.
            </p>
            <p className="text-foreground">
              We built a firm that thinks first, talks second, and stays in the room until the strategy actually works.
            </p>
          </div>
        </div>
      </section>

      {/* TEAM */}
      <section className="border-y border-border/60 bg-card/30">
        <div className="mx-auto max-w-[1050px] px-6 lg:px-10 py-24">
          <div className="text-xs uppercase tracking-widest text-gold">The team</div>
          <h2 className="mt-3 font-display text-3xl lg:text-5xl max-w-3xl text-balance">
            Three disciplines, one team
          </h2>

          <div className="mt-14 grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch max-w-[1008px] mx-auto">
            {team.map((m) => (
              <article
                key={m.name}
                className="team-card relative h-[620px] rounded-2xl border border-border/60 bg-background/40 overflow-hidden flex flex-col"
              >
                {m.image ? (
                  <div className="team-photo-container w-full max-w-[280px] lg:max-w-[320px] aspect-square mx-auto overflow-hidden">
                    <img
                      src={m.image}
                      alt={m.name}
                      className={`team-photo w-full h-full object-cover object-top ${m.photoClass ?? ""}`}
                    />
                  </div>
                ) : (
                  <div className="w-full max-w-[280px] lg:max-w-[320px] aspect-square mx-auto bg-teal-gradient text-secondary-foreground grid place-items-center font-display text-6xl">
                    {m.initials}
                  </div>
                )}
                <div className="p-7 pb-20 flex flex-col flex-1">
                  <div className="font-display text-xl leading-tight">{m.name}</div>
                  <div className="text-xs uppercase tracking-widest text-foreground/70 mt-1">
                    {m.role}
                  </div>
                  <p className="mt-5 text-sm font-medium text-foreground/90">{m.value}</p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {m.expertise.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-gold/30 bg-gold/10 px-3 py-1 text-xs text-foreground/85"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <details className="team-bio-toggle group">
                    <summary className="team-bio-summary cursor-pointer list-none [&::-webkit-details-marker]:hidden text-sm font-medium text-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/70 rounded-sm">
                      <span className="group-open:hidden">Read bio</span>
                      <span className="hidden group-open:inline">Close bio</span>
                    </summary>
                    <div className="team-bio-content space-y-3 text-sm leading-relaxed text-foreground/85 text-pretty">
                      {m.bio.map((p, j) => (
                        <p key={j}>{p}</p>
                      ))}
                    </div>
                  </details>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* STRATEGIC ORIENTATION */}
      <section className="mx-auto max-w-7xl px-6 lg:px-10 py-28">
        <div className="text-xs uppercase tracking-widest text-gold">Our strategic orientation</div>
        <h2 className="mt-3 font-display text-3xl lg:text-5xl max-w-3xl text-balance">
          The four principles every engagement is built on.
        </h2>

        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {orientation.map((o, i) => (
            <motion.div
              key={o.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="rounded-2xl border border-border/60 bg-card/50 p-7 hover:border-gold/40 transition-colors"
            >
              <div className="h-11 w-11 rounded-xl bg-gold-gradient text-primary-foreground grid place-items-center shadow-gold">
                <o.icon className="h-5 w-5" />
              </div>
              <h3 className="mt-5 font-display text-xl">{o.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground text-pretty">{o.body}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-7xl px-6 lg:px-10 pb-28">
        <div className="relative overflow-hidden rounded-3xl border border-border/60 bg-card/60 p-10 lg:p-14 shadow-elevated">
          <div className="absolute inset-0 bg-hero opacity-80 pointer-events-none" />
          <div className="relative flex flex-col lg:flex-row gap-6 items-start lg:items-center justify-between">
            <div>
              <h3 className="font-display text-2xl lg:text-4xl text-balance">
                Want to put us to work on your problem?
              </h3>
              <p className="mt-3 text-muted-foreground max-w-xl">
                Tell us what you're trying to do and what's getting in the way.
              </p>
            </div>
            <Button asChild size="lg" className="bg-gold-gradient text-primary-foreground shadow-gold hover:opacity-90">
              <Link to="/contact">
                Book a consultation <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}

const team = [
  {
    name: "Abbah Mohammed",
    initials: "AM",
    image: "/team/abbah.jpg",
    role: "Founder · Data Analyst & Investment Manager",
    value: "Brings clarity and commercial conviction to high-stakes decisions.",
    expertise: ["Data analyst", "Investment management", "Applied analytics"],
    bio: [
      "A data analyst and investment manager focused on intelligence-led decision-making, financial strategy, and applied analytics.",
      "His work centres on structuring data into actionable intelligence that supports investment decisions, risk assessment, and long-term strategic planning.",
      "With a background in economics, investment management, and advanced data analysis, he brings analytical depth, strategic clarity, and commercial insight to complex business and policy challenges.",
    ],
  },
  {
    name: "Valiant Obaloluwa",
    initials: "VO",
    image: "/team/valiant.jpg",
    photoClass: "team-photo-valiant",
    role: "Co-Founder · UI/UX Designer",
    value: "Turns complex information into experiences clients can actually use.",
    expertise: ["UI/UX designer", "Design thinking", "Product strategy"],
    bio: [
      "A UI/UX designer specialising in clear, intuitive, and intelligence-driven digital interfaces.",
      "He focuses on how users interact with data, systems, and platforms, ensuring complex information is translated into accessible, usable, decision-oriented experiences.",
      "His approach combines design thinking, usability, and product strategy to support clarity, adoption, and impact.",
    ],
  },
  {
    name: "Ubong-Abasi Inyang",
    initials: "UI",
    image: "/team/ubong.jpg",
    role: "Co-Founder · Aeronautic Engineer",
    value: "Engineers reliable systems out of messy operational realities.",
    expertise: ["Aeronautic engineer", "Systems thinking", "Operational analysis"],
    bio: [
      "An aeronautic engineer with a strong focus on systems thinking, operational analysis, and technical strategy.",
      "He brings engineering discipline, reliability modelling, and process optimisation into complex problem environments.",
      "His expertise supports the design of resilient systems, efficient operations, and scalable solutions where precision and performance are critical.",
    ],
  },
];

const orientation = [
  {
    icon: Brain,
    title: "Intelligence-first",
    body: "Every recommendation is grounded in evidence, research, and structured analysis.",
  },
  {
    icon: Compass,
    title: "Strategy-oriented",
    body: "We build clear paths from current reality to defined business outcomes.",
  },
  {
    icon: Network,
    title: "Systems-aware",
    body: "We design for the operational realities of running a business in your market.",
  },
  {
    icon: Target,
    title: "Built for complex decisions",
    body: "High-stakes, high-ambiguity environments are exactly where we work best.",
  },
];
