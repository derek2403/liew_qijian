import projects from './projects.json';

// Newest first. `project` points at an entry in projects.json; null means there is nothing public to show.
// A win that shares its project with another one can give its own month after the project.
// `rank` drives the "Result" sort: 1 = first place or champion, 2 = second, 3 = third, 4 = finalist or prize, 5 = placed.
const entries = [
  ['ethglobal-agentic-markets-2026', 'ETHGlobal Agentic Markets', 2026, 5, ['Honorable Mention, Tachi']],
  ['bnb-bangkok-2026', 'BNB Bangkok Hackathon', 2026, 1, ['1st place, Flap']],
  ['nvidia-dgx-spark-2026', 'NVIDIA DGX Spark Hackathon', 2026, 2, ['2nd place']],
  ['token2049-origins-2026', 'Token2049 Origins', 2026, 1, ['1st place, Solana']],
  ['ethglobal-tokyo-2026', 'ETHGlobal Tokyo', 2026, 1, ['1st place, ENS']],
  ['startup-village-borneo-2026', 'Startup Village Borneo', 2026, 2, ['2nd place'], 'soda', 9],
  ['muba-2026', 'MUBA Hackathon', 2026, 5, ['Top 3–10, Gonka Router']],
  ['codex-hackathon-2026', 'Codex Hackathon', 2026, 4, ['ElevenLabs Prize']],
  ['superteam-worldcup-2026', 'Superteam Malaysia World Cup Hackathon', 2026, 3, ['3rd place']],
  ['ethglobal-new-york-2026', 'ETHGlobal New York', 2026, 1, ['1st place, Arc', '1st place, Hedera', '2nd place, World']],
  ['monad-blitz-nyc-2026', 'Monad Blitz NYC', 2026, 3, ['3rd place']],
  ['solana-network-state-2026', 'Solana Network State Spring', 2026, 5, ['Honorable Mention'], 'soda', 5],
  ['ethglobal-cannes-2026', 'ETHGlobal Cannes', 2026, 1, ['1st place, World', '1st place, Hedera', '2nd place, 0G', 'Top 10 finalist']],
  ['ethcc-0g-2026', 'ETHCC 0G Zero Coding', 2026, 1, ['Champion']],
  ['hedera-apex-2026', 'Hedera Hello Future Apex', 2026, 1, ['1st place, OpenClaw track']],
  ['ethdenver-2026', 'ETHDenver', 2026, 1, ['1st place, 0G iNFT', '2nd place, Hedera SDK', 'Canton DevTools winner']],
  ['hackmoney-2026', 'ETHGlobal HackMoney', 2026, 4, ['ENS prize pool winner']],
  ['first-movers-vietnam-2026', 'First Movers Sprint Vietnam', 2026, 1, ['1st place, DeFi']],

  ['forte-hacks-2025', 'Forte Hacks by Flow', 2025, 3, ['3rd place, Existing Codebase track']],
  ['ethonline-2025', 'ETHOnline', 2025, 1, ['1st place, Blockscout']],
  ['token2049-singapore-2025', 'Token2049 Singapore', 2025, 1, ['1st place, Celo', 'Top 5 finalist']],
  ['ethglobal-new-delhi-2025', 'ETHGlobal New Delhi', 2025, 1, ['1st place, Flow', 'Best Overall Project, Hedera']],
  ['ethtokyo-2025', 'ETHTokyo', 2025, 1, ['AI track champion', 'Finalist']],
  ['devquest-2025', 'DevQuest', 2025, 4, ['Top 10 finalist'], null, 8],
  ['iota-malaysia-2025', 'IOTA Malaysia Hackathon', 2025, 5, ['6th–10th place']],
  ['imaginehack-2025', 'ImagineHack', 2025, 1, ['Champion']],
  ['easya-ripple-singapore-2025', 'EasyA x Ripple Singapore', 2025, 2, ['2nd place']],
  ['buidl-asia-seoul-2025', 'BUIDL Asia Seoul', 2025, 1, ['Overall champion', '1st place, Gensyn', '2nd place, Nethermind', 'NEAR winner']],
  ['ethglobal-taipei-2025', 'ETHGlobal Taipei', 2025, 2, ['2nd place, 1inch', 'Celo prize pool winner']],
  ['ethglobal-trifecta-2025', 'ETHGlobal Trifecta', 2025, 2, ['2nd place, TEE track', 'Finalist']],
  ['eigen-games-2025', 'Eigen Games ETHDenver', 2025, 3, ['3rd place, Hyperbolic']],
  ['consensus-hong-kong-2025', 'Consensus Hong Kong', 2025, 3, ['3rd place, Aptos']],
  ['ethglobal-agentic-2025', 'ETHGlobal Agentic Ethereum', 2025, 2, ['2nd place, Flow']],
  ['uitm-mini-hackathon-2025', 'UiTM Mini Hackathon', 2025, 2, ['2nd place']],

  ['payhack-2024', 'PayHack', 2024, 3, ['3rd place']],
  ['ethglobal-bangkok-2024', 'ETHGlobal Bangkok', 2024, 4, ['CDP prize pool winner', 'Blockscout prize pool winner', 'Coinbase prize pool winner']],
  ['ethkl-2024', 'ETHKL', 2024, 2, ['2nd place, ICP', 'Finalist', 'Worldcoin prize pool winner', 'Scroll prize pool winner', 'ORA prize pool winner']],
  ['ethglobal-singapore-2024', 'ETHGlobal Singapore', 2024, 4, ['NEAR winner', 'Worldcoin prize pool winner']],
  ['apubcc-buildstation-2024', 'APUBCC Buildstation', 2024, 2, ['2nd place']],
  ['apubcc-devmatch-2024', 'APUBCC DevMatch', 2024, 1, ['Aptos champion']],
  ['monash-hackfest-2024', 'Monash Hackfest', 2024, 5, ['9th place']],
  ['um-dsdr-2024', 'UM DSDR', 2024, 5, ['Consolation award'], null, 8],
  ['bridg3-2024', 'Bridg3 Hackathon', 2024, 3, ['3rd place, Sui']],
  ['hackinsan-2024', 'Hackinsan', 2024, 1, ['Champion']],
  ['tarumt-international-2024', 'TARUMT International Hackathon', 2024, 5, ['Top 8']],
];

// Wins with no public project show the team and link to the organiser's announcement instead.
const teams = {
  'devquest-2025': {
    name: 'HokkienMeeIsRed',
    summary:
      'Reached the top 10 as team HokkienMeeIsRed from TAR UMT. DevQuest is the international hackathon of SLIIT CodeFest in Sri Lanka, and the 2025 edition drew nearly 300 teams from 14 countries.',
    poster: '/demos/devquest-2025.jpg',
    alt: 'DevQuest 2025 announcement of the top 10 teams, with HokkienMeeIsRed from TAR UMT among them',
    post: 'https://www.facebook.com/photo/?fbid=1292660682664400&set=a.608133564450452',
  },
  'um-dsdr-2024': {
    name: 'InsideInnovators',
    summary:
      'One of ten consolation prize winners, as team InsideInnovators, at the Data Science Digital Race. The three-day contest, run by the Universiti Malaya Data Analytics Club, covered mathematics, programming, machine learning and data analysis.',
    poster: '/demos/um-dsdr-2024.jpg',
    alt: 'DSDR 2024 announcement of the consolation prize winners, with InsideInnovators among them',
    post: 'https://www.linkedin.com/posts/datasciencedigitalrace-dsdr2024-um-ugcPost-7238510316190363648-EFLb/',
  },
};

export const wins = entries.map(([slug, event, year, rank, awards, key = slug, ownMonth], order) => {
  const project = (key && projects[key]) || null;
  const month = ownMonth || (key === slug && project?.month ? Number(project.month.slice(5)) : null);
  const team = teams[slug] || null;
  return { slug, event, year, month, rank, awards, order, project, team, poster: (project || team).poster };
});

export const winBySlug = Object.fromEntries(wins.map((w) => [w.slug, w]));
export const years = [...new Set(wins.map((w) => w.year))];
export const awardCount = wins.reduce((n, w) => n + w.awards.length, 0);
export const firstCount = wins.filter((w) => w.rank === 1).length;
