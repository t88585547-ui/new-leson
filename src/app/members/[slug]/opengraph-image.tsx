import { join } from "node:path";
import { ImageResponse } from "next/og";
import sharp from "sharp";
import { party, type Member } from "@/data/party";
import { OG_SIZE, publicDataUri } from "@/lib/og";
import { findMember } from "@/lib/site";

export const alt = `${party.partyName} candidate profile — ${party.schoolName}`;
export const size = OG_SIZE;
export const contentType = "image/png";

export function generateStaticParams() {
  return party.members.map((m) => ({ slug: m.slug }));
}

function escapeMarkup(text: string) {
  return text.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
}

async function renderMemberName(member: Member) {
  const words = member.name.trim().split(/\s+/);
  const familyName = words.pop();
  const name = escapeMarkup([words.join(" "), familyName].filter(Boolean).join("\n"));
  const nickname = member.nickname
    ? `\n<span size="38pt" weight="normal" alpha="80%">“${escapeMarkup(member.nickname)}”</span>`
    : "";
  // Pango positions Thai vowels and tone marks together with their base glyph.
  const { data, info } = await sharp({
    text: {
      text: `<span foreground="${party.theme.text}">${name}${nickname}</span>`,
      font: `Noto Sans Thai Bold ${member.nameLang === "th" ? 68 : 82}`,
      fontfile: join(process.cwd(), "src/fonts/noto-sans-thai-share.ttf"),
      width: 620,
      spacing: 6,
      rgba: true,
    },
  }).png().toBuffer({ resolveWithObject: true });
  return { src: `data:image/png;base64,${data.toString("base64")}`, width: info.width, height: info.height };
}

export default async function MemberOgImage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const m = findMember(slug)?.member ?? party.members[0];
  const [photo, heading] = await Promise.all([publicDataUri(m.image), renderMemberName(m)]);
  const navy = party.theme.text;
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: `linear-gradient(135deg, #ffffff 0%, ${party.theme.accent} 55%, ${party.theme.secondary} 100%)`, color: navy }}>
        <div style={{ position: "absolute", right: 380, top: -40, display: "flex", fontSize: 420, fontWeight: 800, color: "rgba(105,189,245,.22)", letterSpacing: -20 }}>
          {m.number}
        </div>
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", padding: "0 64px", width: 760 }}>
          <div style={{ display: "flex", alignItems: "center" }}>
            <div style={{ display: "flex", flexShrink: 0, whiteSpace: "nowrap", padding: "8px 20px", borderRadius: 999, background: navy, color: "#fff", fontSize: 24, fontWeight: 700, letterSpacing: 3 }}>
              LESSON {m.number}
            </div>
            <div style={{ display: "flex", marginLeft: 18, fontSize: 24, fontWeight: 700, letterSpacing: 2, textTransform: "uppercase", opacity: 0.75 }}>
              {m.position}
            </div>
          </div>
          <img {...heading} alt={[m.name, m.nickname].filter(Boolean).join(" · ")} style={{ marginTop: 26 }} />
          <div style={{ display: "flex", marginTop: 34, fontSize: 28, fontWeight: 700 }}>
            {party.partyName} · {party.schoolName} · Vote No. {party.ballotNumber}
          </div>
        </div>
        {photo && (
          <img src={photo} width={440} height={550} style={{ position: "absolute", right: 56, top: 40, borderRadius: "220px 220px 32px 32px", objectFit: "cover" }} />
        )}
      </div>
    ),
    size,
  );
}
