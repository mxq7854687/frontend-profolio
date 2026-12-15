import { useMemo, useState } from "react";
import { categories, filterListings, type Listing } from "../listings";
import { ListingCard } from "./ListingCard";
import styles from "./Market.module.css";

type MarketProps = {
  listings: Listing[];
  onOpen: (listing: Listing) => void;
};

export function Market({ listings, onOpen }: MarketProps) {
  const [category, setCategory] = useState("All");
  const [query, setQuery] = useState("");
  const visible = useMemo(
    () => filterListings(listings, category, query),
    [category, listings, query],
  );

  return (
    <section className={styles.market} aria-labelledby="for-you">
      <h1 id="for-you" className={styles.title}>
        For you
      </h1>
      <div className={styles.search}>
        <label htmlFor="agent-search">Search</label>
        <input
          id="agent-search"
          type="search"
          value={query}
          placeholder="Name or description"
          onChange={(event) => setQuery(event.target.value)}
        />
      </div>
      <div className={styles.pills} role="group" aria-label="Categories">
        {categories.map((item) => (
          <button
            key={item}
            type="button"
            aria-pressed={category === item}
            onClick={() => setCategory(item)}
          >
            {item}
          </button>
        ))}
      </div>
      {visible.length === 0 ? (
        <p className={styles.empty}>No agents match that filter.</p>
      ) : (
        <ul className={styles.grid}>
          {visible.map((listing) => (
            <li key={listing.id}>
              <ListingCard listing={listing} onOpen={onOpen} />
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
