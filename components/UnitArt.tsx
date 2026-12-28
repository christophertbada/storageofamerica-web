import { unitSvg } from '../lib/unitArt';

/** Brand illustration of a w×l unit, drawn in code (see lib/unitArt.ts). */
export default function UnitArt({ w, l, label = false, className }: { w: number; l: number; label?: boolean; className?: string }) {
  return <span className={'unit-art ' + (className || '')} dangerouslySetInnerHTML={{ __html: unitSvg(w, l, { label }) }} />;
}
