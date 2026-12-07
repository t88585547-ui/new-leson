import { homeMembers, memberAnchor } from "@/lib/site";
import { Icon } from "./Icon";
import { ReelPhoto } from "./ReelPhoto";

/**
 * Horizontal "film strip" of the featured home candidates. With motion it is pinned
 * and scrolls sideways as you scroll down (see Cinematics); otherwise it is a
 * normal swipeable row. Each card jumps to the full member section.
 */
export function TeamReel() {
  const members = homeMembers();
  const total = members.length;
  return (
    <div className="reel">
      <div className="reel__bar container" aria-hidden="true">
        <span className="reel__count"><b className="reel__current">01</b> / {String(total).padStart(2, "0")}</span>
        <span className="reel__progress"><i /></span>
        <span className="reel__hint">เลื่อนดู <Icon name="arrow" /></span>
      </div>
      <ol className="reel__track">
        {members.map((m, i) => (
          <li className="reel__item" key={m.slug}>
            <a className="reel-card" href={`#${memberAnchor(i)}`} data-cursor="รู้จัก">
              <span className="reel-card__media">
                <ReelPhoto src={m.image} name={m.name} />
              </span>
              <span className="reel-card__num" aria-hidden="true">{m.number}</span>
              <span className="reel-card__body">
                <span className="reel-card__pos" lang={m.positionThai ? undefined : "en"}>
                  {m.positionThai || m.position}{m.classroom && <span lang="th"> · {m.classroom}</span>}
                </span>
                <span className="reel-card__name" lang={m.nameLang ?? "en"}>{m.name}</span>
                {m.nickname && <span className="reel-card__nick" lang={m.nameLang ?? "en"}>“{m.nickname}”</span>}
              </span>
            </a>
          </li>
        ))}
        <li className="reel__item reel__item--end" aria-hidden="true">
          <span className="reel__end" lang="en">
            <span>One team.</span>
            <em>One lesson at a time.</em>
          </span>
        </li>
      </ol>
    </div>
  );
}
