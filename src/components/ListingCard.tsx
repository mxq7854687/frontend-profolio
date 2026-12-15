import type { PointerEvent } from "react";
import { useMediaLayer } from "../mediaLayer";
import { formatUsage, type Listing } from "../listings";
import styles from "./ListingCard.module.css";

type ListingCardProps = {
  listing: Listing;
  onOpen: (listing: Listing) => void;
};

export function ListingCard({ listing, onOpen }: ListingCardProps) {
  const { active, ready, register, setHover } = useMediaLayer();

  function bindMedia(node: HTMLSpanElement | null) {
    register(listing.id, node);
  }

  function onMediaMove(event: PointerEvent<HTMLSpanElement>) {
    if (!active) {
      return;
    }
    const box = event.currentTarget.getBoundingClientRect();
    setHover({
      id: listing.id,
      x: (event.clientX - box.left) / Math.max(box.width, 1),
      y: 1 - (event.clientY - box.top) / Math.max(box.height, 1),
    });
  }

  function onMediaLeave() {
    setHover({ id: null, x: 0.5, y: 0.5 });
  }

  return (
    <button
      type="button"
      className={styles.card}
      onClick={() => onOpen(listing)}
    >
      <span className={styles.meta}>
        <span>{listing.category}</span>
        {listing.usageCount != null ? (
          <span>{formatUsage(listing.usageCount)}</span>
        ) : null}
      </span>
      <span
        ref={bindMedia}
        className={styles.media}
        onPointerMove={onMediaMove}
        onPointerLeave={onMediaLeave}
      >
        <img
          src={listing.image}
          alt=""
          className={active && ready ? styles.mediaHidden : undefined}
        />
        {listing.badge ? <span className={styles.badge}>{listing.badge}</span> : null}
      </span>
      <span className={styles.copy}>
        <span className={styles.name}>{listing.name}</span>
        <span className={styles.description}>{listing.description}</span>
        <span className={styles.creator}>
          {listing.creator ? `By @${listing.creator}` : "\u00a0"}
        </span>
      </span>
    </button>
  );
}
