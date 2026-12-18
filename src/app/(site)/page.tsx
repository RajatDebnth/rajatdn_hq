import type { Metadata } from "next";
import Link from "next/link";

import { ArticleCard } from "@/components/cards/article-card";
import { JsonLd } from "@/components/seo/json-ld";
import { Container } from "@/components/ui/container";
import { BriefcaseIcon, FuelerIcon, GitHubIcon, LinkedInIcon } from "@/components/ui/icons";
import { siteConfig } from "@/config/site";
import { getPublishedArticles } from "@/lib/content/blog";
import { createPageMetadata } from "@/lib/metadata/create-page-metadata";
import { createWebPageStructuredData } from "@/lib/seo/structured-data";

const homepageDescription = "Rajat Debnath — AI Engineer focused on building practical AI systems, workflow automation, and business intelligence around real operational problems.";

export const metadata: Metadata = createPageMetadata({ title: "AI Engineer", description: homepageDescription, path: "/" });

export default function Home() {
  const articles = getPublishedArticles().slice(0, 5);
  return <>
    <JsonLd data={createWebPageStructuredData({ name: "Rajat Debnath — AI Engineer", description: homepageDescription, path: "/" })} />
    <Container className="reading-width py-12 sm:py-16">
      <section aria-labelledby="intro-title">
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-[var(--foreground)]" id="intro-title">
          Hi, myself Rajat 👋
        </h1>
        <div className="mt-5 space-y-4 text-sm sm:text-[0.9375rem] leading-relaxed">
          <p className="text-[var(--foreground)]">
            Most businesses don&apos;t need more technology — they need better ways to get work done. As an <span className="inline-pill">AI Engineer</span> based in Agartala, Tripura, I explore how AI solves real operational problems through practical <span className="inline-pill">AI systems</span>, <span className="inline-pill">workflow automation</span>, and <span className="inline-pill">business intelligence</span>.
          </p>
          <p className="text-[var(--muted)]">
            My approach is simple: understand the business requirement first, find where technology creates measurable value, reduce repetitive manual work across disconnected processes, and turn operational data into clear decisions.
          </p>
          <p className="text-[var(--muted)]">
            I started in software development at <span className="font-medium text-[var(--foreground)]">Yupcha</span>, later worked on industrial smart-meter data processing and operational reporting at <span className="font-medium text-[var(--foreground)]">Techno Electric &amp; Engineering Co. Ltd.</span>, and now build production AI products as an AI Engineer at <span className="font-medium text-[var(--foreground)]">Kyma AI Innovations</span>. Alongside this, I build technology-driven businesses and explore where applied AI creates real commercial value.
          </p>
          <p className="text-[var(--muted)]">
            I share what I build, explore, and learn in public — spanning AI agents, operational intelligence, emerging business opportunities, and occasional experiments in areas like computer vision and edge AI.
          </p>
          <p className="text-[var(--muted)]">
            Always happy to connect, exchange ideas, and explore what we can build together.
          </p>
        </div>
        <div className="mt-8 flex items-center gap-3">
          <a
            aria-label="LinkedIn profile (opens in a new tab)"
            className="inline-flex size-9 items-center justify-center rounded-full border border-[var(--line)] bg-[var(--surface)] text-[var(--muted)] transition-all hover:border-[var(--line-strong)] hover:bg-[var(--surface-subtle)] hover:text-[var(--foreground)]"
            href={siteConfig.contact.linkedInUrl}
            rel="noopener noreferrer"
            target="_blank"
            title="LinkedIn"
          >
            <LinkedInIcon className="size-4" />
            <span className="sr-only">LinkedIn (opens in a new tab)</span>
          </a>
          <a
            aria-label="GitHub profile (opens in a new tab)"
            className="inline-flex size-9 items-center justify-center rounded-full border border-[var(--line)] bg-[var(--surface)] text-[var(--muted)] transition-all hover:border-[var(--line-strong)] hover:bg-[var(--surface-subtle)] hover:text-[var(--foreground)]"
            href={siteConfig.contact.gitHubUrl}
            rel="noopener noreferrer"
            target="_blank"
            title="GitHub"
          >
            <GitHubIcon className="size-4" />
            <span className="sr-only">GitHub (opens in a new tab)</span>
          </a>
          <a
            aria-label="Fueler profile (opens in a new tab)"
            className="inline-flex size-9 items-center justify-center rounded-full border border-[var(--line)] bg-[var(--surface)] text-[var(--muted)] transition-all hover:border-[var(--line-strong)] hover:bg-[var(--surface-subtle)] hover:text-[var(--foreground)]"
            href={siteConfig.contact.fuelerUrl}
            rel="noopener noreferrer"
            target="_blank"
            title="Fueler"
          >
            <FuelerIcon className="size-4" />
            <span className="sr-only">Fueler (opens in a new tab)</span>
          </a>
          <Link
            aria-label="Experiences page"
            className="inline-flex size-9 items-center justify-center rounded-full border border-[var(--line)] bg-[var(--surface)] text-[var(--muted)] transition-all hover:border-[var(--line-strong)] hover:bg-[var(--surface-subtle)] hover:text-[var(--foreground)]"
            href="/experiences"
            title="Experiences"
          >
            <BriefcaseIcon className="size-4" />
            <span className="sr-only">Experiences</span>
          </Link>
        </div>
      </section>
      <section aria-labelledby="writing-title" className="mt-14 border-t border-[var(--line)] pt-10">
        <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--muted)]" id="writing-title">Recent writing</h2>
        <div className="mt-4 divide-y divide-[var(--line)]">{articles.map(({ metadata }) => <ArticleCard article={metadata} compact key={metadata.slug} />)}</div>
        <Link className="mt-6 inline-block text-sm font-medium underline underline-offset-4" href="/blog">All writing →</Link>
      </section>
    </Container>
  </>;
}
