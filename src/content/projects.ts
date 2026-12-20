import type { CoverKey } from '../covers';

/** A headline figure on a card: [value, label]. */
export type Figure = readonly [value: string, label: string];

export type Project = {
  /** cover artwork in src/covers */
  cover: CoverKey;
  name: string;
  kind: string;
  line: string;
  more: string;
  figures: readonly Figure[];
  /** award line, shown in coral */
  win?: string;
  stack: string;
  live?: string;
  /** repository name under github.com/ELLA0VICTOR */
  repo: string;
};

/**
 * Selected work, in the approved order. Copy is word for word from the reference's P array.
 * Figure sources point at the README in each repo (shallow clones in ../portfolio-sources).
 */
export const projects: readonly Project[] = [
  {
    cover: 'quil',
    name: 'Quil',
    kind: 'Multi-agent web app',
    line: 'An AI sales crew for freelancers and small agencies.',
    more: "Five agents find businesses, investigate their sites, cross-check each other's findings and draft a tailored first message. Nothing goes out until you approve it in Gmail.",
    figures: [
      // src: quil/README.md:61 "A five-agent crew finds prospects, investigates their websites..."
      ['5', 'agents in the crew'],
    ],
    stack: 'Node, React, Mozaik, OpenAI Responses API, Neon',
    live: 'https://quil-xx.vercel.app',
    repo: 'quil',
  },
  {
    cover: 'quits',
    name: 'Quits',
    kind: 'Native Android app',
    line: 'Split the bill. Call it quits.',
    more: 'Split a bill across currencies, share it as a QR code, and each friend pays their share from a Solana wallet while the organizer watches the payments arrive.',
    figures: [
      // src: quits/README.md:29 "Download signed APK"; :37 "The signed Android release supports arm64-v8a and x86_64"
      ['Android', 'signed APK release'],
    ],
    stack: 'Expo, React Native, Mobile Wallet Adapter, Jupiter, CoinGecko',
    // live link provided by the owner on 2026-12-20
    live: 'https://quits-on-solana.vercel.app',
    repo: 'quits',
  },
  {
    cover: 'foresight',
    name: 'Foresight',
    kind: 'CLI, MCP server and API',
    line: 'Checks a transaction before an AI agent signs it.',
    more: 'Simulates the call on a live chain, decodes it, scores the risk and returns SIGN, REVIEW or DO NOT SIGN.',
    figures: [
      // src: foresight/README.md:558 Pharos Mainnet (1672) and Atlantic testnet (688689), plus
      //      Ethereum, Base, Polygon, BSC, Arbitrum, Optimism = 8 named networks
      ['8', 'networks supported'],
    ],
    // src: owner's CV (the brief names this as the one competition result to claim); not in the README
    win: 'One of ten winners, Pharos Agentic-Skills Hackathon',
    stack: 'TypeScript, viem, MCP, Solidity',
    // live link provided by the owner on 2026-12-20
    live: 'https://foresight-pz.vercel.app',
    repo: 'foresight',
  },
  {
    cover: 'argus',
    name: 'Argus',
    kind: 'Mobile and web app on Solana',
    line: 'Crypto has no undo. Argus gives it 24 hours.',
    more: 'A self-custodial savings vault. Large withdrawals wait a day while an AI guardian watches each one; its key can cancel and freeze, but never move funds.',
    figures: [
      // src: argus/README.md:12 badge "148 tests passing"; :146 "148 LiteSVM tests cover every instruction"
      ['148', 'tests passing'],
      // src: argus/README.md:75 "Anything else waits, 24 hours by default"
      ['24 h', 'default hold'],
    ],
    stack: 'Rust, Anchor, React, Expo, ElevenLabs',
    live: 'https://tryargus.vercel.app',
    repo: 'argus',
  },
  {
    cover: 'lab',
    name: 'Quadrotor Virtual Lab',
    kind: 'Final-year engineering project',
    line: 'A flight-control lab for engineering students.',
    more: 'A drone simulation where learners tune PID loops, add wind, payload and motor faults, and watch the response in 3D and live charts. Built to embed in a university LMS.',
    figures: [
      // src: virtual-lab/README.md:44 "Full 6-DOF Newton-Euler quadrotor dynamics with fixed-step RK4 integration at 500 Hz."
      ['6-DOF', 'Newton-Euler dynamics'],
      // src: virtual-lab/README.md:44 (same line)
      ['500 Hz', 'RK4 integration'],
    ],
    stack: 'React, TypeScript, Three.js, uPlot, Zustand',
    // Vercel project "quadrotor", deployed 2026-12-20 from virtual-lab@09a33c1 (static build output)
    live: 'https://quadrotor.vercel.app',
    repo: 'virtual-lab',
  },
  {
    cover: 'ricochet',
    name: 'Ricochet',
    kind: 'Developer tool',
    line: 'Writes the test your checkout is missing.',
    more: 'Fault-tests web apps by dropping and delaying responses, then exports a Playwright test that checks what the server actually saved. It caught double-saved records in two open-source apps.',
    figures: [
      // src: ricochet/README.md:8-12 "In two local RealWorld apps ... the server had saved two records"
      ['2', 'apps with real double writes'],
    ],
    stack: 'Node, Playwright',
    live: 'https://ricochet-site-three.vercel.app',
    repo: 'ricochet',
  },
  {
    cover: 'silo',
    name: 'Silo',
    kind: 'Onchain agent app',
    line: 'Every paid job, closed out gasless.',
    more: "An inbox for an AI agent's payments on Pharos. It reclaims money from sellers who never delivered and rates the ones who did, from the agent's own address, with sponsored transactions paying every fee.",
    figures: [
      // src: silo/README.md:325 "npm test | 17 tests" + :335 "contracts:test ... run 5 tests" = 22
      ['22', 'tests across app and contracts'],
    ],
    stack: 'TypeScript, React, viem, Solidity, Foundry',
    live: 'https://silo-on-pharos.vercel.app',
    repo: 'silo',
  },
  {
    cover: 'trove',
    name: 'Trove',
    kind: 'Web app on Sui',
    line: 'A family investing simulator that remembers how you learn.',
    more: 'Learners practise with real market prices inside limits a guardian sets, and a learning guide connects each new question to their earlier reasons and corrections.',
    figures: [
      // src: trove/README.md:77 "Trove gives learners a $1,000 simulated portfolio"
      ['$1,000', 'simulated portfolio'],
    ],
    stack: 'React, Node, Sui, Walrus, OpenAI',
    live: 'https://trove-x.vercel.app',
    repo: 'trove',
  },
  {
    cover: 'teamfare',
    name: 'Teamfare',
    kind: 'Web app with a planning agent',
    line: 'Bring your team together. Leave the admin to us.',
    more: 'A planning agent researches real venues and cites its sources. The organiser shapes the plan, a different manager approves it, and the expense record stays clean.',
    figures: [],
    stack: 'React, Fastify, SQLite, Vultr Serverless Inference, Tavily',
    live: 'https://teamfare.dixmail.xyz',
    repo: 'teamfare',
  },
  {
    cover: 'ztrace',
    name: 'ZTrace',
    kind: 'Developer tool',
    line: 'Keeps private wallet data out of public places.',
    more: 'Local privacy analysis for apps built on Zcash: it traces wallet data into logs, analytics and network calls, then tests the running app in an isolated browser.',
    figures: [],
    stack: 'TypeScript, React, Playwright',
    // live link provided by the owner on 2026-12-20
    live: 'https://ztrace-x.vercel.app',
    repo: 'ztrace',
  },
];
