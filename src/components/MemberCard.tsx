"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, type CSSProperties } from "react";
import type { Member } from "@/data/party";
import { initials, memberPath } from "@/lib/site";
import { Icon } from "./Icon";

/** Reusable member card linking to /members/[slug] with missing-photo initials fallback. */
export function MemberCard({ member: m, index = 0 }: { member: Member; index?: number }) {
  const [failed, setFailed] = useState(!m.image?.trim());
  const delay = `${((index % 4) * 0.065).toFixed(3)}s`;

  return (
    <Link
      className="member-card"
      href={memberPath(m)}
      data-tilt="7"
      data-reveal
      style={{ "--d": delay } as CSSProperties}
    >
      <span className={`member-card__media${failed ? " is-missing" : ""}`}>
        {failed ? (
          <span className="member-card__missing" aria-hidden="true">
            <strong>{initials(m.name)}</strong>
            <span>รูปจะมาเร็ว ๆ นี้</span>
          </span>
        ) : (
          <Image
            className="member-card__img"
            src={m.image!}
            alt=""
            fill
            sizes="(min-width: 1180px) 280px, (min-width: 768px) 30vw, (min-width: 520px) 44vw, 90vw"
            onError={() => setFailed(true)}
          />
        )}
        <span className="member-card__num">{m.number}</span>
      </span>

      <span className="member-card__body">
        <span className="member-card__meta">
          <span className="member-card__pos" lang={m.positionThai ? "th" : "en"}>
            {m.positionThai || m.position}
          </span>
          {m.classroom && <span className="member-card__class">ชั้น {m.classroom}</span>}
        </span>

        <span className="member-card__name" lang={m.nameLang ?? "en"}>
          {m.name}
        </span>

        {m.nameThai && m.nameLang !== "th" && (
          <span className="member-card__thai" lang="th">{m.nameThai}</span>
        )}

        {m.nickname && (
          <span className="member-card__nick" lang={m.nameLang ?? "en"}>
            {m.nickname}
          </span>
        )}

        {m.description && (
          <span className="member-card__desc">{m.description}</span>
        )}

        <span className="member-card__cta" aria-hidden="true">
          <span>ดูโปรไฟล์</span>
          <Icon name="arrow" />
        </span>
      </span>
    </Link>
  );
}
