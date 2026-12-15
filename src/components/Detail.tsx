import { formatUsage, type Listing } from "../listings";
import styles from "./Detail.module.css";

type DetailProps = {
  listing: Listing;
  onBack: () => void;
};

export function Detail({ listing, onBack }: DetailProps) {
  return (
    <article className={styles.detail}>
      <button type="button" className={styles.back} onClick={onBack}>
        All agents
      </button>
      <p className={styles.meta}>
        <span>{listing.category}</span>
        {listing.usageCount != null ? <span>{formatUsage(listing.usageCount)}</span> : null}
      </p>
      <div className={styles.media}>
        <img src={listing.image} alt="" />
      </div>
      <h1 className={styles.title}>{listing.name}</h1>
      <p className={styles.copy}>{listing.description}</p>
      {listing.creator ? <p className={styles.creator}>By @{listing.creator}</p> : null}
      {listing.badge ? <p className={styles.badge}>{listing.badge}</p> : null}
    </article>
  );
}
