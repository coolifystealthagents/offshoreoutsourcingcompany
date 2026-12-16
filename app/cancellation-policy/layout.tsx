import type { ReactNode } from 'react';

export default function SectionLayout({ children }: { children: ReactNode }) {
  return <><style>{"html:root body :is(h1,h2,h3):not(#unused-title),html:root body :is(h1,h2,h3):not(#unused-title) :is(em,strong,span:not([aria-hidden])){font-family:Studio, Arial, sans-serif!important}\nmain h1{text-wrap:balance;word-break:normal;overflow-wrap:break-word;hyphens:manual}\nmain :is(p,li,blockquote,table,summary,figcaption){font-family:Studio, Arial, sans-serif!important}\nmain :is(img,video){max-width:100%}\n"}</style>{children}</>;
}
