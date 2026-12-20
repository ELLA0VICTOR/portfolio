export type Build = {
  name: string;
  what: string;
  stack: string;
  /** repository name under github.com/ELLA0VICTOR */
  repo: string;
};

/** "More builds": copied word for word, in order, from the reference's I array. These rows
 *  carry no figures. The one number in the section ("All 63 repositories") is in site.ts. */
export const builds: readonly Build[] = [
  {
    name: 'Cohab',
    what: 'AI models from different providers research, cross-examine and vote; code decides if they agree',
    stack: 'TypeScript, Anthropic Messages API',
    repo: 'cohab',
  },
  {
    name: 'Cairn',
    what: 'Finds repeat incidents in Jira Service Management and checks them against DORA and NIS2',
    stack: 'Atlassian Forge, Rovo',
    repo: 'cairn',
  },
  {
    name: 'Tetrad',
    what: 'Four AI agents built a service through four stages, with one dispatch per stage',
    stack: 'Claude Code, Codex, Python',
    repo: 'tetrad-sub',
  },
  {
    name: 'Snag',
    what: 'Reads critical reviews and ranks products by the problems you can live with',
    stack: 'Next.js, Gemini, OpenUI',
    repo: 'snag',
  },
  {
    name: 'Cue',
    what: 'Christmas dinner cooking steps, sent by text when each one is due',
    stack: 'Node, Hono, Postgres, iMessage',
    repo: 'cue',
  },
  {
    name: 'Kairos',
    what: 'A research desk for tokenized US stocks while Wall Street is closed',
    stack: 'React, Node, Vitest',
    repo: 'kairos',
  },
  {
    name: 'Commission',
    what: 'A conversational studio that makes event campaigns with paid creative services',
    stack: 'React, Express, OpenAI',
    repo: 'commission',
  },
  {
    name: 'Writ',
    what: 'Turns on-chain roles into NFTs you can hand over or lend',
    stack: 'Rust, NEAR, React',
    repo: 'writ',
  },
  {
    name: 'Caveat',
    what: 'Guarded DeFi swaps on Stellar with signed spending limits',
    stack: 'Rust, Soroban, React',
    repo: 'caveat',
  },
  {
    name: 'Deadletter',
    what: 'Encrypted evidence exchange with anonymous rewards on Starknet',
    stack: 'React, Starknet',
    repo: 'deadletter',
  },
  {
    name: 'Epicenter',
    what: 'Traces a lockfile to the exact compromised package release',
    stack: 'TypeScript, HydraDB',
    repo: 'epicenter',
  },
  {
    name: 'NimTopUp',
    what: 'Airtime and data, paid directly from Nimiq Pay',
    stack: 'React, Fastify, SQLite',
    repo: 'nimtopup',
  },
  {
    name: 'YieldFlow',
    what: 'Find, compare and enter stablecoin vaults in one flow',
    stack: 'React, LI.FI',
    repo: 'yield-flow',
  },
  {
    name: 'Aegis',
    what: 'A DeFi risk sentinel that pauses deposits when risk turns critical',
    stack: 'Python, GenLayer, React',
    repo: 'aegis',
  },
  {
    name: 'GEN//OS',
    what: 'Escrow that pays only when evidence meets a plain-English mandate',
    stack: 'GenLayer, React',
    repo: 'gen-os',
  },
];
