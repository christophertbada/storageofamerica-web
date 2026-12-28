import Stars from './Stars';
import type { PlaceInfo } from '../lib/google';

export default function Reviews({ place, name }: { place: PlaceInfo; name: string }) {
  return (
    <section className="section">
      <div className="wrap">
        <div className="reviews-head">
          <h2>What renters say about {name}</h2>
          <a href={place.url} target="_blank" rel="noopener" className="reviews-summary">
            <b>{place.rating.toFixed(1)}</b> <Stars value={place.rating} size={20} /> <span>{place.count} Google reviews</span>
          </a>
        </div>
        <div className="review-grid">
          {place.reviews.slice(0, 5).map((r, i) => (
            <figure key={i} className="review">
              <Stars value={r.rating} />
              <blockquote>{r.text.length > 320 ? r.text.slice(0, 320).replace(/\s\S*$/, '') + '…' : r.text}</blockquote>
              <figcaption>
                {r.photo && <img src={r.photo} alt="" width={28} height={28} referrerPolicy="no-referrer" />}
                {r.authorUrl ? <a href={r.authorUrl} target="_blank" rel="noopener">{r.author}</a> : r.author} · {r.when}
              </figcaption>
            </figure>
          ))}
        </div>
        <p className="muted google-credit">Reviews from Google. <a href={place.url} target="_blank" rel="noopener">Read all reviews or write one on Google</a></p>
      </div>
    </section>
  );
}
