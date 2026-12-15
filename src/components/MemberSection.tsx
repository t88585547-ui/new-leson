import Link from "next/link";
import type { CSSProperties } from "react";
import { party, type Member } from "@/data/party";
import { memberAnchor, memberLayout, memberPath } from "@/lib/site";
import { Icon } from "./Icon";
import { MemberPhoto } from "./MemberPhoto";

const s = (n: number) => ({ "--s": n }) as CSSProperties;
const socialPlatforms = [
  { platform: "instagram", label: "Instagram" },
  { platform: "facebook", label: "Facebook" },
] as const;

/** Thai words animate as a unit so their vowel and tone marks stay attached. */
const nameParts = (text: string, wholeWords: boolean) =>
  text.split(/(\s+)/).filter(Boolean).map((word, w) =>
    /^\s+$/.test(word) ? " " : wholeWords ? (
      <span className="ch member__name-part" key={w}>{word}</span>
    ) : (
      <span className="word" key={w}>
        {word.split("").map((c, i) => <span className="ch" key={i}>{c}</span>)}
      </span>
    ),
  );

/** One full-screen member section. Used on the home page and on /members/[slug]. */
export function MemberSection({
  member: m,
  index,
  heading = "h3",
  profileLink = true,
  eager = false,
}: {
  member: Member;
  index: number;
  heading?: "h1" | "h2" | "h3";
  profileLink?: boolean;
  eager?: boolean;
}) {
  const Heading = heading;
  const id = memberAnchor(index);
  const layout = memberLayout(m, index);
  const nameLang = m.nameLang ?? "en";
  const isThai = nameLang === "th";
  const words = m.name.trim().split(/\s+/);
  const splitAt = isThai ? Math.max(1, words.length - 1) : 1;
  const first = words.slice(0, splitAt).join(" ");
  const last = words.slice(splitAt).join(" ");

  return (
    <article className={`member member--${layout}`} id={id} aria-labelledby={`${id}-name`} data-member={index}>
      <div className="member__pin">
        <div className="member__bg" aria-hidden="true">
        <span className="member__panel" />
        <span className="member__lines" />
        <span className="member__shape" data-parallax="-0.14" />
        <span className="member__num" data-parallax="0.24">{m.number}</span>
        <span className="member__ghost" data-parallax-x="0.32">{m.nickname || (nameLang === "th" ? party.partyName : first)}</span>
      </div>
      <div className="member__inner">
        <figure className="member__portrait" data-parallax="0.05">
          <MemberPhoto src={m.image} name={m.name} nameThai={m.nameThai} eager={eager} />
          <div className="member__badge" aria-hidden="true">
            <svg viewBox="0 0 100 100">
              <defs><path id={`badge-path-${index}`} d="M50 50 m-38 0 a38 38 0 1 1 76 0 a38 38 0 1 1 -76 0" /></defs>
              <text>
                <textPath href={`#badge-path-${index}`} textLength="236" lengthAdjust="spacing">
                  {`${party.partyName} • CANDIDATE • `}
                </textPath>
              </text>
            </svg>
            <span className="member__badge-num">{m.number}</span>
          </div>
        </figure>
        <div className="member__content">
          <div className="member__head">
            <p className="member__meta" data-stagger style={s(0)}>
              <span className="member__lesson" lang="en">Lesson {m.number}</span>
              <span className="member__position" lang={m.positionThai ? undefined : "en"}>{m.positionThai || m.position}</span>
            </p>
            <Heading className="member__name" id={`${id}-name`} lang={nameLang} aria-label={m.name} data-stagger style={s(1)}>
              <span className="first">{nameParts(first, isThai)}</span>
              {last && <> <span className="last">{nameParts(last, isThai)}</span></>}
            </Heading>
            {m.nameThai && (
              <p className="member__thai" lang="th" data-stagger style={s(2)}>
                {m.nameThai}
              </p>
            )}
            {m.classroom && (
              <p className="member__classroom" data-stagger style={s(2)}>ชั้น {m.classroom}</p>
            )}
            {m.nickname && (
              <p className="member__nick" data-stagger style={s(3)}>
                <small>ชื่อเล่น</small>
                <span lang={nameLang}>{m.nickname}</span>
              </p>
            )}
          </div>
          <div className="member__body">
            {m.description && <p className="member__desc" data-stagger style={s(4)}>{m.description}</p>}
            {m.slogan && (
              <blockquote className="member__slogan" lang="en" data-stagger style={s(5)}>
                <p>{m.slogan}<span className="member__slogan-close" aria-hidden="true">{"\u202f”"}</span></p>
              </blockquote>
            )}
            {m.socials && (
              <ul className="socials member__socials" aria-label="ช่องทางโซเชียล" data-stagger style={s(6)}>
                {socialPlatforms.map(({ platform, label }) => {
                  const url = m.socials?.[platform]?.trim();
                  const content = (
                    <>
                      <span className="ico" aria-hidden="true"><Icon name={platform} /></span>
                      <span lang="en">{label}</span>
                    </>
                  );
                  return (
                    <li key={platform}>
                      {url && /^https?:\/\//i.test(url) && URL.canParse(url) ? (
                        <a href={url} target="_blank" rel="noopener noreferrer">{content}</a>
                      ) : (
                        <span className="member__social-pending">{content}</span>
                      )}
                    </li>
                  );
                })}
              </ul>
            )}
            {profileLink && (
              <Link className="member__more" href={memberPath(m)} aria-label={`ดูโปรไฟล์ ${m.nameThai || m.name}`} data-stagger style={s(7)}>
                ดูโปรไฟล์ <Icon name="arrow" />
              </Link>
            )}
          </div>
        </div>
      </div>
        <span className="member__shade" aria-hidden="true" />
      </div>
    </article>
  );
}
