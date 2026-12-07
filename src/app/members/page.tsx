import type { Metadata } from "next";
import Link from "next/link";
import type { CSSProperties } from "react";
import { Header } from "@/components/Header";
import { JsonLd } from "@/components/JsonLd";
import { MemberCard } from "@/components/MemberCard";
import { Cinematics } from "@/components/motion/Cinematics";
import { MotionEngine } from "@/components/MotionEngine";
import { Closing, Footer } from "@/components/Sections";
import { SplitHeading } from "@/components/Text";
import { party } from "@/data/party";
import { membersJsonLd } from "@/lib/jsonld";
import { baseOpenGraph } from "@/lib/metadata";

const pageTitle = "ทีมผู้สมัครทั้งหมด";
const pageDescription = `ทำความรู้จักทีมผู้สมัครสภานักเรียนพรรค ${party.partyName} (${party.partyNameThai}) ${party.schoolNameThai} ทั้งหมด ${party.members.length} คน`;

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  keywords: [
    pageTitle,
    "สมาชิกพรรค",
    ...party.members.flatMap((m) => [m.name, m.nameThai, m.nickname, m.positionThai || m.position].filter(Boolean) as string[]),
    ...party.seo.keywords,
  ],
  alternates: { canonical: "/members" },
  openGraph: {
    ...baseOpenGraph,
    url: "/members",
    title: `${pageTitle} — ${party.partyName}`,
    description: pageDescription,
  },
  twitter: {
    card: "summary_large_image",
    title: `${pageTitle} — ${party.partyName}`,
    description: pageDescription,
  },
};

export default function MembersPage() {
  return (
    <>
      <Header onHome={false} />
      <main id="main">
        <span id="top" />
        <nav className="crumbs" aria-label="Breadcrumb">
          <ol className="container">
            <li><Link href="/" lang="en">{party.partyName}</Link></li>
            <li aria-current="page">{pageTitle}</li>
          </ol>
        </nav>

        <section className="members-page" aria-labelledby="members-title">
          <div className="container">
            <header className="members-page__head">
              <p className="kicker" lang="en" data-reveal>
                <span className="kicker__line" aria-hidden="true" />
                {party.teamSection.kicker}
              </p>
              <SplitHeading
                as="h1"
                className="members-page__title"
                id="members-title"
                lang="en"
                text={party.teamSection.title}
              />
              <div className="members-page__intro" data-reveal style={{ "--d": ".2s" } as CSSProperties}>
                <p className="members-page__lead">
                  ทำความรู้จักผู้สมัครสภานักเรียนพรรค <span lang="en">{party.partyName}</span> ครบทุกคน พร้อมตำแหน่งและบทบาทในการดูแลโรงเรียนของเรา
                </p>
                <p className="members-page__count">
                  <span>ทีมผู้สมัครทั้งหมด</span>
                  <strong>{party.members.length} คน</strong>
                </p>
              </div>
            </header>

            <ul className="members-grid">
              {party.members.map((m, i) => (
                <li key={m.slug}>
                  <MemberCard member={m} index={i} />
                </li>
              ))}
            </ul>
          </div>
        </section>

        <Closing ctaBase="/" />
      </main>
      <Footer />
      <MotionEngine />
      <Cinematics />
      <JsonLd data={membersJsonLd()} />
    </>
  );
}
