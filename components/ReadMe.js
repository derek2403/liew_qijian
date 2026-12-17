import Link from 'next/link';
import { before, contacts, education, now } from '@/data/profile';

const Entries = ({ items }) => (
  <ul className="entries">
    {items.map(([title, ...points]) => (
      <li key={title}>
        {title}
        {points.length > 0 && <ul>{points.map((point) => <li key={point}>{point}</li>)}</ul>}
      </li>
    ))}
  </ul>
);

// Shared with the phone layout in Handheld.js.
export const Soda = ({ onOpen }) => (
  <p>
    <Link href="/wins/startup-village-borneo-2026" prefetch={false} onClick={onOpen}>SODA</Link> lets a Solana wallet or
    program own addresses on other chains and sign transactions from them. Connect Phantom, approve one Solana transaction, and
    use Aave on Base, with no second wallet and no bridge. The prototype runs end to end on Solana devnet and Base Sepolia. It
    has not been audited.
  </p>
);

export const Background = () => (
  <>
    <h3>Current roles</h3>
    <Entries items={now} />
    <h3>Before that</h3>
    <Entries items={before} />
    <h3>Education</h3>
    <Entries items={education} />

    <h3>Interests</h3>
    <p>Cross-chain and protocol infrastructure, trusted execution environments, threshold cryptography, DeFi.</p>

    <h3>Outside coding</h3>
    <p>
      Basketball, travel, photography and music. My photos are on{' '}
      <a href="https://vsco.co/derek2403/gallery" target="_blank" rel="noreferrer">VSCO</a>.
    </p>
  </>
);

export default function ReadMe({ stats, isHome, onOpenSoda }) {
  const Name = isHome ? 'h1' : 'p';
  return (
    <div className="well readme">
      <div className="masthead">
        {/* eslint-disable-next-line @next/next/no-img-element -- 44px sprite, scaled by whole pixels */}
        <img src="/img/corgi.png" alt="" width={88} height={96} />
        <div>
          <Name className="name">Liew Qi Jian</Name>
          <p>Computer Science student and software builder in Malaysia</p>
        </div>
      </div>

      <p>
        I build blockchain infrastructure, secure computation, and products that make on-chain systems easier to use. Most of it
        starts at hackathons. Since 2024 I’ve won prizes or placed at {stats.wins} of them, for {stats.awards} awards in all.
      </p>
      <p>Each one is listed in Hackathon Wins. Pick a project to watch it run.</p>

      <h3>Building now</h3>
      <Soda onOpen={onOpenSoda} />

      <Background />

      <h3 id="contact">Contact</h3>
      <dl className="contacts">
        {contacts.map((c) => (
          <div key={c.label}>
            <dt>{c.label}</dt>
            <dd><a href={c.href} {...(c.href.startsWith('http') && { target: '_blank', rel: 'noreferrer' })}>{c.value}</a></dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
