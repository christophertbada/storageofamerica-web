import { SIZE_GUIDE } from '../lib/sizes';
export default function SizeGuide({ compact = false }: { compact?: boolean }) {
  return (
    <div className={'size-guide' + (compact ? ' compact' : '')}>
      {SIZE_GUIDE.map((s) => (
        <div key={s.size} className="size-card">
          <div className="size-box" aria-hidden="true" style={{ aspectRatio: `${s.size.split('×')[1]} / ${s.size.split('×')[0]}` }} />
          <b className="size-name">{s.size}</b>
          <span className="muted">{s.sqft} sq ft · {s.fits}</span>
          {!compact && <p>{s.items}</p>}
        </div>
      ))}
    </div>
  );
}
