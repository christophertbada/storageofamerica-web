import { SIZE_GUIDE } from '../lib/sizes';
import UnitArt from './UnitArt';
export default function SizeGuide({ compact = false }: { compact?: boolean }) {
  return (
    <div className={'size-guide' + (compact ? ' compact' : '')}>
      {SIZE_GUIDE.map((s) => (
        <div key={s.size} className="size-card">
          <UnitArt w={Number(s.size.split('×')[0])} l={Number(s.size.split('×')[1])} label={!compact} />
          <b className="size-name">{s.size}</b>
          <span className="muted">{s.sqft} sq ft · {s.fits}</span>
          {!compact && <p>{s.items}</p>}
        </div>
      ))}
    </div>
  );
}
