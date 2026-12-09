import fs from 'node:fs';
import path from 'node:path';
import type { ComponentType } from 'react';
import type { Metadata } from 'next';

const DATE = '2026-10-02';
const DATE_LABEL = 'October 2, 2026';
const SITE = 'https://offshoreoutsourcingcompany.com';
const IMAGE = '/philippines-operations-team.svg';

export const october2BlogPosts: Array<{slug:string; title:string; excerpt:string; service:string}> = [];

const escapeHtml = (value: string) => value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
const inline = (value: string) => escapeHtml(value)
  .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2">$1</a>')
  .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
  .replace(/\*([^*]+)\*/g, '<em>$1</em>');

function markdown(slug: string) {
  const raw = fs.readFileSync(path.join(process.cwd(), 'content', 'blog', `${slug}.md`), 'utf8')
    .replace(/^---\n[\s\S]*?\n---\n+/, '')
    .replace(/^#[^\n]+\n+/, '')
    .replace(/^\*October 2, 2026\*\s*/, '');
  const lines = raw.split(/\n/);
  let html = '';
  let list = false;
  for (const line of lines) {
    if (line.startsWith('- ')) {
      if (!list) { html += '<ul>'; list = true; }
      html += `<li>${inline(line.slice(2))}</li>`;
      continue;
    }
    if (list) { html += '</ul>'; list = false; }
    if (!line.trim()) continue;
    if (line.startsWith('### ')) html += `<h3>${inline(line.slice(4))}</h3>`;
    else if (line.startsWith('## ')) html += `<h2>${inline(line.slice(3))}</h2>`;
    else html += `<p>${inline(line)}</p>`;
  }
  if (list) html += '</ul>';
  return html;
}

export function getOctober2BlogMetadata(slug: string): Metadata {
  const post = october2BlogPosts.find((item) => item.slug === slug)!;
  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: { title: post.title, description: post.excerpt, type: 'article', url: `${SITE}/blog/${post.slug}`, publishedTime: DATE, images: [IMAGE] },
  };
}

export function renderOctober2BlogArticle(slug: string, Header: ComponentType, Footer: ComponentType, CTA: ComponentType) {
  const post = october2BlogPosts.find((item) => item.slug === slug)!;
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.title,
    description: post.excerpt,
    url: `${SITE}/blog/${post.slug}`,
    datePublished: DATE,
    author: { '@type': 'Organization', name: 'Offshore Outsourcing Company' },
    publisher: { '@type': 'Organization', name: 'Offshore Outsourcing Company', url: SITE },
  };
  return <><Header/><div className="section"><article className="container guide-article"><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}/><p className="eyebrow">Philippines staffing blog</p><h1>{post.title}</h1><div className="article-meta"><time dateTime={DATE}>Published {DATE_LABEL}</time><span>Practical staffing guide</span></div><p className="lead">{post.excerpt}</p><img src={IMAGE} alt="Philippines operations specialists reviewing a controlled workflow" width="1200" height="800" style={{ width: '100%', height: 'auto', borderRadius: '18px', margin: '24px 0' }}/><div className="article-body" dangerouslySetInnerHTML={{ __html: markdown(slug) }}/><section><h2>Discuss this operating model</h2><p>Connect this workflow to the relevant <a href={post.service}>service guide</a>, then bring the actual scope, systems, examples, and retained decisions to a <a href="/contact-us">free consultation</a>.</p></section></article><CTA/></div><Footer/></>;
}
