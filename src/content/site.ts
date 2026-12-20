/** Site-wide copy and links, word for word from the reference. */
export const site = {
  name: 'Victor Ella',
  url: 'https://victor-ella.vercel.app',
  email: 'kolevella@gmail.com',
  github: 'https://github.com/ELLA0VICTOR',
  linkedin: 'https://www.linkedin.com/in/victor-ella-8737ab244',
  x: 'https://x.com/Viktor_ella_',
  // src: GitHub API users/ELLA0VICTOR "public_repos": 63 (checked 2026-12-20)
  repoCount: 63,
} as const;

export const ghRepo = (repo: string) => `${site.github}/${repo}`;

export const nav = [
  { href: '#work', label: 'Work' },
  { href: '#index', label: 'Index' },
  { href: '#about', label: 'About' },
  { href: '#contact', label: 'Contact' },
] as const;

export const facts = [
  { term: 'Based in', detail: 'Abuja, Nigeria' },
  {
    term: 'Education',
    detail: 'B.Eng. Mechatronics Engineering, Federal University of Technology, Minna, 2021 to 2026',
  },
  { term: 'Languages', detail: 'English (fluent)' },
] as const;

export const stack = [
  { group: 'Programming languages', items: 'TypeScript, Python, Rust, Solidity' },
  { group: 'Frontend and mobile', items: 'React, Next.js, Three.js, Tailwind CSS, Expo and React Native' },
  { group: 'Backend', items: 'Node.js, Fastify, Hono, Express, PostgreSQL, SQLite, Docker' },
  { group: 'AI and agents', items: 'Claude, OpenAI and Gemini APIs, MCP servers, tool calling, multi-agent workflows' },
  { group: 'Chains', items: 'Solana with Anchor, EVM, Sui, NEAR, Starknet, Stellar with Soroban' },
] as const;
