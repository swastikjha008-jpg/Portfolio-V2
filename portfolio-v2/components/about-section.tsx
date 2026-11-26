import { Reveal } from "./reveal";

const focus = [
  {
    title: "Full-stack systems",
    body: "React, Next.js, TypeScript, Node.js and PostgreSQL, from the interface down to the API and real-time communication.",
  },
  {
    title: "Cloud infrastructure",
    body: "Containers, deployment and monitoring: the part of a product that begins once the code is written.",
  },
  {
    title: "AI engineering",
    body: "Agents and learning systems, like CloudDev Agent and the neuroevolution experiments in NeuroPlay Lab.",
  },
  {
    title: "Web3",
    body: "Wallets, smart contracts and replay-safe settlement on Ethereum and Solana. This is my main focus right now.",
  },
];

export function AboutSection() {
  return (
    <section id="about" aria-labelledby="about-title" className="py-20 lg:py-28">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
        <div className="border-t border-foreground pt-6 lg:pt-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-8">
              <h2
                id="about-title"
                className="font-display text-[clamp(1.9rem,4.2vw,3.6rem)] leading-[1.06] font-semibold tracking-[-0.035em] text-balance"
              >
                I like building the whole product, and understanding what runs underneath it.
              </h2>
            </div>
            <Reveal className="space-y-5 text-base leading-[1.75] text-muted lg:col-span-4">
              <p>
                I started programming with C++ in 2025, then moved into modern web development,
                backend systems and real-time applications.
              </p>
              <p>
                Since then I&apos;ve worked through the infrastructure side too: Linux, Docker,
                Kubernetes, AWS, and observability with Prometheus and Grafana.
              </p>
              <p>
                Right now I&apos;m learning Ethereum, Solana, Solidity and Rust, with the goal of
                becoming a reliable Web3 developer.
              </p>
            </Reveal>
          </div>

          <dl className="mt-16 grid gap-px border border-border bg-border sm:grid-cols-2 lg:mt-20 lg:grid-cols-4">
            {focus.map((item, i) => (
              <Reveal key={item.title} delay={i * 0.06} className="bg-background">
                <div className="h-full p-6 lg:p-7">
                  <dt className="font-display text-xl font-semibold tracking-tight">{item.title}</dt>
                  <dd className="mt-3 text-[15px] leading-relaxed text-muted">{item.body}</dd>
                </div>
              </Reveal>
            ))}
          </dl>

          <p className="mt-8 text-sm text-muted">
            First-year BCA student based in Lucknow, India.
          </p>
        </div>
      </div>
    </section>
  );
}
