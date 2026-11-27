import type { Sermon } from "@/lib/sermons";
import FramedImage from "@/components/sermons/FramedImage";
import { optimizedImg } from "@/lib/img";

/*
  A piece's picture, or a typographic tile when it has none.

  A raw YouTube frame is never used as a fallback here: livestream thumbnails
  are whatever was on screen at that second (announcements, a song, someone
  else on stage), which is the wrong first impression. Real artwork or a still
  chosen in the builder shows; otherwise the title is set on black.
*/
const DISPLAY = "var(--font-bebas), var(--font-cmg), sans-serif";

export function artFor(s: Pick<Sermon, "heroStillUrl" | "artworkUrl" | "seriesArtworkUrl">): string | undefined {
  return s.artworkUrl ?? s.heroStillUrl ?? s.seriesArtworkUrl ?? undefined;
}

export function Poster({
  piece,
  className = "",
  size = "sm",
  lazy = true,
}: {
  piece: Pick<Sermon, "title" | "passage" | "heroStillUrl" | "artworkUrl" | "seriesArtworkUrl"> &
    Partial<Pick<Sermon, "heroFocalX" | "heroFocalY" | "heroTargetX" | "heroTargetY" | "heroZoom">>;
  className?: string;
  size?: "sm" | "lg";
  lazy?: boolean;
}) {
  /*
    Sermon artwork comes first (it carries the title) and is shown whole.
    Without artwork, the still chosen in the builder is framed exactly as it
    was edited there: focal point on the face, target position and zoom.
  */
  if (!piece.artworkUrl && piece.heroStillUrl) {
    return (
      <span className={`relative block aspect-video w-full overflow-hidden ${className}`} style={{ background: "#262D31" }}>
        <FramedImage
          src={optimizedImg(piece.heroStillUrl, size === "lg" ? 1920 : 750, size === "lg" ? 90 : 75)}
          focalX={piece.heroFocalX ?? undefined}
          focalY={piece.heroFocalY ?? undefined}
          targetX={piece.heroTargetX ?? undefined}
          targetY={piece.heroTargetY ?? undefined}
          zoom={piece.heroZoom ?? undefined}
          className="absolute inset-0"
        />
      </span>
    );
  }
  const src = artFor(piece);
  if (src) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img src={optimizedImg(src, size === "lg" ? 1920 : 750, size === "lg" ? 90 : 75)} alt="" loading={lazy ? "lazy" : undefined} className={`aspect-video w-full object-cover ${className}`} style={{ background: "#E4E4E7" }} />
    );
  }
  return (
    <span
      aria-hidden
      className={`flex aspect-video w-full flex-col justify-end overflow-hidden ${size === "lg" ? "p-[6%]" : "p-[8%]"} ${className}`}
      style={{ background: "#1C2427", color: "#FFFFFF", fontFamily: "var(--font-cmg), system-ui, sans-serif" }}
    >
      <span
        className="line-clamp-3 text-balance"
        style={{
          fontFamily: DISPLAY, fontWeight: 400, textTransform: "uppercase",
          fontSize: size === "lg" ? "clamp(1.5rem, 3vw, 2.6rem)" : "clamp(0.7rem, 1.1vw, 1rem)",
          lineHeight: 0.95,
          letterSpacing: "0.01em",
        }}
      >
        {piece.title}
      </span>
      {piece.passage && size === "lg" && (
        <span className="mt-[4%] font-semibold" style={{ color: "#7B9BB5", fontSize: "clamp(0.8rem, 1.3vw, 1.2rem)" }}>
          {piece.passage}
        </span>
      )}
      <span className="mt-[5%] block h-[3px] w-[18%]" style={{ background: "#7B9BB5" }} />
    </span>
  );
}
