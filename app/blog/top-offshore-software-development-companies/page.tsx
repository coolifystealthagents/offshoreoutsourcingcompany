import fs from 'node:fs';
import path from 'node:path';
import type { ReactNode } from 'react';
import type { Metadata } from 'next';
import { Header, Footer, CTA } from '../../components';

const SLUG = 'top-offshore-software-development-companies';
const TITLE = 'Top 25 Offshore Software Development Companies';
const DESCRIPTION = 'Compare 25 providers for offshore software development companies, with service scope, buyer fit, and a checklist for choosing the right support.';
const DATE = '2026-12-18';
const SITE = 'https://offshoreoutsourcingcompany.com';
const URL = `${SITE}/blog/${SLUG}`;
const HERO = '/images/blog/2026-12-18/top-offshore-software-development-companies.webp';
const HERO_ABS = `${SITE}${HERO}`;

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: `/blog/${SLUG}` },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    type: 'article',
    url: URL,
    publishedTime: DATE,
    images: [{ url: HERO_ABS, width: 1200, height: 630, alt: TITLE }],
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: DESCRIPTION,
    images: [HERO_ABS],
  },
};

type Block =
  | { kind: 'h2'; text: string; id: string }
  | { kind: 'h3'; text: string; id: string }
  | { kind: 'p'; text: string }
  | { kind: 'ul'; items: string[] }
  | { kind: 'table'; rows: string[][] };

const slugify = (value: string) => value.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');

function parseArticle(): { blocks: Block[]; toc: { id: string; label: string }[] } {
  const raw = fs.readFileSync(path.join(process.cwd(), 'content', 'blog', `${SLUG}.md`), 'utf8');
  const text = raw.replace(/^---[\s\S]*?---\s*/, '');
  const lines = text.split('\n');
  const blocks: Block[] = [];
  const toc: { id: string; label: string }[] = [];
  let i = 0;
  while (i < lines.length) {
    const line = lines[i].replace(/\s+$/, '');
    if (!line.trim()) { i += 1; continue; }
    if (line.startsWith('# ')) { i += 1; continue; }
    if (line.startsWith('### ')) {
      const label = line.slice(4).trim();
      blocks.push({ kind: 'h3', text: label, id: slugify(label) });
      i += 1;
      continue;
    }
    if (line.startsWith('## ')) {
      const label = line.slice(3).trim();
      const id = slugify(label);
      blocks.push({ kind: 'h2', text: label, id });
      if (label.toLowerCase() !== 'references') toc.push({ id, label });
      i += 1;
      continue;
    }
    if (line.startsWith('- ')) {
      const items: string[] = [];
      while (i < lines.length && lines[i].startsWith('- ')) {
        items.push(lines[i].slice(2).trim());
        i += 1;
      }
      blocks.push({ kind: 'ul', items });
      continue;
    }
    if (line.startsWith('|')) {
      const rows: string[][] = [];
      while (i < lines.length && lines[i].trim().startsWith('|')) {
        const cells = lines[i].trim().replace(/^\|/, '').replace(/\|$/, '').split('|').map((cell) => cell.trim());
        if (!cells.every((cell) => /^:?-{3,}:?$/.test(cell))) rows.push(cells);
        i += 1;
      }
      blocks.push({ kind: 'table', rows });
      continue;
    }
    const paragraph: string[] = [];
    while (i < lines.length) {
      const next = lines[i].replace(/\s+$/, '');
      if (!next.trim() || next.startsWith('#') || next.startsWith('- ') || next.startsWith('|')) break;
      paragraph.push(next.trim());
      i += 1;
    }
    blocks.push({ kind: 'p', text: paragraph.join(' ') });
  }
  return { blocks, toc };
}

function Inline({ text }: { text: string }) {
  const nodes: ReactNode[] = [];
  const pattern = /\[([^\]]+)\]\((https?:\/\/[^)]+)\)|\*\*([^*]+)\*\*/g;
  let last = 0;
  let match: RegExpExecArray | null;
  let key = 0;
  while ((match = pattern.exec(text))) {
    if (match.index > last) nodes.push(text.slice(last, match.index));
    if (match[1] !== undefined && match[2] !== undefined) {
      nodes.push(<a key={`l${key++}`} href={match[2]}>{match[1]}</a>);
    } else if (match[3] !== undefined) {
      nodes.push(<strong key={`b${key++}`}>{match[3]}</strong>);
    }
    last = pattern.lastIndex;
  }
  if (last < text.length) nodes.push(text.slice(last));
  return <>{nodes}</>;
}

function Cell({ text }: { text: string }) {
  if (/^https?:\/\//.test(text)) return <a href={text}>{text}</a>;
  return <Inline text={text} />;
}

const banners = [
  {
    eyebrow: 'Free consultation',
    title: 'Need help comparing offshore teams?',
    copy: 'Tell us the work, tools, and handoff you need. We will help you shape a clear role brief before you compare firms.',
  },
  {
    eyebrow: 'Role planning',
    title: 'Start with one clear queue',
    copy: 'A small test role with a named checker shows how a team plans handoffs. It gives you a real sample before you scale.',
  },
  {
    eyebrow: 'Next step',
    title: 'Put your handoff in writing',
    copy: 'Write down the owner, input, output, and first check for the work. Then ask each firm how it meets that plan.',
  },
] as const;

function Banner({ index }: { index: number }) {
  const banner = banners[index];
  return (
    <aside className="top25-banner" data-article-banner={index + 1} data-owner-banner="true" aria-label={`Article consultation banner ${index + 1}`}>
      <div>
        <p className="top25-banner-eyebrow">{banner.eyebrow}</p>
        <h3>{banner.title}</h3>
        <p>{banner.copy}</p>
      </div>
      <a className="top25-banner-btn owner-sheet-banner-button" data-banner-cta="true" id={`cta-article-banner-${index + 1}-free-consultation`} href="/contact-us">Book a Free Consultation</a>
    </aside>
  );
}

function BlockView({ block }: { block: Block }) {
  if (block.kind === 'h2') return <h2 id={block.id}>{block.text}</h2>;
  if (block.kind === 'h3') return <h3 id={block.id}>{block.text}</h3>;
  if (block.kind === 'p') return <p><Inline text={block.text} /></p>;
  if (block.kind === 'ul') return <ul>{block.items.map((item, idx) => <li key={idx}><Inline text={item} /></li>)}</ul>;
  const [head, ...body] = block.rows;
  if (!head) return null;
  return (
    <div className="top25-table-wrap">
      <table className="top25-table" data-cols={head.length}>
        <thead>
          <tr>{head.map((cell, idx) => <th key={idx} scope="col"><Cell text={cell} /></th>)}</tr>
        </thead>
        <tbody>
          {body.map((row, r) => <tr key={r}>{row.map((cell, c) => <td key={c}><Cell text={cell} /></td>)}</tr>)}
        </tbody>
      </table>
    </div>
  );
}

const css = `
.top25-main{background:var(--cream);color:var(--ink)}
.top25-shell{width:min(1440px,calc(100% - 48px));margin:0 auto;padding:30px 0 64px}
.top25-hero{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,40%);gap:40px;align-items:start;margin:4px 0 40px}
.top25-eyebrow{margin:0 0 10px;color:#167c73;font-family:'DM Mono',monospace;font-size:.73rem;letter-spacing:.13em;text-transform:uppercase}
.top25-shell h1{font-family:'Newsreader',Georgia,serif;font-weight:600;font-size:clamp(2.2rem,4vw,3.4rem);line-height:1.06;letter-spacing:-.03em;margin:0 0 14px;max-width:100%}
.top25-meta{margin:0 0 14px;color:#52696b;font-size:15px}
.top25-lead{margin:0;max-width:62ch;color:#294447;font-size:18px;line-height:1.65}
.top25-hero-img{width:100%;height:auto;aspect-ratio:1200/630;object-fit:cover;border-radius:18px;border:1px solid var(--line)}
.top25-grid{display:grid;grid-template-columns:minmax(0,1fr) 320px;gap:32px;align-items:start}
.top25-article{min-width:0}
.top25-body{min-width:0}
.top25-shell h2{font-family:'Newsreader',Georgia,serif;font-weight:600;font-size:clamp(1.85rem,2.6vw,2.5rem);line-height:1.12;letter-spacing:-.025em;margin:44px 0 16px;scroll-margin-top:108px}
.top25-shell h3{font-size:1.28rem;line-height:1.25;margin:30px 0 10px;scroll-margin-top:108px;color:#102a2e}
.top25-body p{margin:0 0 18px;color:#213c40;font-size:17px;line-height:1.75}
.top25-body ul{margin:0 0 20px;padding-left:24px;display:grid;gap:8px}
.top25-body li{color:#213c40;font-size:17px;line-height:1.65}
.top25-body p a,.top25-body li a{display:inline;color:#0f766e;font-weight:600;text-decoration:underline;text-underline-offset:3px}
.top25-table-wrap{margin:18px 0 28px;border:1px solid var(--line);border-radius:12px;background:var(--paper)}
.top25-table{width:100%;max-width:100%;table-layout:fixed;border-collapse:collapse;font-size:.86rem;line-height:1.45}
.top25-table th,.top25-table td{padding:10px 11px;text-align:left;vertical-align:top;border-right:1px solid var(--line);border-bottom:1px solid var(--line);overflow-wrap:anywhere;word-break:break-word}
.top25-table th:last-child,.top25-table td:last-child{border-right:0}
.top25-table tbody tr:last-child td{border-bottom:0}
.top25-table th{background:#dff3ec;color:#102a2e;font-weight:700}
.top25-table td{color:#213c40;background:var(--paper)}
.top25-table td a{display:inline;color:#0f766e;text-decoration:underline;text-underline-offset:2px}
.top25-table[data-cols="5"] th:nth-child(1),.top25-table[data-cols="5"] td:nth-child(1){width:17%}
.top25-table[data-cols="5"] th:nth-child(2),.top25-table[data-cols="5"] td:nth-child(2){width:22%}
.top25-table[data-cols="5"] th:nth-child(3),.top25-table[data-cols="5"] td:nth-child(3){width:18%}
.top25-table[data-cols="5"] th:nth-child(4),.top25-table[data-cols="5"] td:nth-child(4){width:26%}
.top25-table[data-cols="5"] th:nth-child(5),.top25-table[data-cols="5"] td:nth-child(5){width:17%}
.top25-table[data-cols="3"] th:nth-child(1),.top25-table[data-cols="3"] td:nth-child(1){width:30%}
.top25-table[data-cols="3"] th:nth-child(2),.top25-table[data-cols="3"] td:nth-child(2){width:52%}
.top25-table[data-cols="3"] th:nth-child(3),.top25-table[data-cols="3"] td:nth-child(3){width:18%}
.top25-shell .top25-banner{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:24px;align-items:center;margin:36px 0;padding:26px 28px;border-radius:16px;border:1px solid #0b1b2b;background:#0b1b2b;color:#fff}
.top25-shell .top25-banner h3{margin:0 0 8px;color:#fff;font-size:1.45rem;line-height:1.2;letter-spacing:-.015em}
.top25-shell .top25-banner p{margin:0;color:#dbe7ee;font-size:15px;line-height:1.55}
.top25-shell .top25-banner .top25-banner-eyebrow{margin:0 0 6px;color:#f5c842;font-family:'DM Mono',monospace;font-size:12px;letter-spacing:.12em;text-transform:uppercase;font-weight:700}
.top25-banner-btn{display:inline-flex;align-items:center;justify-content:center;min-height:48px;padding:12px 22px;border:2px solid #f5c842;border-radius:999px;background:#f5c842;color:#0b1b2b;font-weight:800;font-size:15px;line-height:1.2;text-decoration:none;white-space:nowrap}
.top25-sidebar{position:sticky;top:96px;align-self:start;box-sizing:border-box;height:calc(100vh - 112px);height:calc(100dvh - 112px);max-height:calc(100dvh - 112px);overflow-y:auto;overscroll-behavior:contain;display:flex;flex-direction:column;gap:14px;padding:0 4px 4px 0}
.top25-toc-card{border:1px solid #d9e7e4;border-radius:14px;background:#fffdf8;padding:16px 18px}
.top25-side-kicker{margin:0 0 10px;color:#167c73;font-family:'DM Mono',monospace;font-size:.72rem;letter-spacing:.1em;text-transform:uppercase;font-weight:700}
.top25-toc{display:grid;gap:8px;margin:0;padding:0;list-style:none}
.top25-toc a{display:block;color:#244447;font-size:15px;line-height:1.4;text-decoration:none}
.top25-toc a:hover{color:#a83820;text-decoration:underline}
.top25-side-card{border:1px solid #d9e7e4;border-radius:14px;background:#f3f8f5;padding:16px 18px}
.top25-side-card p{margin:0 0 12px;color:#294447;font-size:14px;line-height:1.5}
.top25-side-cta{display:inline-flex;align-items:center;justify-content:center;width:100%;min-height:46px;padding:11px 16px;border:2px solid #0b1b2b;border-radius:10px;background:#0b1b2b;color:#fff;font-weight:700;font-size:15px;line-height:1.25;text-align:center;text-decoration:none}
.top25-mobile-toc{display:none;margin:0 0 24px;border:1px solid #b7cfca;border-radius:12px;background:#fffdf8;padding:12px 16px}
.top25-mobile-toc summary{font-weight:800;cursor:pointer;color:#102a2e}
.top25-mobile-toc nav{margin-top:10px}
@media (max-width:980px){
  .top25-hero{grid-template-columns:minmax(0,1fr);gap:24px}
  .top25-grid{grid-template-columns:minmax(0,1fr)}
  .top25-sidebar{display:none}
  .top25-mobile-toc{display:block}
}
@media (max-width:640px){
  .top25-shell{width:min(100% - 28px,1440px);padding:20px 0 48px}
  .top25-shell .top25-banner{grid-template-columns:1fr;padding:22px 20px}
  .top25-banner-btn{width:100%;white-space:normal}
  .top25-table{font-size:.78rem}
  .top25-table th,.top25-table td{padding:8px 7px}
}
`;

export default function Page() {
  const { blocks, toc } = parseArticle();
  const output: ReactNode[] = [];
  let h3Seen = 0;
  let topPlaced = false;
  let midPlaced = false;
  let bottomPlaced = false;
  blocks.forEach((block, index) => {
    if (!topPlaced && block.kind === 'h2') {
      output.push(<Banner key="banner-top" index={0} />);
      topPlaced = true;
    }
    if (!midPlaced && block.kind === 'h3') {
      h3Seen += 1;
      if (h3Seen === 13) {
        output.push(<Banner key="banner-mid" index={1} />);
        midPlaced = true;
      }
    }
    if (!bottomPlaced && block.kind === 'h2' && block.text === 'References') {
      output.push(<Banner key="banner-bottom" index={2} />);
      bottomPlaced = true;
    }
    output.push(<BlockView key={index} block={block} />);
  });
  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Article',
        headline: TITLE,
        description: DESCRIPTION,
        image: HERO_ABS,
        url: URL,
        mainEntityOfPage: URL,
        datePublished: DATE,
        dateModified: DATE,
        author: { '@type': 'Organization', name: 'Offshore Outsourcing Company', url: SITE },
        publisher: { '@type': 'Organization', name: 'Offshore Outsourcing Company', url: SITE },
        about: ['offshore software development', 'offshore outsourcing companies', 'provider comparison'],
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: SITE },
          { '@type': 'ListItem', position: 2, name: 'Blog', item: `${SITE}/blog` },
          { '@type': 'ListItem', position: 3, name: TITLE, item: URL },
        ],
      },
    ],
  };
  return (
    <>
      <style>{css}</style>
      <Header />
      <main id="main-content" className="top25-main">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
        <div className="top25-shell">
          <header className="owner-split-hero top25-hero">
            <div className="top25-hero-copy">
              <p className="top25-eyebrow">Philippines staffing blog</p>
              <h1>{TITLE}</h1>
              <p className="top25-meta"><time dateTime={DATE}>Published December 18, 2026</time></p>
              <p className="top25-lead">{DESCRIPTION}</p>
            </div>
            <img className="top25-hero-img" src={HERO} alt={TITLE} width="1200" height="630" />
          </header>
          <div className="top25-grid">
            <article className="top25-article">
              <details className="top25-mobile-toc">
                <summary>On this page</summary>
                <nav aria-label="Mobile table of contents">
                  <ol className="top25-toc">
                    {toc.map((item) => <li key={item.id}><a href={`#${item.id}`}>{item.label}</a></li>)}
                  </ol>
                </nav>
              </details>
              <div className="top25-body" data-article-body="true">{output}</div>
            </article>
            <aside className="top25-sidebar" aria-label="Article navigation">
              <div className="top25-toc-card">
                <p className="top25-side-kicker">On this page</p>
                <nav aria-label="Table of contents">
                  <ol className="top25-toc">
                    {toc.map((item) => <li key={item.id}><a href={`#${item.id}`}>{item.label}</a></li>)}
                  </ol>
                </nav>
              </div>
              <div className="top25-side-card">
                <p>Plan the role before you hire. Share the tasks, tools, and handoff you need.</p>
                <a className="top25-side-cta" data-sidebar-cta="true" href="/contact-us">Book a Free Consultation</a>
              </div>
            </aside>
          </div>
        </div>
        <CTA />
      </main>
      <Footer />
    </>
  );
}
