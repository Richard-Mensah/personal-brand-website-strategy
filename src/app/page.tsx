import Image from "next/image";
import { db } from "@/db";
import { sql } from "drizzle-orm";

export const dynamic = "force-dynamic";

const pillars = [
  "AI Systems Engineering",
  "Climate Intelligence",
  "Youth Leadership & Mentorship",
  "Ethical AI & Policy",
];

const publications = [
  {
    title: "AI & Data Science",
    text: "Research on predictive modeling, decision intelligence, and deployment-ready analytics systems for institutions.",
  },
  {
    title: "AI & Climate Change",
    text: "Climate risk analytics frameworks for adaptation, resilience planning, and evidence-led sustainability decisions.",
  },
  {
    title: "Youth Development & Leadership",
    text: "Designing leadership pipelines that combine technical capability with entrepreneurial and social impact execution.",
  },
  {
    title: "Policy & Ethics",
    text: "Advancing responsible AI governance, inclusion, and policy mechanisms that support equitable development outcomes.",
  },
];

const sdgImpact = [
  { id: "SDG 4", name: "Quality Education", note: "AI and analytics capacity-building programs." },
  { id: "SDG 8", name: "Decent Work", note: "Future-of-work pathways for youth and professionals." },
  { id: "SDG 13", name: "Climate Action", note: "Data systems for climate adaptation and resilience." },
  { id: "SDG 17", name: "Partnerships", note: "Global collaboration across Ghana, UK, and India." },
];

export default async function HomePage() {
  await db.execute(sql`select 1`);

  return (
    <main className="relative overflow-x-clip">
      <div className="pointer-events-none absolute inset-0 sdg-mesh opacity-55" />

      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#050b1a]/85 backdrop-blur-xl">
        <nav className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-3">
            <Image src="/images/sdg-wheel.svg" alt="SDG logo" width={30} height={30} />
            <p className="text-sm font-semibold tracking-[0.16em] text-cyan-100">RICHARD MENSAH</p>
          </div>
          <div className="hidden gap-5 text-sm text-slate-300 md:flex">
            <a href="#about" className="hover:text-white">About</a>
            <a href="#research" className="hover:text-white">Research</a>
            <a href="#impact" className="hover:text-white">SDG Impact</a>
            <a href="#contact" className="hover:text-white">Contact</a>
          </div>
        </nav>
      </header>

      <section className="mx-auto grid min-h-[92vh] w-full max-w-6xl items-center gap-10 px-6 py-16 md:grid-cols-[1.15fr_0.85fr]">
        <div>
          <p className="reveal inline-block rounded-full border border-cyan-200/35 bg-cyan-400/10 px-4 py-1 text-xs tracking-[0.16em] text-cyan-100">
            AI • LEADERSHIP • ENTREPRENEURSHIP • SOCIAL IMPACT
          </p>
          <h1 className="reveal mt-6 text-4xl font-semibold leading-tight text-white md:text-6xl">
            Building Intelligent Systems for Global Development and SDG Transformation.
          </h1>
          <p className="reveal mt-6 max-w-2xl text-lg text-slate-300">
            I am Richard Mensah — an AI & Data Science professional advancing research, leadership, and scalable innovation ecosystems for climate resilience, youth empowerment, and institution-wide impact.
          </p>

          <div className="reveal mt-8 flex flex-wrap gap-4">
            <a href="#research" className="rounded-xl bg-cyan-300 px-6 py-3 font-medium text-slate-950 hover:bg-cyan-200">
              Explore My Work
            </a>
            <a href="#impact" className="rounded-xl border border-white/25 bg-white/5 px-6 py-3 font-medium text-white hover:bg-white/10">
              View SDG Contributions
            </a>
          </div>

          <div className="mt-8 flex items-center gap-3 text-sm text-slate-300">
            <Image src="/images/sdg-wheel.svg" alt="SDG wheel" width={26} height={26} />
            <span>Aligned with the Sustainable Development Goals</span>
          </div>
        </div>

        <div className="sdg-border float-soft rounded-3xl p-[1px]">
          <div className="glass rounded-3xl p-5">
            <Image
              src="/images/richard-mensah.jpg"
              alt="Richard Mensah portrait"
              width={720}
              height={900}
              className="h-auto w-full rounded-2xl object-cover"
              priority
            />
            <div className="mt-4 rounded-2xl border border-white/10 bg-slate-900/55 p-4">
              <p className="text-sm font-semibold text-white">Richard Mensah</p>
              <p className="text-sm text-slate-300">AI & Data Scientist • Leadership Strategist</p>
            </div>
          </div>
        </div>
      </section>

      <section id="about" className="mx-auto w-full max-w-6xl px-6 py-6">
        <div className="glass rounded-3xl p-8 md:p-10">
          <p className="text-xs tracking-[0.2em] text-cyan-200">ABOUT</p>
          <h2 className="mt-3 text-3xl font-semibold text-white md:text-4xl">
            From Ghana to global innovation ecosystems.
          </h2>
          <p className="mt-5 max-w-4xl leading-relaxed text-slate-300">
            My work connects AI research, leadership development, and entrepreneurship into one mission: build systems that solve real societal challenges. Across education, climate, and workforce transformation, I focus on practical intelligence tools that empower people and institutions to make better long-term decisions.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            {pillars.map((pillar) => (
              <span key={pillar} className="rounded-xl border border-cyan-300/25 bg-cyan-500/10 px-3 py-2 text-sm text-cyan-50">
                {pillar}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section id="research" className="mx-auto w-full max-w-6xl px-6 py-16">
        <p className="text-xs tracking-[0.2em] text-cyan-200">RESEARCH & PUBLICATIONS</p>
        <h2 className="mt-3 text-3xl font-semibold text-white md:text-4xl">
          A living <span className="sdg-text">intellectual ecosystem</span>, not a static portfolio.
        </h2>

        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {publications.map((item) => (
            <article key={item.title} className="glass rounded-2xl p-6">
              <h3 className="text-xl font-semibold text-white">{item.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-300">{item.text}</p>
              <div className="mt-4 text-xs text-cyan-200">Abstract • Working Papers • Case Studies</div>
            </article>
          ))}
        </div>
      </section>

      <section id="impact" className="mx-auto w-full max-w-6xl px-6 py-8">
        <div className="sdg-border rounded-3xl p-[1px]">
          <div className="glass rounded-3xl p-8 md:p-10">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="text-xs tracking-[0.2em] text-cyan-200">SDG IMPACT</p>
                <h2 className="mt-3 text-3xl font-semibold text-white md:text-4xl">My contribution to the SDGs</h2>
              </div>
              <Image src="/images/sdg-wheel.svg" alt="SDG logo" width={58} height={58} />
            </div>

            <div className="mt-8 grid gap-4 md:grid-cols-2">
              {sdgImpact.map((item) => (
                <div key={item.id} className="rounded-2xl border border-white/15 bg-slate-900/45 p-5">
                  <p className="text-xs font-semibold tracking-[0.14em] text-cyan-200">{item.id}</p>
                  <p className="mt-1 text-lg font-semibold text-white">{item.name}</p>
                  <p className="mt-2 text-sm text-slate-300">{item.note}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="contact" className="mx-auto w-full max-w-6xl px-6 pb-24 pt-16">
        <div className="glass rounded-3xl p-10">
          <p className="text-xs tracking-[0.2em] text-cyan-200">CONTACT & COLLABORATION</p>
          <h2 className="mt-3 max-w-3xl text-3xl font-semibold text-white md:text-4xl">
            Let&apos;s build AI systems, policy ideas, and partnerships that deliver measurable global impact.
          </h2>
          <div className="mt-7 flex flex-wrap gap-4">
            <a href="mailto:richard@example.com" className="rounded-xl bg-cyan-300 px-6 py-3 font-medium text-slate-950 hover:bg-cyan-200">
              Collaborate with Me
            </a>
            <a href="#research" className="rounded-xl border border-white/25 bg-white/5 px-6 py-3 font-medium text-white hover:bg-white/10">
              Read Research Themes
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
