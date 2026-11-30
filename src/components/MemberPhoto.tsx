"use client";

import Image from "next/image";
import { useState } from "react";
import { initials } from "@/lib/site";

/** Portrait with a styled fallback if the file is missing. */
export function MemberPhoto({ src, name, nameThai, eager = false }: {
  src?: string; name: string; nameThai?: string; eager?: boolean;
}) {
  const [failed, setFailed] = useState(!src);
  const displayName = nameThai || name;
  return (
    <div className={`member__frame${failed ? " is-missing" : ""}`} data-tilt="7">
      {failed ? (
        <div className="member__missing" role="img" aria-label={`ยังไม่มีรูปของ ${displayName}`}>
          <strong>{initials(name)}</strong>
          <span>รูปจะมาเร็ว ๆ นี้</span>
        </div>
      ) : (
        <Image
          className="member__img"
          src={src!}
          alt={`ภาพถ่ายของ ${displayName}`}
          fill
          sizes="(min-width: 900px) 540px, (min-width: 768px) 42vw, 92vw"
          loading={eager ? "eager" : "lazy"}
          fetchPriority={eager ? "high" : undefined}
          data-parallax="-0.06"
          onError={() => setFailed(true)}
        />
      )}
    </div>
  );
}
