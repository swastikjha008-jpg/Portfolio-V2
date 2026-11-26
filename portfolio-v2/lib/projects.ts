export type Project = {
  number: string;
  slug: string;
  name: string;
  repository: string;
  description: string;
  technologies: string[];
  image: string;
  imageAlt: string;
  /** Optional architecture diagram shown as a second view in the card. */
  flow?: { src: string; alt: string; width: number; height: number };
};

export const projects: Project[] = [
  {
    number: "01",
    slug: "sol-coinflip",
    name: "Sol Coinflip",
    repository: "https://github.com/swastikjha008-jpg/sol-coinflip",
    description:
      "A Solana coin-flip betting application featuring a live animated Canvas2D ASCII and dithering engine, wallet integration, and replay-safe server-side settlement.",
    technologies: [
      "React",
      "TypeScript",
      "Vite",
      "Solana",
      "Canvas2D",
      "Solana Wallet Adapter",
      "Upstash Redis",
      "Vercel Functions",
    ],
    image: "/images/projects/sol-coinflip.webp",
    imageAlt:
      "Sol Coinflip interface: a dithered ASCII artwork behind a heads-or-tails coin, a wager input and a connect wallet button.",
  },
  {
    number: "02",
    slug: "neuroplay-lab",
    name: "NeuroPlay Lab",
    repository: "https://github.com/swastikjha008-jpg/Neuroplay-lab",
    description:
      "An AI evolution laboratory where neural-network agents learn to master games through neuroevolution, genetic algorithms, selection, and mutation.",
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Node.js",
      "Socket.IO",
      "Tailwind CSS",
      "Docker",
    ],
    image: "/images/projects/neuroplay-lab.webp",
    imageAlt:
      "NeuroPlay Lab training dashboard with generation stats, a fitness history chart and a live neural network visualization.",
    flow: {
      src: "/images/projects/neuroplay-flow.webp",
      alt: "NeuroPlay Lab training and system flow diagram: a Next.js frontend sends control events over Socket.IO to a Node.js training session running a neuroevolution loop, and receives live stats, fitness history and canvas frames back.",
      width: 1269,
      height: 952,
    },
  },
  {
    number: "03",
    slug: "webline-wallet",
    name: "WebLine Wallet",
    repository: "https://github.com/swastikjha008-jpg/WebLine---Wallet",
    description:
      "A non-custodial Ethereum wallet featuring an animated ASCII web interface, wallet connectivity, ETH balances, and send/receive functionality across Mainnet and Sepolia.",
    technologies: [
      "React",
      "TypeScript",
      "Vite",
      "wagmi",
      "viem",
      "TanStack Query",
      "Tailwind CSS",
      "Canvas2D",
    ],
    image: "/images/projects/webline-wallet.webp",
    imageAlt:
      "WebLine Wallet landing screen with an animated ASCII background and a connect wallet card.",
  },
  {
    number: "04",
    slug: "clouddev-agent",
    name: "CloudDev Agent",
    repository: "https://github.com/swastikjha008-jpg/Clouddev-agent",
    description:
      "An autonomous AI coding agent designed to work inside isolated development environments, execute developer tools, manage tasks, and stream real-time activity.",
    technologies: [
      "Next.js",
      "TypeScript",
      "Node.js",
      "Fastify",
      "Google Gemini",
      "Docker",
      "PostgreSQL",
      "Prisma",
      "WebSockets",
      "AWS",
      "Turborepo",
    ],
    image: "/images/projects/clouddev-agent.webp",
    imageAlt:
      "CloudDev workspace showing a task list, an agent chat thread and a live shell output panel.",
    flow: {
      src: "/images/projects/clouddev-flow.webp",
      alt: "CloudDev Agent system flow diagram: a Next.js frontend submits a task to a Fastify backend orchestrator, whose agent loop runs tools inside a Docker sandbox while PostgreSQL with Prisma stores state and a WebSocket event bus streams live activity back.",
      width: 1269,
      height: 952,
    },
  },
];
